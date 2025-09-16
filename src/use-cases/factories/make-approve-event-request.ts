import { SupabaseEventRequestRepository } from "@/repositories/supabase/supabase-event-request-repository";
import { ApproveEventRequestUseCase } from "../approve-event-request";
import { supabase } from "@/lib/supabase";
import { resend } from "@/lib/resend";
import { SupabaseEventRepository } from "@/repositories/supabase/supabase-event-repository";
import { SupabaseUserRepository } from "@/repositories/supabase/supabase-user-repository";

export function MakeApproveEventRequest() {
    const eventRequestRepository = new SupabaseEventRequestRepository(supabase)
    const eventRepository = new SupabaseEventRepository(supabase)
    const userRepository = new SupabaseUserRepository(supabase)
    const resendClient = resend

    const useCase = new ApproveEventRequestUseCase(
        eventRequestRepository,
        userRepository,
        eventRepository,
        resendClient
    )

    return useCase
}