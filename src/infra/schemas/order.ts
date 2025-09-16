import { pgTable, uuid, text, timestamp, integer, varchar, decimal } from "drizzle-orm/pg-core";
import { users } from "./users";
import { events } from "./events";

// Enum para status de pagamento
export const PaymentStatus = {
    PENDING: 'pending',
    PAID: 'paid',
    FAILED: 'failed',
    EXPIRED: 'expired',
    REFUNDED: 'refunded',
} as const;

// Enum para método de pagamento
export const PaymentMethod = {
    CREDIT_CARD: 'credit_card',
    BOLETO: 'boleto',
    PIX: 'pix',
} as const;

export const TShirtSize = {
    PP: 'PP',
    P: 'P',
    M: 'M',
    G: 'G',
    GG: 'GG',
    BLP: 'BLP',
} as const;

export const orders = pgTable('orders', {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: text('user_id').notNull().references(() => users.clerkId),
    eventId: uuid('event_id').notNull().references(() => events.id),
    category: varchar('category', { length: 100 }).notNull(),

    // participant info
    bibNumber: varchar('bib_number', { length: 20 }),
    tShirtSize: varchar('t_shirt_size', { length: 10 }),
    ageGroup: varchar('age_group', { length: 20 }),
    participantName: varchar('participant_name', { length: 100 }).notNull(),
    participantCpf: varchar('participant_cpf', { length: 14 }).notNull(),

    // info of payment
    paymentStatus: varchar('payment_status', { length: 20 }).notNull().default(PaymentStatus.PENDING),
    paymentMethod: varchar('payment_method', { length: 20 }),
    checkoutSessionId: varchar('checkout_session_id', { length: 255 }).notNull(),
    amount: decimal('amount', { precision: 10, scale: 2 }).notNull(),

    // extra info
    boletoUrl: text('boleto_url'),
    platformFee: decimal('platform_fee', { precision: 10, scale: 2 }),
    organizerAmount: decimal('organizer_amount', { precision: 10, scale: 2 }),

    // meta
    stripePaymentIntentId: varchar('stripe_payment_intent_id', { length: 255 }),
    stripeRefundId: varchar('stripe_refund_id', { length: 255 }),

    // dates
    paidAt: timestamp('paid_at'),
    expiresAt: timestamp('expires_at'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export type Order = typeof orders.$inferSelect;
export type NewOrder = typeof orders.$inferInsert;

export type CreateOrderParams = Omit<NewOrder, 'id' | 'updatedAt'>;