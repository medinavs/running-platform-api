import { OrganizerRepository } from "@/repositories/organizer-repository";
import { UserRepository } from "@/repositories/user-repository";
import type { ClerkClient } from "@clerk/fastify";
import { render } from "@react-email/components";
import OrganizerApprovalEmail from "emails/organizer-approval-email";
import type { Resend } from "resend";
import Stripe from "stripe";
import { v4 as uuidv4 } from "uuid";

enum OrganizerStatus {
    PENDING = "PENDING",
    APPROVED = "APPROVED",
    REFUSED = "REFUSED"
}

export class ApproveOrganizerRequestUseCase {
    constructor(
        private readonly userRepository: UserRepository,
        private readonly organizerRepository: OrganizerRepository,
        private readonly resend: Resend,
        private readonly clerkClient: ClerkClient,
        private readonly stripeClient: Stripe
    ) { }

    async execute(requestId: string): Promise<void> {
        const organizerRequest = await this.organizerRepository.findById(requestId);

        if (!organizerRequest) {
            throw new Error("Organizer request not found");
        }

        organizerRequest.status = OrganizerStatus.APPROVED;

        const organizerApproved = await this.organizerRepository.save(organizerRequest);

        if (!organizerApproved) {
            throw new Error("Organizer request approval failed");
        }

        const randomPassword = uuidv4()

        const clerkUser = await this.clerkClient.users.createUser({
            emailAddress: [organizerApproved.email || ""],
            password: randomPassword,
            firstName: organizerApproved.full_name || "",
            privateMetadata: { role: "organizer" },
        })

        if (!clerkUser) {
            throw new Error("Clerk user creation failed");
        }

        const stripeAccount = await this.stripeClient.accounts.create({
            type: 'express',
            country: 'BR',
            email: organizerApproved.email || "",
            capabilities: {
                card_payments: {
                    requested: true,
                },
                transfers: {
                    requested: true,
                }
            },
        })

        if (!stripeAccount) {
            throw new Error("Stripe account creation failed");
        }

        const stripeAccountLink = await this.stripeClient.accountLinks.create({
            account: stripeAccount.id,
            refresh_url: "https://panrunner.com", // depois ajustar
            return_url: "https://panrunner.com", // depois ajustar
            type: "account_onboarding"
        })

        if (!stripeAccountLink) {
            throw new Error("Stripe account link creation failed");
        }

        const dbUser = await this.userRepository.create({
            email: String(clerkUser.emailAddresses[0].emailAddress) || "",
            name: clerkUser.firstName || "",
            phone_number: clerkUser.phoneNumbers[0]?.phoneNumber || "",
            role: "organizer",
            clerk_id: clerkUser.id,
            image_url: clerkUser.imageUrl || "",
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
            organizer_stripe_account_id: null,
        });

        if (!dbUser) {
            throw new Error("User to db creation failed");
        }

        const emailHtml = await render(
            OrganizerApprovalEmail({
                userName: dbUser.data?.name,
                userEmail: dbUser.data?.email,
                temporaryPassword: randomPassword,
                stripeAccountUrl: stripeAccountLink.url
            })
        );

        const emailSend = await this.resend.emails.send({
            from: "no-reply@panrunnersports.com.br",
            to: [dbUser.data?.email || ""],
            subject: "Seu pedido de se tornar organizador foi aprovado na PanRunner!",
            html: emailHtml
        });

        if (!emailSend) {
            throw new Error("Email sending failed");
        }

        return;
    }
}