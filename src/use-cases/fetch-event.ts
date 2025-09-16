import { SupabaseEventRepository } from "@/repositories/supabase/supabase-event-repository"

export class FetchEventUseCase {
    constructor(
        private eventRepository: SupabaseEventRepository,
    ) { }

    async execute(id: string) {
        const event = await this.eventRepository.findPublicEventById(id)
        return event
    }
}