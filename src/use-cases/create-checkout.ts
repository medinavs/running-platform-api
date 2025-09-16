import { Category } from "@/models/event";
import { EventRepository } from "@/repositories/event-repository";
import { OrderRepository } from "@/repositories/order-repository";
import { UserRepository } from "@/repositories/user-repository";
import type Stripe from "stripe";

interface CreateCheckoutParams {
    eventId: string;
    userId: string;
    categoryName: string;
    tShirtSize: string;
    ageGroup: string;
    name: string;
    cpf: string;
    header: {
        origin: string;
    };
}

export class CreateCheckoutUseCase {
    constructor(
        private readonly stripeClient: Stripe,
        private readonly eventRepository: EventRepository,
        private readonly orderRepository: OrderRepository,
        private readonly userRepository: UserRepository
    ) { }

    async execute({ eventId, userId, categoryName, tShirtSize, ageGroup, header, name, cpf }: CreateCheckoutParams) {
        if (!eventId || !userId) {
            throw new Error("Event ID and User ID are required to create a checkout session");
        }

        const cpfNumbersOnly = cpf.replace(/\D/g, '');

        if (cpfNumbersOnly.length !== 11) {
            throw new Error("Invalid CPF");
        }

        const hasUserAlreadyPurchased = await this.orderRepository.hasUserAlreadyPurchased(eventId, userId);

        if (hasUserAlreadyPurchased) {
            throw new Error("User has already purchased a ticket for this event");
        }

        const user = await this.userRepository.findById(userId);

        if (!user) {
            throw new Error("User not found");
        }

        const event = await this.eventRepository.findById(eventId);

        if (!event) {
            throw new Error("Event not found");
        }

        const isBetweenRegistrationPeriod =
            new Date(event.registration_end_date) > new Date() &&
            new Date(event.registration_start_date) <= new Date();

        if (!isBetweenRegistrationPeriod) {
            throw new Error("Registration period is not active");
        }

        const organizerAccountId = event.organizer_stripe_account_id.trim();

        if (!organizerAccountId) {
            throw new Error("Organizer doesn't have a connected Stripe account");
        }

        const categories: Category[] = event.categories

        const selectedCategory = categories.find(category => category.name === categoryName);

        if (!selectedCategory) {
            throw new Error("Category not found");
        }

        const hasSlots = selectedCategory.slots > 0;

        if (!hasSlots) {
            throw new Error("No available slots for the selected category");
        }

        // min age in ageGroup - ageGroup from body is in format "19-29", "29-39", ...
        const ageGroupFromBodyFormatted = parseInt(ageGroup.split('-')[0]);

        const hasCategoryMinAge = selectedCategory.min_age ? ageGroupFromBodyFormatted >= selectedCategory.min_age : true;

        if (!hasCategoryMinAge) {
            throw new Error(`Minimum age for this category is ${selectedCategory.min_age}`);
        }

        const eventPrice = this.determinePrice(selectedCategory)

        const platformFeePercent = 10; // 10%
        const platformFeeAmount = Math.round(eventPrice * platformFeePercent / 100);

        const checkoutSession = await this.stripeClient.checkout.sessions.create({
            customer_email: user.email || "",
            line_items: [
                {
                    price_data: {
                        currency: 'brl',
                        product_data: {
                            name: `${event.name} - ${selectedCategory.name}`,
                            description: `Inscrição para o evento "${event.name}" na categoria ${selectedCategory.name}`,
                            images: [event.banner_url || ''],
                            metadata: {
                                event_id: eventId,
                                category: selectedCategory.name,
                            },
                        },
                        unit_amount: eventPrice * 100, // to cents
                    },
                    quantity: 1,
                },
            ],
            payment_method_types: ['card', 'boleto'], // depois irei adicionar o pix, nao temos acesso no momento
            payment_method_options: {
                card: {
                    request_three_d_secure: 'automatic',
                },
                boleto: {
                    expires_after_days: 2,
                },
                pix: {
                    expires_after_seconds: 2 * 60 * 60, // 2 hours
                }
            },
            success_url: `${header.origin}/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${header.origin}/events/${eventId}`,
            mode: 'payment',
            payment_intent_data: {
                transfer_data: {
                    destination: organizerAccountId,
                    // value = total - fee
                    amount: (eventPrice * 100) - (platformFeeAmount * 100),
                },
            },
            metadata: {
                user_id: userId,
                event_id: eventId,
                category: selectedCategory.name,
                t_shirt_size: tShirtSize ?? '',
                age_group: ageGroup ?? '',
                platform_fee: platformFeeAmount,
                organizer_amount: eventPrice - platformFeeAmount,
                organizer_account_id: organizerAccountId,
                participant_name: name,
                participant_cpf: cpfNumbersOnly,
            },
        });

        return {
            sessionId: checkoutSession.id,
        };
    }

    private determinePrice(category: Category): number {
        if (!category.price_by_date || !category.pricing || category.pricing.length === 0) {
            return category.pricing?.[0]?.price || 0;
        }

        const now = new Date();

        const sortedPricing = [...category.pricing].sort((a, b) => {
            return new Date(b.from).getTime() - new Date(a.from).getTime();
        });

        for (const period of sortedPricing) {
            const periodDate = new Date(period.from);
            if (now >= periodDate) {
                return period.price;
            }
        }

        return category.pricing[0].price;
    }
}