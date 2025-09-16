import { SupabaseUserRepository } from "@/repositories/supabase/supabase-user-repository";
import { SyncUserUseCase } from "../sync-user";
import { supabase } from "@/lib/supabase";

export function MakeSyncUser() {
    const userRepository = new SupabaseUserRepository(supabase)

    const useCase = new SyncUserUseCase(userRepository)

    return useCase
}