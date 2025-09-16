import { supabase } from "@/lib/supabase";
import { SupabaseOrganizerRepository } from "@/repositories/supabase/supabase-organizer-repository";
import { FetchOrganizersRequestsUseCase } from "../fetch-organizers-requests";

export function MakeFetchOrganizersRequests() {
    const organizerRepository = new SupabaseOrganizerRepository(supabase)

    const useCase = new FetchOrganizersRequestsUseCase(organizerRepository)

    return useCase;
}