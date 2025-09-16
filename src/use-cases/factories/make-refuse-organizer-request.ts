import { resend } from "@/lib/resend"
import { supabase } from "@/lib/supabase"
import { SupabaseOrganizerRepository } from "@/repositories/supabase/supabase-organizer-repository"
import { RefuseOrganizerRequestUseCase } from "../refuse-organizer-request"

export function MakeRefuseOrganizerRequest() {
    const organizerRepository = new SupabaseOrganizerRepository(supabase)
    const resendClient = resend

    const useCase = new RefuseOrganizerRequestUseCase(
        organizerRepository,
        resendClient,
    )

    return useCase
}