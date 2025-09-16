import { SupabaseClient } from '@supabase/supabase-js';
import { OrganizerRepository } from '../organizer-repository';
import { OrganizerRequest } from '@/models/organizer-request';

export class SupabaseOrganizerRepository implements OrganizerRepository {
    constructor(private supabase: SupabaseClient) { }

    async createRequest(organizer: OrganizerRequest): Promise<{ data: OrganizerRequest | null; error: Error | null }> {
        const { data, error } = await this.supabase.from('account_requests').insert([
            {
                full_name: organizer.full_name,
                email: organizer.email,
                phone: organizer.phone,
                company: organizer.company,
                events_per_year: organizer.events_per_year,
                event_name: organizer.event_name,
                sport_type: organizer.sport_type,
                has_regulation: organizer.has_regulation,
                region: organizer.region,
                referral_name: organizer.referral_name ?? null,
                status: 'PENDING', // status enum: PENDING | APPROVED | REFUSED
                type: 'ORGANIZER', // type enum: ORGANIZER | EVENT
            },
        ]);

        if (error) {
            return { data: null, error: new Error(error.message) };
        }

        return { data: data, error: null };
    }

    async listRequests(): Promise<{ data: OrganizerRequest[] | null; error: Error | null }> {
        const { data, error } = await this.supabase.from('account_requests').select();

        if (error) {
            return { data: null, error: new Error(error.message) };
        }

        return { data, error: null };
    }

    async findById(id: string): Promise<OrganizerRequest | null> {
        const { data, error } = await this.supabase.from('account_requests').select().eq('id', id).single();

        if (error) {
            return null;
        }

        return data;
    }

    async save(organizer: OrganizerRequest): Promise<OrganizerRequest | null> {
        const { data, error } = await this.supabase.from('account_requests').update(organizer).eq('id', organizer.id).select().single();

        if (error) {
            console.log("Error updating organizer:", error.message);
            return null;
        }

        return data;
    }
}