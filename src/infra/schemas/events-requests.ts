import { uuid, text, date, timestamp, jsonb, pgEnum, pgTable } from "drizzle-orm/pg-core";

export const requestStatusEnum = pgEnum('request-status', ['PENDING', 'APPROVED', 'REFUSED']);
export const requestTypeEnum = pgEnum('request-type', ['EVENT']);

export const eventsRequests = pgTable('events_requests', {
    id: uuid('id').primaryKey().defaultRandom(),
    eventName: text('event_name').notNull(),
    eventDate: date('event_date').notNull(),
    locationCity: text('location_city').notNull(),
    locationState: text('location_state').notNull(),
    locationAddress: text('location_address'),
    locationZip: text('location_zip'),
    registrationStartDate: date('registration_start_date').notNull(),
    registrationEndDate: date('registration_end_date').notNull(),
    categories: jsonb('categories').notNull(),
    description: text('description'),
    bannerUrl: text('banner_url'),
    logoUrl: text('logo_url'),
    contactEmail: text('contact_email'),
    contactPhone: text('contact_phone'),
    maxParticipants: text('max_participants'),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow(),
    status: requestStatusEnum('status').default('PENDING'),
    type: requestTypeEnum('type').default('EVENT'),
    organizerId: text('organizer_id').notNull(),
});