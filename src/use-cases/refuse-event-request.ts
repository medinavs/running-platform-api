import { EventRequestRepository } from "@/repositories/event-request-repository";
import { UserRepository } from "@/repositories/user-repository";
import { render } from "@react-email/components";
import EventRefuseEmail from "emails/event-refuse-email";
import type { Resend } from "resend";

enum EventStatus {
    PENDING = "PENDING",
    APPROVED = "APPROVED",
    REFUSED = "REFUSED"
}

export class RefuseEventRequestUseCase {
    constructor(
        private readonly eventRequestRepository: EventRequestRepository,
        private readonly userRepository: UserRepository,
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

        eventRequest.status = EventStatus.REFUSED;

        const eventRefused = await this.eventRequestRepository.save(eventRequest);

        if (!eventRefused) {
            throw new Error("Event request refusal failed");
        }

        const emailHtml = await render(
            EventRefuseEmail({
                organizerName: organizer?.name || "Organizador",
                eventName: eventRefused.event_name,
                refuseReason: "O evento não atende aos critérios da plataforma.",
                guidelinesUrl: "https://panrunnersports.com.br",
                supportEmail: "suporte@panrunnersports.com.br"
            })
        );

        const emailSend = await this.resend.emails.send({
            from: "no-reply@panrunnersports.com.br",
            to: [eventRefused.contact_email || ""],
            subject: `Atualização sobre seu evento ${eventRefused.event_name}`,
            html: emailHtml
        });

        if (!emailSend) {
            throw new Error("Email sending failed");
        }

        return;
    }
}