import { EventRequest } from "@/models/event-request";

export interface EventRequestRepository {
    create(event: EventRequest): Promise<{ data: EventRequest | null; error: Error | null }>;
    listRequests(): Promise<{ data: EventRequest[] | null; error: Error | null }>;
    findById(id: string): Promise<EventRequest | null>;
    save(event: EventRequest): Promise<EventRequest | null>;
}