import { resend } from "@/lib/resend";
import { ApproveOrganizerRequestUseCase } from "../approve-organizer-request";
import { clerkClient } from "@clerk/fastify";
import { SupabaseOrganizerRepository } from "@/repositories/supabase/supabase-organizer-repository";
import { SupabaseUserRepository } from "@/repositories/supabase/supabase-user-repository";
import { supabase } from "@/lib/supabase";
import { stripeClient } from "@/lib/stripe";

export function MakeApproveOrganizerRequest() {
    const userRepository = new SupabaseUserRepository(supabase);
    const organizerRepository = new SupabaseOrganizerRepository(supabase);
    const resendClient = resend;
    const clerk = clerkClient;
    const stripe = stripeClient

    const useCase = new ApproveOrganizerRequestUseCase(
        userRepository,
        organizerRepository,
        resendClient,
        clerk,
        stripe
    );

    return useCase;
}