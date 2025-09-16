import { SupabaseEventRepository } from "@/repositories/supabase/supabase-event-repository";
import { CreateCheckoutUseCase } from "../create-checkout";
import { supabase } from "@/lib/supabase";
import { SupabaseUserRepository } from "@/repositories/supabase/supabase-user-repository";
import { stripeClient } from "@/lib/stripe";
import { SupabaseOrderRepository } from "@/repositories/supabase/supabase-order-repository";

export function MakeCreateCheckout() {
    const eventRepository = new SupabaseEventRepository(supabase)
    const orderRepository = new SupabaseOrderRepository(supabase)
    const userRepository = new SupabaseUserRepository(supabase)
    const stripe = stripeClient

    const useCase = new CreateCheckoutUseCase(stripe, eventRepository, orderRepository, userRepository)

    return useCase
}