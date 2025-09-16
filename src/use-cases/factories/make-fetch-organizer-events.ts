import { SupabaseEventRepository } from "@/repositories/supabase/supabase-event-repository";
import { FetchOrganizerEventsUseCase } from "../fetch-organizer-events";
import { supabase } from "@/lib/supabase";
import { SupabaseUserRepository } from "@/repositories/supabase/supabase-user-repository";

export function MakeFetchOrganizerEvents() {
    const eventRepository = new SupabaseEventRepository(supabase)
    const userRepository = new SupabaseUserRepository(supabase)

    const useCase = new FetchOrganizerEventsUseCase(eventRepository, userRepository);

    return useCase;
}