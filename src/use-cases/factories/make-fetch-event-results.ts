import { supabase } from "@/lib/supabase";
import { FetchEventResultsUseCase } from "../fetch-event-results";
import { SupabaseEventsResultsRepository } from "@/repositories/supabase/supabase-event-results-repository";

export function MakeFetchEventResults() {
    const eventResultsRepository = new SupabaseEventsResultsRepository(supabase);

    const useCase = new FetchEventResultsUseCase(eventResultsRepository);
    return useCase;
}