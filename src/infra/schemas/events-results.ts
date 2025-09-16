import { pgTable, timestamp, uuid, varchar } from "drizzle-orm/pg-core";
import { events } from "./events";

export const eventsResults = pgTable('events_results', {
    id: uuid('id').primaryKey().defaultRandom(),
    eventId: uuid('event_id').references(() => events.id).notNull(),
    position: varchar('position', { length: 10 }).notNull(), // Pos
    bibNumber: varchar('bib_number', { length: 20 }).notNull(), // Num
    athleteName: varchar('athlete_name', { length: 255 }).notNull(), // Atleta
    gender: varchar('gender', { length: 5 }).notNull(), // Sx
    age: varchar('age', { length: 10 }).notNull(), // Idd
    ageGroup: varchar('age_group', { length: 20 }).notNull(), // Faixa
    teamPosition: varchar('team_position', { length: 10 }).notNull(), // FE
    team: varchar('team', { length: 255 }).notNull(), // Equipe
    finishTime: varchar('finish_time', { length: 20 }).notNull(), // Tempo
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
});