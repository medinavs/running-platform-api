import { uuid, text, timestamp, pgEnum, pgTable } from "drizzle-orm/pg-core";
import { requestStatusEnum } from "./events-requests";

export const requestTypeEnum = pgEnum('request-type', ['EVENT', 'ORGANIZER']);

export const accountRequests = pgTable('account_requests', {
    id: uuid('id').primaryKey().defaultRandom(),
    fullName: text('full_name').notNull(),
    email: text('email').notNull(),
    phone: text('phone').notNull(),
    company: text('company').notNull(),
    eventsPerYear: text('events_per_year').notNull(),
    eventName: text('event_name').notNull(),
    sportType: text('sport_type').notNull(),
    hasRegulation: text('has_regulation').notNull(),
    region: text('region').notNull(),
    referralName: text('referral_name'),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow(),
    status: requestStatusEnum('status').notNull().default('PENDING'),
    type: requestTypeEnum('type').default('ORGANIZER'),
});