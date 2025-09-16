import { OrganizerEvents } from "@/@types/organizer-events";
import { Event, PublicEvent } from "@/models/event";

export interface EventRepository {
    create(event: Event): Promise<{ data: Event | null; error: Error | null }>;
    listEvents(): Promise<{ data: PublicEvent[] | null; error: Error | null }>;
    findById(id: string): Promise<Event | null>;
    findPublicEventById(id: string): Promise<PublicEvent | null>;
    findByOrganizerId(organizerId: string): Promise<OrganizerEvents[] | null>;
    save(event: Event): Promise<void>;
    saveResult(eventId: string, resultURL: string): Promise<void>;
}