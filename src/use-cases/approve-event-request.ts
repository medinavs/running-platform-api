import { EventRepository } from "@/repositories/event-repository";
import { EventRequestRepository } from "@/repositories/event-request-repository";
import { UserRepository } from "@/repositories/user-repository";
import { render } from "@react-email/components";
import EventApprovalEmail from "emails/event-approval-email";
import type { Resend } from "resend";

enum EventStatus {
    PENDING = "PENDING",
    APPROVED = "APPROVED",
    REFUSED = "REFUSED"
}

export class ApproveEventRequestUseCase {
    constructor(
        private readonly eventRequestRepository: EventRequestRepository,
        private readonly userRepository: UserRepository,
        private readonly eventRepository: EventRepository,
        private readonly resend: Resend
    ) { }

    async execute(eventId: string): Promise<void> {
        const eventRequest = await this.eventRequestRepository.findById(eventId);

        if (!eventRequest) {
            throw new Error("Event request not found");
        }

        const organizer = await this.userRepository.findById(eventRequest.organizer_id);

        if (!organizer) {
            throw new Error("Organizer not found");
        }

        if (!organizer.organizer_stripe_account_id) {
            throw new Error("Organizer does not have a Stripe account");
        }

        eventRequest.status = EventStatus.APPROVED;

        const eventApproved = await this.eventRequestRepository.save(eventRequest);

        if (!eventApproved) {
            throw new Error("Event request approval failed");
        }

        // @TODO make a mapper
        const eventCreated = await this.eventRepository.create({
            name: eventApproved.event_name,
            event_date: eventApproved.event_date,
            location_zip: eventApproved.location_zip,
            location_address: eventApproved.location_address,
            location_city: eventApproved.location_city,
            location_state: eventApproved.location_state,
            registration_start_date: eventApproved.registration_start_date,
            registration_end_date: eventApproved.registration_end_date,
            categories: eventApproved.categories,
            is_public: true,
            description: eventApproved.description || "",
            banner_url: eventApproved.banner_url,
            contact_email: eventApproved.contact_email,
            contact_phone: eventApproved.contact_phone,
            logo_url: eventApproved.logo_url,
            is_active: true,
            max_participants: eventApproved.max_participants,
            request_id: eventApproved.id,
            organizer_stripe_account_id: organizer?.organizer_stripe_account_id || "",
            organizer_name: organizer?.name || "",
        });

        if (!eventCreated.data) {
            throw new Error("Event creation failed");
        }

        const eventDate = new Date(eventApproved.event_date);
        const formattedDate = eventDate.toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });

        const eventLocation = `${eventApproved.location_address}, ${eventApproved.location_city} - ${eventApproved.location_state}`;

        const eventDetailsUrl = `https://panrunnersports.com.br/events/${eventCreated.data.id}`;

        const emailHtml = await render(
            EventApprovalEmail({
                organizerName: organizer?.name || "Organizador",
                eventName: eventApproved.event_name,
                eventDate: formattedDate,
                eventLocation: eventLocation,
                eventBannerUrl: eventApproved.banner_url || "",
                eventDetailsUrl: eventDetailsUrl
            })
        );

        const emailSend = await this.resend.emails.send({
            from: "no-reply@panrunnersports.com.br",
            to: [eventApproved.contact_email || ""],
            subject: `Seu evento ${eventApproved.event_name} foi aprovado na PanRunner!`,
            html: emailHtml
        });

        if (!emailSend) {
            throw new Error("Email sending failed");
        }

        return;
    }
}