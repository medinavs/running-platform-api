import { supabase } from "@/lib/supabase";
import { FetchEventsUseCase } from "../fetch-events";
import { SupabaseEventRepository } from "@/repositories/supabase/supabase-event-repository";

export function MakeFetchEvents() {
    const eventRepository = new SupabaseEventRepository(supabase)

    const useCase = new FetchEventsUseCase(eventRepository)

    return useCase
}