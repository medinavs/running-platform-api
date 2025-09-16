import { Route } from "@/core/decorators/route";
import { CreateEventRequestUseCase } from "@/use-cases/create-event-request";
import { FastifyReply, FastifyRequest } from "fastify";
import { createEventRequestSchema } from "./schemas/event-request";
import { EventRequest } from "@/models/event-request";
import { FetchEventsRequestsUseCase } from "@/use-cases/fetch-events-requests";
import { ApproveEventRequestUseCase } from "@/use-cases/approve-event-request";
import z from "zod";
import { RefuseEventRequestUseCase } from "@/use-cases/refuse-event-request";
import { verifyUserRole } from "../middlewares/verify-user-role";

export class EventsRequestsController {
    constructor(
        private readonly createEventRequestUseCase: CreateEventRequestUseCase,
        private readonly fetchEventsRequests: FetchEventsRequestsUseCase,
        private readonly approveEventRequestUseCase: ApproveEventRequestUseCase,
        private readonly refuseEventRequestUseCase: RefuseEventRequestUseCase
    ) { }

    @Route('POST', '/requests/events', {
        schema: z.object({
            body: createEventRequestSchema,
        }),
        middlewares: [verifyUserRole(['organizer', 'admin'])],
    })
    async createEventRequest(request: FastifyRequest, reply: FastifyReply) {
        try {
            const multipart = request.parts();

            let eventData = null;
            let bannerFile = null;

            for await (const part of multipart) {
                if (part.type === 'file' && part.fieldname === 'banner') {
                    const buffer = await part.toBuffer();
                    bannerFile = {
                        filename: part.filename,
                        mimetype: part.mimetype,
                        buffer: buffer
                    };
                } else if (part.fieldname === 'eventData') {
                    if (part.type === 'field') {
                        try {
                            eventData = JSON.parse(part.value as string);
                        } catch (error) {
                            console.error('Error parsing eventData JSON:', error);
                            return reply.status(400).send({ error: 'Invalid event data format' });
                        }
                    }
                }
            }

            if (!eventData) {
                return reply.status(400).send({ error: 'No event data provided' });
            }

            if (!bannerFile) {
                return reply.status(400).send({ error: 'No banner file uploaded' });
            }

            const bannerFileObject = new File(
                [bannerFile.buffer],
                bannerFile.filename,
                { type: bannerFile.mimetype }
            );

            const eventRequestWithBanner = {
                ...eventData,
                banner: bannerFileObject
            };

            const createdEvent = await this.createEventRequestUseCase.execute(eventRequestWithBanner);
            return reply.status(201).send(createdEvent);
        } catch (error) {
            console.error('Error creating event request:', error);
            return reply.status(500).send({ error: 'Failed to create event request' });
        }
    }

    @Route('GET', '/requests/events', {
        middlewares: [verifyUserRole(['admin'])],
    })
    async getEventRequests(request: FastifyRequest, reply: FastifyReply) {
        try {
            const events = await this.fetchEventsRequests.execute();
            return reply.status(200).send(events);
        } catch (error) {
            console.error('Error fetching event requests:', error);
            return reply.status(500).send({ error: 'Failed to fetch event requests' });
        }
    }

    @Route('PUT', '/requests/events/:id/approve', {
        schema: z.object({
            params: z.object({
                id: z.string()
            })
        }),
        middlewares: [verifyUserRole(['admin'])]
    })
    async approveEventRequest(
        request: FastifyRequest<{ Params: { id: string } }>,
        reply: FastifyReply
    ) {
        try {
            const eventId = request.params.id;
            const approvedEvent = await this.approveEventRequestUseCase.execute(eventId);
            return reply.status(200).send(approvedEvent);
        } catch (error) {
            console.error('Error approving event request:', error);
            return reply.status(500).send({ error: 'Failed to approve event request' });
        }
    }

    @Route('PUT', '/requests/events/:id/refuse', {
        schema: z.object({
            params: z.object({
                id: z.string()
            })
        }),
        middlewares: [verifyUserRole(['admin'])]
    })
    async refuseEventRequest(
        request: FastifyRequest<{ Params: { id: string } }>,
        reply: FastifyReply
    ) {
        try {
            const eventId = request.params.id;
            const refusedEvent = await this.refuseEventRequestUseCase.execute(eventId);
            return reply.status(200).send(refusedEvent);
        } catch (error) {
            console.error('Error refusing event request:', error);
            return reply.status(500).send({ error: 'Failed to refuse event request' });
        }
    }
}