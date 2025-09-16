import { Route } from "@/core/decorators/route";
import { SetUserRoleUseCase } from "@/use-cases/set-user-role";
import { SyncUserUseCase } from "@/use-cases/sync-user";
import { FastifyReply, FastifyRequest } from "fastify";
import z from "zod";

export class UsersController {
    constructor(
        private readonly syncUserUseCase: SyncUserUseCase,
        private readonly setUserRoleUseCase: SetUserRoleUseCase
    ) { }

    @Route('POST', '/users/:userId', {
        schema: z.object({
            params: z.object({
                userId: z.string()
            })
        })
    })
    async syncUserOnDB(request: FastifyRequest<{ Params: { userId: string } }>, reply: FastifyReply) {
        try {
            const userId = request.params.userId;

            await this.syncUserUseCase.execute({ userId });
            return reply.status(204).send();
        } catch (error) {
            console.error('Error syncing user on DB:', error);
            return reply.status(500).send({ error: 'Failed to sync user on DB' });
        }
    }

    @Route('PUT', '/users/:userId', {
        schema: z.object({
            params: z.object({
                userId: z.string()
            }),
            body: z.object({
                role: z.string().min(2).max(100)
            })
        })
    })
    async setUserRole(request: FastifyRequest<{ Params: { userId: string }, Body: { role: string } }>, reply: FastifyReply) {
        try {
            const { userId } = request.params;
            const { role } = request.body;

            await this.setUserRoleUseCase.execute({ userId, role });
            return reply.status(204).send();
        } catch (error) {
            console.error('Error setting user role:', error);
            return reply.status(500).send({ error: 'Failed to set user role' });
        }
    }
}