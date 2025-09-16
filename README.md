# Running Platform API

## Overview

Running Platform API is a backend service that powers the Running Platform event management platform. It provides functionality for organizers to create and manage events, for users to register for these events, and handles payment processing, email notifications, and event results management.

## Key Features

- **User Management**: Authentication and user roles via Clerk
- **Event Management**: Create, approve, refuse and manage sports events
- **Organizer Registration**: Application process for event organizers
- **Payment Processing**: Integration with Stripe for payment handling (card, boleto) // with pix config
- **Email Notifications**: Email templates for various user interactions
- **Results Management**: Upload and display event results
-- **and more**

## Tech Stack

- **Language**: TypeScript
- **Runtime**: Node.js
- **Framework**: Fastify
- **Database**: PostgreSQL with Drizzle ORM
- **Auth**: Clerk
- **Storage**: Supabase Storage
- **Payment Processing**: Stripe
- **Email Service**: Resend
- **Containerization**: Docker
- **Deployment**: GitHub Actions CI/CD pipeline

## Project Structure

```
.
├── drizzle/                # Database migrations and schema
├── emails/                 # React Email templates
├── src/
│   ├── @types/             # Type definitions
│   ├── core/               # Core utilities and decorators
│   ├── env/                # Environment configuration
│   ├── http/               # HTTP controllers and schemas
│   │   └── controllers/    # Request handlers
│   │   └── middlewares/    # Request middlewares
│   ├── infra/              # Infrastructure code
│   │   └── schemas/        # Database schema definitions
│   │   └── database.ts     # Database instance
│   ├── lib/                # External library configurations
│   ├── mappers/            # Data transformation utilities
│   ├── models/             # Domain models
│   ├── repositories/       # Data access layer
│   │   └── supabase/       # Supabase implementations
│   └── use-cases/          # Business logic
│       └── factories/      # Factory pattern for use cases
├── .env                    # Environment variables (not in repo)
├── .eslintrc.json          # Lint config
├── .example.env            # Example environment variables
├── docker-compose.yml      # Docker Compose configuration
└── Dockerfile              # Docker build configuration
└── drizzle.config.ts       # Drizzle config
└── vite.config.js          # Vite config for path alias ("@")
```

## API Endpoints

The API uses a decorator-based routing system with controllers organized by domain:

- **Events**: Create, list, and retrieve events
- **Users**: User management and role assignment
- **Event Requests**: Create and manage event approval requests
- **Organizer Requests**: Handle organizer application process
- **Checkout**: Payment processing for event registrations
- **Webhooks**: Handle external service callbacks (Stripe)

## Email Templates

The project includes React Email templates for various communications:

- Event registration confirmation
- Payment receipts
- Boleto payment instructions
- Event approval/rejection notifications
- Organizer approval/rejection notifications

## Setup and Installation

### Prerequisites

- Node.js 22+
- PostgreSQL
- Supabase account
- Clerk account
- Stripe account
- Resend account

### Environment Variables

Copy the [`.example.env`](.example.env ) file to [`.env`](.env ) and fill in the required values:

```
NODE_ENV=dev
JWT_SECRET=your_jwt_secret
PORT=3333
CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key
SUPABASE_URL=your_supabase_url
SUPABASE_PUBLIC_KEY=your_supabase_public_key
DATABASE_URL=your_database_url
RESEND_API_KEY=your_resend_api_key
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret
```

### Installation

```bash
# Install dependencies
npm install

# Generate the migrations file
npm run db:generate

# Migrate
npm run db:migrate

# Start development server
npm run start:dev
```

### Docker

The project includes Docker configuration for containerized deployment:

```bash
# Build the image
npm run docker:build

# Start container for test
npm run docker:dev
```

## Deployment

The project uses GitHub Actions for CI/CD. When code is pushed to the main branch:

1. A Docker image is built and pushed to DockerHub
2. The image is deployed to a VPS using SSH
3. The Docker service is updated with the new image (Docker Swarm)

important*: you need to make a docker-stack.yml file in your VPS to run the workflow. After this you need to put the secrets on actions.

## License

All rights reserved.

If you want to contribute, be free to make a PR.
