import { User } from "@/models/user";
import { SupabaseClient } from '@supabase/supabase-js';
import { UserRepository } from "../user-repository";

export class SupabaseUserRepository implements UserRepository {
    constructor(private supabase: SupabaseClient) { }

    async create(user: User): Promise<{ data: User | null; error: Error | null }> {
        const { data, error } = await this.supabase
            .from('users')
            .upsert(user, {
                onConflict: 'clerk_id',
                ignoreDuplicates: false
            })
            .select()
            .single();

        if (error) {
            return { data: null, error: new Error(error.message) };
        }

        return { data: data as User, error: null };
    }

    async findById(id: string): Promise<User | null> {
        const { data, error } = await this.supabase
            .from('users')
            .select("*")
            .eq('clerk_id', id)
            .single();

        if (error) {
            return null;
        }

        return data as User;
    }
}