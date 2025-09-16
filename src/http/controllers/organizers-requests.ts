import { Route } from "@/core/decorators/route";
import { FastifyReply, FastifyRequest } from "fastify";
import z from "zod";
import { CreateOrganizerRequestUseCase } from "@/use-cases/create-organizer-request";
import { FetchOrganizersRequestsUseCase } from "@/use-cases/fetch-organizers-requests";
import { ApproveOrganizerRequestUseCase } from "@/use-cases/approve-organizer-request";
import { RefuseOrganizerRequestUseCase } from "@/use-cases/refuse-organizer-request";
import { OrganizerRequest } from "@/models/organizer-request";
import { createOrganizerRequestSchema } from "./schemas/organizer-request";
import { verifyUserRole } from "../middlewares/verify-user-role";

export class OrganizersRequestsController {
    constructor(
        private readonly createOrganizerRequestUseCase: CreateOrganizerRequestUseCase,
        private readonly fetchOrganizersRequestsUseCase: FetchOrganizersRequestsUseCase,
        private readonly approveOrganizerRequestUseCase: ApproveOrganizerRequestUseCase,
        private readonly refuseOrganizerRequestUseCase: RefuseOrganizerRequestUseCase
    ) { }

    @Route('POST', '/requests/organizers', {
        schema: z.object({
            body: createOrganizerRequestSchema,
        })
    })
    async createOrganizerRequest(request: FastifyRequest, reply: FastifyReply) {
        try {
            const organizerData = request.body;
            const createdOrganizer = await this.createOrganizerRequestUseCase.execute(organizerData as OrganizerRequest);
            return reply.status(201).send(createdOrganizer);
        } catch (error) {
            console.error('Error creating organizer request:', error);
            return reply.status(500).send({ error: 'Failed to create organizer request' });
        }
    }

    @Route('GET', '/requests/organizers', {
        middlewares: [verifyUserRole(['admin'])]
    })
    async getOrganizerRequests(request: FastifyRequest, reply: FastifyReply) {
        try {
            const organizers = await this.fetchOrganizersRequestsUseCase.execute();
            return reply.status(200).send(organizers);
        } catch (error) {
            console.error('Error fetching organizer requests:', error);
            return reply.status(500).send({ error: 'Failed to fetch organizer requests' });
        }
    }

    @Route('PUT', '/requests/organizers/:id/approve', {
        schema: z.object({
            params: z.object({
                id: z.string()
            })
        }),
        middlewares: [verifyUserRole(['admin'])]
    })
    async approveOrganizerRequest(
        request: FastifyRequest<{ Params: { id: string } }>,
        reply: FastifyReply
    ) {
        try {
            const organizerId = request.params.id;
            const approvedOrganizer = await this.approveOrganizerRequestUseCase.execute(organizerId);
            return reply.status(200).send(approvedOrganizer);
        } catch (error) {
            console.error('Error approving organizer request:', error);
            return reply.status(500).send({ error: 'Failed to approve organizer request' });
        }
    }

    @Route('PUT', '/requests/organizers/:id/refuse', {
        schema: z.object({
            params: z.object({
                id: z.string()
            })
        }),
        middlewares: [verifyUserRole(['admin'])]
    })
    async refuseOrganizerRequest(
        request: FastifyRequest<{ Params: { id: string } }>,
        reply: FastifyReply
    ) {
        try {
            const organizerId = request.params.id;
            const refusedOrganizer = await this.refuseOrganizerRequestUseCase.execute(organizerId);
            return reply.status(200).send(refusedOrganizer);
        } catch (error) {
            console.error('Error refusing organizer request:', error);
            return reply.status(500).send({ error: 'Failed to refuse organizer request' });
        }
    }
}