import { uuid, text, date, timestamp, jsonb, pgTable, boolean } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { eventsRequests } from "./events-requests";

export const events = pgTable('events', {
    id: uuid('id').primaryKey().defaultRandom(),
    requestId: uuid('request_id').references(() => eventsRequests.id),

    // info
    name: text('name').notNull(),
    description: text('description').notNull(),
    eventDate: date('event_date').notNull(),
    resultsUrl: text('results_url'),
    organizerStripeAccountId: text('organizer_stripe_account_id').notNull(),
    organizerName: text('organizer_name'),

    // location
    locationCity: text('location_city').notNull(),
    locationState: text('location_state').notNull(),
    locationAddress: text('location_address'),
    locationZip: text('location_zip'),
    coordinates: text('coordinates'), // Format: "latitude,longitude"

    // period
    registrationStartDate: date('registration_start_date').notNull(),
    registrationEndDate: date('registration_end_date').notNull(),

    // details
    categories: jsonb('categories').notNull(), // categories, distances, prices, [...]
    maxParticipants: text('max_participants'),
    currentParticipants: text('current_participants').default('0'),
    isPublic: boolean('is_public').default(true),

    // media
    bannerUrl: text('banner_url'),
    logoUrl: text('logo_url'),

    // contact
    contactEmail: text('contact_email'),
    contactPhone: text('contact_phone'),

    // status and timestamp
    isActive: boolean('is_active').default(true),
    isFeatured: boolean('is_featured').default(false),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow(),
});

export const eventRelations = relations(events, ({ one }) => ({
    request: one(eventsRequests, {
        fields: [events.requestId],
        references: [eventsRequests.id]
    }),
}));