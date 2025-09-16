import fastify from 'fastify'
import { ZodError } from 'zod'
import { clerkPlugin } from '@clerk/fastify'
import { type ZodTypeProvider } from 'fastify-type-provider-zod';
import { env } from '@/env';
import { registerRoutes } from './core/decorators/route';
import { controllers } from './http/controllers';
import fastifyMultipart from '@fastify/multipart';
import fastifyRawBody from 'fastify-raw-body';
import fastifyCors from '@fastify/cors';
import fastifyRateLimit from '@fastify/rate-limit';

export const app = fastify().withTypeProvider<ZodTypeProvider>();

const corsByEnvironment = {
  dev: {
    origin: '*',
  },
  production: {
    origin: [
      'https://panrunnersports.com.br',
      'https://www.panrunnersports.com.br'
    ],
  },
};

app.register(fastifyCors, {
  ...corsByEnvironment[env.NODE_ENV],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  exposedHeaders: ['Content-Disposition'],
  credentials: true,
  maxAge: 86400
})

app.register(fastifyRateLimit, {
  max: 100,
  timeWindow: '1 minute',
  errorResponseBuilder: (_, context) => ({
    statusCode: 429,
    error: 'Too Many Requests',
    message: `Limite de requisições excedido. Tente novamente em ${context.after}.`,
  }),
  addHeaders: {
    'x-ratelimit-limit': true,
    'x-ratelimit-remaining': true,
    'x-ratelimit-reset': true,
    'retry-after': true,
  }
})

app.register(clerkPlugin, {
  hookName: 'onRequest'
})

app.register(fastifyMultipart, {
  limits: {
    fileSize: 5 * 1024 * 1024, // 10 MB
  },
})

app.register(fastifyRawBody, {
  field: 'rawBody',
  global: false,
  encoding: false,
  runFirst: true,
  routes: ['/webhooks/stripe'],
})

app.addHook('onRequest', (request, reply, done) => {
  if (request.url === '/webhooks/stripe' && request.method === 'POST') {
    console.log('Intercepting Stripe webhook request');

    const chunks: Buffer[] = [];

    request.raw.on('data', chunk => {
      chunks.push(chunk);
    });

    request.raw.on('end', () => {
      const rawBody = Buffer.concat(chunks);
      (request as any).rawBody = rawBody;
      console.log('Raw body captured:', rawBody.length, 'bytes');
    });
  }

  done();
});

app.get('/health', (request, reply) => {
  return reply.status(200).send({
    status: 'healthy',
    timestamp: new Date().toISOString()
  });
});

registerRoutes(app, controllers);

app.setErrorHandler((error, _, reply) => {
  if (error instanceof ZodError) {
    return reply
      .status(400)
      .send({ message: 'Validation error.', issues: error.format() })
  }

  if (env.NODE_ENV !== 'production') {
    console.error(error)
  } else {
    console.error('[Production Error]', {
      message: error.message,
      stack: error.stack,
      timestamp: new Date().toISOString()
    })
  }

  return reply.status(500).send({ message: 'Internal server error.' })
})