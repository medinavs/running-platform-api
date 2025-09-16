import { supabase } from "@/lib/supabase";
import { SupabaseEventRepository } from "@/repositories/supabase/supabase-event-repository";
import { FetchEventUseCase } from "../fetch-event";

export function MakeFetchEvent() {
    const eventRepository = new SupabaseEventRepository(supabase)

    const useCase = new FetchEventUseCase(eventRepository)

    return useCase
}