import { OrganizerRequest } from "@/models/organizer-request";
import { OrganizerRepository } from "@/repositories/organizer-repository";

export class CreateOrganizerRequestUseCase {
    constructor(private organizerRepository: OrganizerRepository) { }

    async execute(organizer: OrganizerRequest): Promise<OrganizerRequest | null> {
        const { data, error } = await this.organizerRepository.createRequest(organizer);
        if (error) {

            throw new Error(`Failed to create organizer request: ${error.message}`);
        }

        return data
    }
}