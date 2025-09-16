import { clerkClient } from "@clerk/fastify";

export class SetUserRoleUseCase {
    constructor() { }

    async execute({ userId, role }: { userId: string, role: string }): Promise<void> {
        const userWithRole = await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { role }, publicMetadata: { role } });

        if (!userWithRole) {
            throw new Error(`Failed to set user role`);
        }

        return;
    }
}