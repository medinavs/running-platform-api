import { uuid, text, timestamp, pgTable } from "drizzle-orm/pg-core";

export const users = pgTable('users', {
    id: uuid('id').primaryKey().defaultRandom(),
    clerkId: text('clerk_id').notNull().unique(),
    email: text('email'),
    name: text('name'),
    role: text('role'),
    imageUrl: text('image_url'),
    phoneNumber: text('phone_number'),
    organizerStripeAccountId: text('organizer_stripe_account_id').default(""),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow()
});
