import { OrganizerRequest } from "@/models/organizer-request";

export interface OrganizerRepository {
    createRequest(organizer: OrganizerRequest): Promise<{ data: OrganizerRequest | null; error: Error | null }>;
    listRequests(): Promise<{ data: OrganizerRequest[] | null; error: Error | null }>;
    findById(id: string): Promise<OrganizerRequest | null>;
    save(organizer: OrganizerRequest): Promise<OrganizerRequest | null>;
}