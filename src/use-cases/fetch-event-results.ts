import { ResultRow } from "@/models/result-row";
import { EventsResultsRepository } from "@/repositories/events-results-repository";

export class FetchEventResultsUseCase {
    constructor(private readonly eventsResultsRepository: EventsResultsRepository) { }

    async execute(eventId: string): Promise<ResultRow[]> {
        return this.eventsResultsRepository.findByEventId(eventId);
    }
}