import { EventRepository } from "@/repositories/event-repository";
import { UserRepository } from "@/repositories/user-repository";

export class FetchOrganizerEventsUseCase {
    constructor(
        private readonly eventRepository: EventRepository,
        private readonly userRepository: UserRepository
    ) { }

    async execute(organizerId: string) {
        const user = await this.userRepository.findById(organizerId);

        if (!user) {
            throw new Error("User not found");
        }

        const organizerEvents = await this.eventRepository.findByOrganizerId(user.organizer_stripe_account_id ?? "");

        return organizerEvents;
    }
}