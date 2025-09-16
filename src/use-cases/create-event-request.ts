import { EventRequest } from "@/models/event-request";
import { EventRequestRepository } from "@/repositories/event-request-repository";
import { StorageRepository } from "@/repositories/storage-repository";
import { UserRepository } from "@/repositories/user-repository";

export class CreateEventRequestUseCase {
    constructor(
        private readonly eventRepository: EventRequestRepository,
        private readonly storageRepository: StorageRepository,
        private readonly userRepository: UserRepository,
    ) { }

    async execute(event: EventRequest): Promise<EventRequest | null> {
        if (!event) {
            throw new Error("Event data is required");
        }

        const organizerUser = await this.userRepository.findById(event.organizer_id);

        if (!organizerUser) {
            throw new Error("Organizer not found");
        }

        const organizerHasStripeAccount = !!organizerUser.organizer_stripe_account_id;

        if (!organizerHasStripeAccount) {
            throw new Error("Organizer must have a Stripe account to create event requests");
        }

        const categories = event.categories || [];

        if (categories.length === 0) {
            throw new Error("At least one category is required");
        }

        event.categories = categories.map(category => ({
            ...category,
            initial_slots: category.slots
        }));

        const maxParticipants = categories.reduce((total, category) => {
            return total + (category.slots || 0);
        }, 0);

        event.max_participants = String(maxParticipants);

        const eventBanner = event.banner as File | undefined;

        if (!eventBanner) {
            throw new Error("Event banner file is required");
        }

        const filePath = `events/${event.event_name}/banner.jpg`;

        const fileStoredURL = await this.storageRepository.upload("events-banners", filePath, eventBanner);

        if (!fileStoredURL) {
            throw new Error("Failed to upload event banner");
        }

        event.banner_url = fileStoredURL;

        const { data, error } = await this.eventRepository.create(event);

        if (error) {
            throw new Error(`Failed to create event request: ${error.message}`);
        }

        return data
    }
}