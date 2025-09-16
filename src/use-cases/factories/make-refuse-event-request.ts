import { resend } from "@/lib/resend"
import { supabase } from "@/lib/supabase"
import { SupabaseEventRepository } from "@/repositories/supabase/supabase-event-repository"
import { SupabaseEventRequestRepository } from "@/repositories/supabase/supabase-event-request-repository"
import { RefuseEventRequestUseCase } from "../refuse-event-request"
import { SupabaseUserRepository } from "@/repositories/supabase/supabase-user-repository"

export function MakeRefuseEventRequest() {
    const eventRequestRepository = new SupabaseEventRequestRepository(supabase)
    const userRepository = new SupabaseUserRepository(supabase)
    const resendClient = resend

    const useCase = new RefuseEventRequestUseCase(
        eventRequestRepository,
        userRepository,
        resendClient
    )

    return useCase
}