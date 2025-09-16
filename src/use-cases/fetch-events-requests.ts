import { EventRequest } from "@/models/event-request";
import { EventRequestRepository } from "@/repositories/event-request-repository";

export class FetchEventsRequestsUseCase {
    constructor(private eventRepository: EventRequestRepository) { }

    async execute(): Promise<EventRequest[] | null> {
        const events = await this.eventRepository.listRequests();

        if (events.error) {
            throw new Error("Error fetching event requests");
        }

        return events.data;
    }
}