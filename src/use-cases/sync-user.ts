import { User } from '@/models/user.ts';
import { UserRepository } from '@/repositories/user-repository.ts';
import { clerkClient } from '@clerk/fastify';

export class SyncUserUseCase {
    constructor(
        private userRepository: UserRepository
    ) { }

    async execute({ userId }: { userId: string }): Promise<User | null> {
        const clerkUser = await clerkClient.users.getUser(userId);

        if (!clerkUser) {
            throw new Error(`Clerk user not found: ${userId}`);
        }

        const assignRoleToUser = await clerkClient.users.updateUserMetadata(clerkUser.id, {
            publicMetadata: {
                role: 'runner',
            },
            privateMetadata: {
                role: 'runner',
            },
        });

        if (!assignRoleToUser) {
            throw new Error(`Failed to assign role to user: ${userId}`);
        }

        const userToSync = {
            clerk_id: clerkUser.id,
            email: clerkUser.emailAddresses[0]?.emailAddress || null,
            name: clerkUser.fullName || null,
            role: clerkUser.privateMetadata?.role || 'runner',
            image_url: clerkUser.imageUrl || null,
            phone_number: clerkUser.phoneNumbers[0]?.phoneNumber || null,
            created_at: clerkUser.createdAt ? new Date(clerkUser.createdAt).toISOString() : null,
            updated_at: clerkUser.updatedAt ? new Date(clerkUser.updatedAt).toISOString() : null,
            organizer_stripe_account_id: null
        };

        const { data, error } = await this.userRepository.create(userToSync);

        if (error) {
            throw new Error(`Failed to sync user: ${error.message}`);
        }


        return data;
    }
}