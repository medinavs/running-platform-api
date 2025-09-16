import { Route } from "@/core/decorators/route";
import { env } from "@/env";
import { EventRepository } from "@/repositories/event-repository";
import { OrderRepository } from "@/repositories/order-repository";
import { UserRepository } from "@/repositories/user-repository";
import { FastifyReply, FastifyRequest } from "fastify";
import type { Resend } from "resend";
import type Stripe from "stripe";
import { Event } from "@/models/event";
import { render } from "@react-email/components";
import BoletoNotPaidEmail from '../../../emails/boleto-not-paid';
import CheckoutPaidEmail from "emails/checkout-paid";
import CheckoutExpiredEmail from "emails/checkout-expired";
import BoletoToPayEmail from "emails/boleto-to-pay";


export class WebhookController {
    constructor(
        private orderRepository: OrderRepository,
        private eventRepository: EventRepository,
        private userRepository: UserRepository,
        private stripeClient: Stripe,
        private resendClient: Resend,
    ) { }

    @Route('POST', '/webhooks/stripe', {
        config: {
            rawBody: true
        }
    })
    public async handleStripeWebhook(request: FastifyRequest, reply: FastifyReply) {
        const signature = request.headers['stripe-signature'];

        if (!signature) {
            return reply.status(400).send({ error: 'Missing signature' });
        }


        if (!request.rawBody) {
            console.error('Missing rawBody in request');
            return reply.status(400).send({ error: 'Missing raw request body' });
        }

        const event = this.stripeClient.webhooks.constructEvent(
            request.rawBody,
            signature,
            env.STRIPE_WEBHOOK_SECRET
        )

        console.log(`Received event: ${event.type}`);

        switch (event.type) {
            case "checkout.session.completed": {
                const session = event.data.object;

                if (session.payment_status === "paid") {
                    const userId = session.metadata?.user_id;
                    const eventId = session.metadata?.event_id;
                    const category = session.metadata?.category;
                    const tShirtSize = session.metadata?.t_shirt_size;
                    const ageGroup = session.metadata?.age_group;
                    const platformFee = session.metadata?.platform_fee;
                    const organizerAmount = session.metadata?.organizer_amount;
                    const participantCpf = session.metadata?.participant_cpf;
                    const participantName = session.metadata?.participant_name;

                    if (userId && eventId && category) {
                        const eventCheckout = await this.eventRepository.findById(eventId);

                        const bibNumber = await this.generateBibNumber(eventCheckout!, category);

                        const orderCreated = await this.orderRepository.create({
                            user_id: userId,
                            event_id: eventId,
                            category,
                            bib_number: bibNumber ?? '',
                            t_shirt_size: tShirtSize ?? '',
                            age_group: ageGroup ?? '',
                            payment_status: 'paid',
                            payment_method: 'credit_card', // depois associar o metodo ao pedido
                            checkout_session_id: session.id,
                            amount: session.amount_total! / 100, // convert of cents
                            platform_fee: Number(platformFee),
                            organizer_amount: Number(organizerAmount),
                            participant_cpf: participantCpf ?? '',
                            participant_name: participantName ?? '',
                            created_at: new Date(),
                        });

                        await this.decrementCategorySlot(eventCheckout!, category);

                        console.log(`Registration created for user ${userId} in event ${eventId}, category ${category}`);

                        const user = await this.userRepository.findById(userId);

                        const qrCodeData = JSON.stringify({
                            eventId: orderCreated.event_id,
                            userId: orderCreated.user_id,
                            bibNumber,
                            registrationId: orderCreated.id,
                        });

                        const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(qrCodeData)}`;

                        const eventDate = eventCheckout?.event_date
                            ? new Date(eventCheckout.event_date).toLocaleDateString('pt-BR')
                            : 'Data a confirmar';

                        const orderInfo = {
                            participant_name: orderCreated.participant_name || user?.name || '',
                            participant_cpf: orderCreated.participant_cpf || '',
                            category: orderCreated.category,
                            amount: orderCreated.amount,
                            t_shirt_size: orderCreated.t_shirt_size,
                            age_group: orderCreated.age_group,
                            checkout_session_id: orderCreated.checkout_session_id,
                            payment_method: "card",
                            payment_status: "paid",
                            created_at: orderCreated.created_at,
                            event_id: orderCreated.event_id
                        };

                        const emailHtml = await render(
                            CheckoutPaidEmail({
                                userName: user?.name || "Participante",
                                eventName: eventCheckout?.name || "",
                                eventDate: eventDate,
                                eventAddress: eventCheckout?.location_address || "",
                                eventCity: eventCheckout?.location_city || "",
                                eventState: eventCheckout?.location_state || "",
                                orderInfo,
                                qrCodeUrl,
                            })
                        );

                        await this.resendClient.emails.send({
                            from: "no-reply@panrunnersports.com.br",
                            to: [user?.email || ""],
                            subject: "Seu pagamento foi recebido com sucesso!",
                            html: emailHtml,
                        });
                    }
                }

                if (
                    session.payment_status === "unpaid" &&
                    session.payment_intent
                ) {
                    // boleto payment
                    const paymentIntent = await this.stripeClient.paymentIntents.retrieve(
                        session.payment_intent.toString()
                    );

                    const hostedVoucherUrl =
                        paymentIntent.next_action?.boleto_display_details
                            ?.hosted_voucher_url;

                    if (hostedVoucherUrl) {
                        // pending status because is Boleto
                        const userId = session.metadata?.user_id;
                        const eventId = session.metadata?.event_id;
                        const category = session.metadata?.category;
                        const tShirtSize = session.metadata?.t_shirt_size;
                        const ageGroup = session.metadata?.age_group;
                        const participantName = session.metadata?.participant_name;
                        const participantCpf = session.metadata?.participant_cpf;

                        if (userId && eventId && category) {
                            await this.orderRepository.create({
                                user_id: userId,
                                event_id: eventId,
                                category,
                                bib_number: '',
                                t_shirt_size: tShirtSize ?? '',
                                age_group: ageGroup ?? '',
                                payment_status: 'pending',
                                payment_method: 'boleto',
                                checkout_session_id: session.id,
                                amount: session.amount_total! / 100,
                                boleto_url: hostedVoucherUrl,
                                participant_name: participantName ?? '',
                                participant_cpf: participantCpf ?? '',
                                created_at: new Date(),
                            });

                            console.log(`Boleto generated for user ${userId} in event ${eventId}, URL: ${hostedVoucherUrl}`);

                            const user = await this.userRepository.findById(userId);
                            const eventData = await this.eventRepository.findById(eventId);

                            const today = new Date();
                            const expirationDate = new Date(today);
                            expirationDate.setDate(today.getDate() + 3); // 3 days

                            const formattedExpirationDate = expirationDate.toLocaleDateString('pt-BR');

                            const eventDate = eventData?.event_date
                                ? new Date(eventData.event_date).toLocaleDateString('pt-BR')
                                : 'Data a confirmar';

                            const orderInfo = {
                                participant_name: participantName || user?.name || '',
                                participant_cpf: participantCpf || '',
                                category,
                                amount: session.amount_total! / 100,
                                payment_status: 'pending',
                                payment_method: 'boleto',
                                event_id: eventId,
                                created_at: new Date(),
                            };

                            const emailHtml = await render(
                                BoletoToPayEmail({
                                    userName: user?.name || "Participante",
                                    eventName: eventData?.name || "",
                                    eventDate: eventDate,
                                    eventAddress: eventData?.location_address || "",
                                    eventCity: eventData?.location_city || "",
                                    eventState: eventData?.location_state || "",
                                    orderInfo,
                                    boletoUrl: hostedVoucherUrl,
                                    boletoExpirationDate: formattedExpirationDate
                                })
                            );

                            await this.resendClient.emails.send({
                                from: "no-reply@panrunnersports.com.br",
                                to: [user?.email || ""],
                                subject: `Boleto gerado para ${eventData?.name || "evento"}`,
                                html: emailHtml
                            });
                        }
                    }
                }
                break;
            }

            case "checkout.session.expired": {
                const session = event.data.object;

                if (session.payment_status === "unpaid") {
                    const checkoutSessionId = session.id;

                    const registration = await this.orderRepository.findByCheckoutSessionId(checkoutSessionId);
                    if (registration) {
                        await this.orderRepository.updatePaymentStatus(registration.id, 'expired');
                        console.log(`Registration with checkout session ${checkoutSessionId} marked as expired`);

                        const eventCheckoutExpired = await this.eventRepository.findById(registration.event_id);
                        const user = await this.userRepository.findById(registration.user_id);

                        const emailHtml = await render(
                            CheckoutExpiredEmail({
                                userName: user?.name || registration.participant_name || "Participante",
                                eventName: eventCheckoutExpired?.name || "evento",
                                eventId: registration.event_id,
                                paymentMethod: registration.payment_method,
                                eventImageUrl: eventCheckoutExpired?.banner_url || undefined,
                                websiteUrl: "https://panrunnersports.com.br"
                            })
                        );

                        await this.resendClient.emails.send({
                            from: "no-reply@panrunnersports.com.br",
                            to: [user?.email || ""],
                            subject: registration.payment_method === 'boleto'
                                ? `Seu boleto para ${eventCheckoutExpired?.name} expirou`
                                : `Seu pagamento para ${eventCheckoutExpired?.name} expirou`,
                            html: emailHtml
                        });
                    }
                }
                break;
            }

            // boleto payment succeeded
            case "checkout.session.async_payment_succeeded": {
                const session = event.data.object;

                if (session.payment_status === "paid") {
                    const checkoutSessionId = session.id;

                    const registration = await this.orderRepository.findByCheckoutSessionId(checkoutSessionId);
                    if (registration) {
                        const eventCheckout = await this.eventRepository.findById(registration.event_id);

                        await this.orderRepository.updatePaymentStatus(registration.id, 'paid');
                        console.log(`Registration with checkout session ${checkoutSessionId} marked as paid`);

                        // generate bibNumber and decrement category slot after payment
                        const bibNumber = await this.generateBibNumber(eventCheckout!, registration.category);
                        await this.decrementCategorySlot(eventCheckout!, registration.category);

                        await this.orderRepository.updateBibNumber(registration.id, bibNumber);
                        console.log(`Bib number for registration ${registration.id} updated to ${bibNumber}`);

                        const user = await this.userRepository.findById(registration.user_id);

                        const qrCodeData = JSON.stringify({
                            eventId: registration.event_id,
                            userId: registration.user_id,
                            bibNumber,
                            registrationId: registration.id,
                        });

                        const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(qrCodeData)}`;

                        const eventDate = eventCheckout?.event_date
                            ? new Date(eventCheckout.event_date).toLocaleDateString('pt-BR')
                            : 'Data a confirmar';

                        const orderInfo = {
                            participant_name: registration.participant_name || user?.name || '',
                            participant_cpf: registration.participant_cpf || '',
                            category: registration.category,
                            amount: registration.amount,
                            t_shirt_size: registration.t_shirt_size,
                            age_group: registration.age_group,
                            checkout_session_id: registration.checkout_session_id,
                            payment_method: "boleto",
                            payment_status: "paid",
                            boleto_url: registration.boleto_url || '',
                            created_at: registration.created_at,
                            event_id: registration.event_id
                        };

                        const emailHtml = await render(
                            CheckoutPaidEmail({
                                userName: user?.name || "Participante",
                                eventName: eventCheckout?.name || "",
                                eventDate: eventDate,
                                eventAddress: eventCheckout?.location_address || "",
                                eventCity: eventCheckout?.location_city || "",
                                eventState: eventCheckout?.location_state || "",
                                orderInfo,
                                qrCodeUrl,
                            })
                        );

                        // depois incluir o pedido
                        await this.resendClient.emails.send({
                            from: "no-reply@panrunnersports.com.br",
                            to: [user?.email || ""],
                            subject: "Seu boleto foi pago com sucesso!",
                            html: emailHtml,
                        });
                    }
                }
                break;
            }

            // boleto payment failed
            case "checkout.session.async_payment_failed": {
                const session = event.data.object;

                if (session.payment_status === "unpaid") {
                    const checkoutSessionId = session.id;

                    const registration = await this.orderRepository.findByCheckoutSessionId(checkoutSessionId);
                    if (registration) {
                        await this.orderRepository.updatePaymentStatus(registration.id, 'failed');
                        console.log(`Registration with checkout session ${checkoutSessionId} marked as failed`);

                        const eventCheckoutFailed = await this.eventRepository.findById(registration.event_id);
                        const user = await this.userRepository.findById(registration.user_id);

                        const emailHtml = await render(
                            BoletoNotPaidEmail({
                                userName: user?.name || "Participante",
                                eventName: eventCheckoutFailed?.name || "evento",
                                eventId: registration.event_id,
                                failureReason: "O pagamento do boleto não foi confirmado pelo sistema bancário dentro do prazo estabelecido.",
                                supportEmail: "suporte@panrunnersports.com.br",
                                websiteUrl: "https://panrunnersports.com.br"
                            })
                        );

                        await this.resendClient.emails.send({
                            from: "no-reply@panrunnersports.com.br",
                            to: [user?.email || ""],
                            subject: "Seu boleto não foi pago",
                            html: emailHtml,
                        });
                    }
                }
                break;
            }
        }
    }

    async generateBibNumber(event: Event, categoryName: string): Promise<string> {
        if (!event || !event.categories) {
            throw new Error(`Event ${event.id} not found or has no categories`);
        }

        const categories = typeof event.categories === 'string'
            ? JSON.parse(event.categories)
            : event.categories;

        const category = categories.find((cat: any) => cat.name === categoryName);
        if (!category) {
            throw new Error(`Category ${categoryName} not found in event ${event.id}`);
        }

        const totalSlots = category.initial_slots || 0;
        const availableSlots = category.slots || 0;
        const usedSlots = totalSlots - availableSlots;

        const categoryPrefix = categoryName.substring(0, 3).toUpperCase();
        const sequentialNumber = (usedSlots + 1).toString().padStart(3, '0');
        const bibNumber = `${categoryPrefix}${sequentialNumber}`;

        return bibNumber;
    }

    async decrementCategorySlot(event: Event, categoryName: string): Promise<void> {
        if (!event || !event.categories) {
            throw new Error(`Event ${event.id} not found or has no categories`);
        }

        const categories = typeof event.categories === 'string'
            ? JSON.parse(event.categories)
            : event.categories;

        const updatedCategories = categories.map((category: any) => {
            if (category.name === categoryName) {
                const slots = Math.max(0, (category.slots || 0) - 1);
                return { ...category, slots };
            }
            return category;
        });

        await this.eventRepository.save({
            ...event,
            current_participants: String((Number(event.current_participants) || 0) + 1),
            categories: updatedCategories
        });

        console.log(`decreased slot count for category ${categoryName} in event ${event.id}`);
    }
}