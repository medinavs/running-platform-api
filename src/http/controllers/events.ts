import { FastifyReply, FastifyRequest } from 'fastify';
import { Route } from '@/core/decorators/route';
import { FetchEventsUseCase } from '@/use-cases/fetch-events';
import { EventFilters } from '@/@types/events-filter';
import { FetchOrganizerEventsUseCase } from '@/use-cases/fetch-organizer-events';

export class EventsController {
    constructor(
        private readonly fetchEventsUseCase: FetchEventsUseCase,
        private readonly fetchOrganizerEventsUseCase: FetchOrganizerEventsUseCase
    ) { }

    @Route('GET', '/events')
    async fetchEvents(request: FastifyRequest, reply: FastifyReply) {
        try {
            const events = await this.fetchEventsUseCase.execute(request.query as EventFilters);
            return reply.send(events);
        } catch (error) {
            console.error('Error fetching events:', error);
            return reply.status(500).send({ error: 'Failed to fetch events' });
        }
    }

    @Route('GET', '/organizer/:organizerId/events')
    async fetchOrganizerEvents(request: FastifyRequest<{ Params: { organizerId: string } }>, reply: FastifyReply) {
        try {
            const organizerId = request.params.organizerId as string;
            const events = await this.fetchOrganizerEventsUseCase.execute(organizerId);
            return reply.send(events);
        } catch (error) {
            console.error('Error fetching organizer events:', error);
            return reply.status(500).send({ error: 'Failed to fetch organizer events' });
        }
    }
}