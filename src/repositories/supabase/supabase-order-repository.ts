import { SupabaseClient } from "@supabase/supabase-js";
import { OrderRepository } from "../order-repository";
import { OrderCreationData } from "@/@types/order-creation-data";
import { Order } from "@/models/order";

export class SupabaseOrderRepository implements OrderRepository {
    constructor(
        private readonly supabase: SupabaseClient
    ) { }

    async create(data: OrderCreationData): Promise<Order> {
        const { data: order, error } = await this.supabase
            .from("orders")
            .insert([data])
            .select()
            .single();

        if (error) throw new Error(error.message);

        return order;
    }

    async findByCheckoutSessionId(checkoutSessionId: string): Promise<Order | null> {
        const { data: order, error } = await this.supabase
            .from("orders")
            .select("*")
            .eq("checkout_session_id", checkoutSessionId)
            .single();

        if (error) throw new Error(error.message);

        return order;
    }

    async updatePaymentStatus(orderId: string, status: string): Promise<Order | null> {
        const { data: order, error } = await this.supabase
            .from("orders")
            .update({ status })
            .eq("id", orderId)
            .select()
            .single();

        if (error) throw new Error(error.message);

        return order;
    }

    async updateBibNumber(orderId: string, bibNumber: string): Promise<Order | null> {
        const { data: order, error } = await this.supabase
            .from("orders")
            .update({ bib_number: bibNumber })
            .eq("id", orderId)
            .select()
            .single();

        if (error) throw new Error(error.message);

        return order;
    }

    async hasUserAlreadyPurchased(eventId: string, userId: string): Promise<boolean> {
        const { data: orders, error } = await this.supabase
            .from("orders")
            .select("*")
            .eq("event_id", eventId)
            .eq("user_id", userId)
            .in("payment_status", ["paid", "completed"]);

        if (error) throw new Error(error.message);

        return orders.length > 0;
    }
}