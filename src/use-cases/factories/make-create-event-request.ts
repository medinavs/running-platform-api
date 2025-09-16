import { SupabaseEventRequestRepository } from "@/repositories/supabase/supabase-event-request-repository"
import { CreateEventRequestUseCase } from "../create-event-request"
import { supabase } from "@/lib/supabase"
import { SupabaseStorageRepository } from "@/repositories/supabase/supabase-storage-repository"
import { SupabaseUserRepository } from "@/repositories/supabase/supabase-user-repository"

export function MakeCreateEventRequest() {
    const eventRepository = new SupabaseEventRequestRepository(supabase)
    const storageRepository = new SupabaseStorageRepository(supabase)
    const userRepository = new SupabaseUserRepository(supabase)

    const useCase = new CreateEventRequestUseCase(eventRepository, storageRepository, userRepository)

    return useCase
}