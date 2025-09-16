import { supabase } from "@/lib/supabase"
import { SupabaseOrganizerRepository } from "@/repositories/supabase/supabase-organizer-repository"
import { CreateOrganizerRequestUseCase } from "../create-organizer-request"

export function MakeCreateOrganizerRequest() {
    const organizerRepository = new SupabaseOrganizerRepository(supabase)

    const useCase = new CreateOrganizerRequestUseCase(organizerRepository)

    return useCase
}