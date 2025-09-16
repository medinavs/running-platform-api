import { OrderCreationData } from "@/@types/order-creation-data";
import { Order } from "@/models/order";

export interface OrderRepository {
    create(data: OrderCreationData): Promise<Order>;
    findByCheckoutSessionId(checkoutSessionId: string): Promise<Order | null>;
    updatePaymentStatus(orderId: string, status: string): Promise<Order | null>;
    updateBibNumber(orderId: string, bibNumber: string): Promise<Order | null>;
    hasUserAlreadyPurchased(eventId: string, userId: string): Promise<boolean>;
}