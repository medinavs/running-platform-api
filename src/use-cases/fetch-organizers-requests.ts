import { OrganizerRequest } from "@/models/organizer-request";
import { OrganizerRepository } from "@/repositories/organizer-repository";

export class FetchOrganizersRequestsUseCase {
    constructor(private organizerRepository: OrganizerRepository) { }

    async execute(): Promise<{ data: OrganizerRequest[] | null; error: Error | null }> {
        return await this.organizerRepository.listRequests();
    }
}