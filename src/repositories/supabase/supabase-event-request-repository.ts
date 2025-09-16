import { SupabaseClient } from '@supabase/supabase-js';
import { EventRequestRepository } from "../event-request-repository";
import { EventRequest } from '@/models/event-request';

export class SupabaseEventRequestRepository implements EventRequestRepository {
    constructor(private supabase: SupabaseClient) { }

    async create(event: EventRequest): Promise<{ data: EventRequest | null; error: Error | null }> {
        const { data, error } = await this.supabase.from('events_requests').insert([
            {
                event_name: event.event_name,
                event_date: event.event_date,
                location_city: event.location_city,
                location_state: event.location_state,
                registration_start_date: event.registration_start_date,
                registration_end_date: event.registration_end_date,
                categories: event.categories,
                organizer_id: event.organizer_id,
                banner_url: event.banner_url,
                description: event.description || "",
                contact_email: event.contact_email,
                contact_phone: event.contact_phone,
                max_participants: event.max_participants,
                location_address: event.location_address,
                location_zip: event.location_zip,
                status: 'PENDING', // enum: PENDING | APPROVED | REFUSED
                type: 'EVENT', // enum: ORGANIZER | EVENT
            },
        ]);

        if (error) {
            return { data: null, error: new Error(error.message) };
        }

        return { data, error: null };
    }

    async listRequests(): Promise<{ data: EventRequest[] | null; error: Error | null }> {
        const { data, error } = await this.supabase.from('events_requests').select("*");

        if (error) {
            return { data: null, error: new Error(error.message) };
        }

        return { data, error: null };
    }

    async findById(id: string): Promise<EventRequest | null> {
        const { data, error } = await this.supabase.from('events_requests').select().eq('id', id).single();

        if (error) {
            return null;
        }

        return data;
    }

    async save(event: EventRequest): Promise<EventRequest | null> {
        const { data, error } = await this.supabase
            .from('events_requests')
            .update(event)
            .eq('id', event.id)
            .select()
            .single();

        if (error) {
            throw new Error(error.message);
        }

        return data;
    }
}