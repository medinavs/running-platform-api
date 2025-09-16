import { EventFilters } from "@/@types/events-filter";
import { EventRepository } from "../event-repository";
import { Event, PublicEvent } from "@/models/event";
import { SupabaseClient } from "@supabase/supabase-js";
import { db } from "@/infra/database";
import { OrganizerEvents } from "@/@types/organizer-events";

export class SupabaseEventRepository implements EventRepository {
    constructor(
        private supabase: SupabaseClient,
    ) { }

    async create(event: Event): Promise<{ data: Event | null; error: Error | null }> {
        const { data, error } = await this.supabase
            .from("events")
            .insert(event)
            .select()
            .single();

        if (error) {
            throw new Error(error.message);
        }

        return { data, error };
    }

    async listEvents(filters?: EventFilters): Promise<{ data: PublicEvent[] | null; error: Error | null }> {

        let query = this.supabase
            .from("events")
            .select(`
                id,
                name, 
                description, 
                "event_date", 
                "location_city", 
                "location_state", 
                "location_address", 
                "location_zip", 
                "coordinates", 
                "registration_start_date", 
                "registration_end_date", 
                "categories", 
                "max_participants", 
                "current_participants", 
                "is_public", 
                "banner_url", 
                "logo_url", 
                "contact_email", 
                "contact_phone", 
                "is_active", 
                "is_featured", 
                "created_at", 
                "updated_at",
                "results_url",
                organizer_name
            `);

        if (filters?.searchText) {
            query = query.ilike("name", `%${filters.searchText}%`);
        }

        if (filters?.locationState) {
            query = query.eq('location_state', filters.locationState);
        }

        // if (filters?.maxPrice) {
        //     const queryMaxPrice = `
        //         SELECT 
        //         id,
        //         name, 
        //         description, 
        //         "event_date", 
        //         "location_city", 
        //         "location_state", 
        //         "location_address", 
        //         "location_zip", 
        //         "coordinates", 
        //         "registration_start_date", 
        //         "registration_end_date", 
        //         "categories", 
        //         "max_participants", 
        //         "current_participants", 
        //         "is_public", 
        //         "banner_url", 
        //         "logo_url", 
        //         "contact_email", 
        //         "contact_phone", 
        //         "is_active", 
        //         "is_featured", 
        //         "created_at", 
        //         "updated_at",
        //         "results_url"
        //         FROM events
        //         WHERE (categories->0->'prices'->0->>'price')::float <= ${filters.maxPrice}
        //     `

        //     const rows = await db.execute(queryMaxPrice)

        //     return {
        //         data: rows as unknown as PublicEvent[],
        //         error: null
        //     }
        // }

        const { data, error } = await query;

        return { data, error };
    }

    async findById(id: string): Promise<Event | null> {
        const { data, error } = await this.supabase
            .from("events")
            .select("*")
            .eq("id", id)
            .single();

        return data;
    }

    async findPublicEventById(id: string): Promise<PublicEvent | null> {
        const { data, error } = await this.supabase
            .from("events")
            .select(`
                id,
                name,
                description,
                event_date,
                location_city,
                location_state,
                location_address,
                location_zip,
                coordinates,
                registration_start_date,
                registration_end_date,
                categories,
                max_participants,
                current_participants,
                is_public,
                banner_url,
                logo_url,
                contact_email,
                contact_phone,
                is_active,
                is_featured,
                created_at,
                updated_at,
                results_url,
                organizer_name
            `)
            .eq("id", id)
            .single();

        return data;
    }

    async save(event: Event): Promise<void> {
        const { error } = await this.supabase
            .from("events")
            .update(event)
            .eq("id", event.id);

        if (error) {
            throw new Error(error.message);
        }
    }

    async saveResult(eventId: string, resultURL: string): Promise<void> {
        const { error } = await this.supabase
            .from("events")
            .update({ results_url: resultURL })
            .eq("id", eventId);

        if (error) {
            throw new Error(error.message);
        }
    }

    // depois tipar retorno
    async findByOrganizerId(organizerId: string): Promise<OrganizerEvents[] | null> {
        const { data, error } = await this.supabase
            .from("events")
            .select(`
                name,
                event_date,
                location_city,
                location_state,
                current_participants,
                categories,
                banner_url,
                max_participants,
                registration_end_date
                `)
            .eq("organizer_stripe_account_id", organizerId);

        if (error) {
            throw new Error(error.message);
        }

        return data;
    }
}