import { clerkClient, getAuth } from '@clerk/fastify'
import { FastifyReply, FastifyRequest } from 'fastify'

export function verifyUserRole(rolesToVerify: Array<'admin' | 'runner' | 'organizer'>) {
    return async (request: FastifyRequest, reply: FastifyReply) => {
        const { userId } = getAuth(request)

        if (!userId) {
            return reply.code(401).send({ error: 'User not authenticated' })
        }

        const user = await clerkClient.users.getUser(userId)
        const userRole = user.publicMetadata.role as string

        if (!rolesToVerify.includes(userRole as 'admin' | 'runner' | 'organizer')) {
            return reply.code(403).send({ error: 'User does not have the required role' })
        }
    }
}