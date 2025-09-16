import { SupabaseEventRepository } from "@/repositories/supabase/supabase-event-repository";
import { SaveResultsUseCase } from "../save-results";
import { supabase } from "@/lib/supabase";
import { SupabaseStorageRepository } from "@/repositories/supabase/supabase-storage-repository";
import { SupabaseEventsResultsRepository } from "@/repositories/supabase/supabase-event-results-repository";
import { EventResultToResultRowMapper } from "@/mappers/event-result-to-result-row-mapper";

export function MakeSaveResults() {
    const eventsRepository = new SupabaseEventRepository(supabase)
    const storageRepository = new SupabaseStorageRepository(supabase)
    const resultsRepository = new SupabaseEventsResultsRepository(supabase)

    const useCase = new SaveResultsUseCase(eventsRepository,
        storageRepository,
        resultsRepository,
    )

    return useCase
}