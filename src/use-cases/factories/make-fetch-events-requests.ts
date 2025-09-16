import { SupabaseEventRequestRepository } from "@/repositories/supabase/supabase-event-request-repository";
import { FetchEventsRequestsUseCase } from "../fetch-events-requests";
import { supabase } from "@/lib/supabase";

export function MakeFetchEventsRequests() {
    const eventRepository = new SupabaseEventRequestRepository(supabase)

    const useCase = new FetchEventsRequestsUseCase(eventRepository);

    return useCase;
}