import { OrganizerRepository } from "@/repositories/organizer-repository";
import { UserRepository } from "@/repositories/user-repository";
import type { ClerkClient } from "@clerk/fastify";
import { render } from "@react-email/components";
import OrganizerRefuseEmail from "emails/organizer-refuse-email";
import type { Resend } from "resend";
import { v4 as uuidv4 } from "uuid";

enum OrganizerStatus {
    PENDING = "PENDING",
    APPROVED = "APPROVED",
    REFUSED = "REFUSED"
}

export class RefuseOrganizerRequestUseCase {
    constructor(
        private readonly organizerRepository: OrganizerRepository,
        private readonly resend: Resend,
    ) { }

    async execute(requestId: string): Promise<void> {
        const organizerRequest = await this.organizerRepository.findById(requestId);

        if (!organizerRequest) {
            throw new Error("Organizer request not found");
        }

        organizerRequest.status = OrganizerStatus.REFUSED;

        const organizerRefused = await this.organizerRepository.save(organizerRequest);

        if (!organizerRefused) {
            throw new Error("Organizer request refusal failed");
        }

        const emailHtml = await render(
            OrganizerRefuseEmail({
                userName: organizerRequest.full_name,
                refuseReason: "Identificamos inconsistências nos dados cadastrais fornecidos. Para garantir a segurança e confiabilidade da nossa plataforma, precisamos de informações completas e verificáveis."
            })
        );

        const emailSend = await this.resend.emails.send({
            from: "no-reply@panrunnersports.com.br",
            to: [organizerRequest.email || ""],
            subject: "Atualização sobre seu pedido para ser organizador na PanRunner",
            html: emailHtml
        });

        if (!emailSend) {
            throw new Error("Email sending failed");
        }

        return;
    }
}