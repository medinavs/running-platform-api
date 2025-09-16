import { EventFilters } from "@/@types/events-filter"
import { SupabaseEventRepository } from "@/repositories/supabase/supabase-event-repository"

export class FetchEventsUseCase {
    constructor(
        private eventRepository: SupabaseEventRepository,
    ) { }

    async execute(filters?: EventFilters) {
        const events = await this.eventRepository.listEvents(filters)
        return events.data
    }
}