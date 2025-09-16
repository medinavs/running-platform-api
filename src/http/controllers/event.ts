import { FastifyReply, FastifyRequest } from 'fastify';
import { Route } from '@/core/decorators/route';
import { SaveResultsUseCase } from '@/use-cases/save-results';
import { FetchEventResultsUseCase } from '@/use-cases/fetch-event-results';
import { FetchEventUseCase } from '@/use-cases/fetch-event';

export class EventController {
    constructor(
        private readonly saveResultsUseCase: SaveResultsUseCase,
        private readonly fetchEventResultsUseCase: FetchEventResultsUseCase,
        private readonly fetchEventUseCase: FetchEventUseCase
    ) { }

    @Route('GET', '/events/:eventId')
    async fetchEvent(request: FastifyRequest, reply: FastifyReply) {
        try {
            const { eventId } = request.params as { eventId: string };
            const event = await this.fetchEventUseCase.execute(eventId);
            return reply.send(event);
        } catch (error) {
            console.error('Error fetching event:', error);
            return reply.status(500).send({ error: 'Failed to fetch event' });
        }
    }

    @Route('POST', '/events/:eventId/results')
    async uploadResults(request: FastifyRequest, reply: FastifyReply) {
        try {
            const { eventId } = request.params as { eventId: string };
            const data = await request.file();

            if (!data) {
                return reply.status(400).send({ error: 'No results file uploaded' });
            }

            const { filename, mimetype } = data;

            const buffer = await data.toBuffer();

            const resultsFile = new File(
                [buffer],
                filename,
                { type: mimetype }
            );

            const result = await this.saveResultsUseCase.execute(eventId, resultsFile);
            return reply.send(result);
        } catch (error) {
            console.error('Error uploading results:', error);
            return reply.status(500).send({ error: 'Failed to upload results' });
        }
    }

    @Route('GET', '/events/:eventId/results')
    async fetchResults(request: FastifyRequest, reply: FastifyReply) {
        try {
            const { eventId } = request.params as { eventId: string };
            const results = await this.fetchEventResultsUseCase.execute(eventId);
            return reply.send(results);
        } catch (error) {
            console.error('Error fetching results:', error);
            return reply.status(500).send({ error: 'Failed to fetch results' });
        }
    }
}