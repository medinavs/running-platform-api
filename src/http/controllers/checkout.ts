import { FastifyReply, FastifyRequest } from 'fastify';
import { Route } from '@/core/decorators/route';
import { CreateCheckoutUseCase } from '@/use-cases/create-checkout';
import { CreateCheckoutRequestBody } from '@/@types/create-checkout-body';

export class CheckoutController {
    constructor(
        private readonly createCheckoutUseCase: CreateCheckoutUseCase,
    ) { }

    @Route('POST', '/checkout')
    async createCheckout(request: FastifyRequest, reply: FastifyReply) {
        try {
            const {
                userId,
                eventId,
                category,
                tShirtSize,
                ageGroup,
                cpf,
                name
            } = request.body as CreateCheckoutRequestBody;

            if (!userId || !eventId || !category || !cpf || !name) {
                return reply.status(400).send({ error: 'Missing required fields' });
            }

            const header = request.headers as { origin: string };

            const checkoutSession = await this.createCheckoutUseCase.execute({
                userId,
                eventId,
                tShirtSize,
                ageGroup,
                categoryName: category,
                header,
                name,
                cpf
            });

            return reply.send(checkoutSession);
        } catch (error) {
            console.error('Error creating checkout session:', error);
            return reply.status(500).send({ message: error instanceof Error ? error.message : 'Failed to create checkout session' });
        }
    }
}