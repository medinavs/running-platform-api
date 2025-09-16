import { SupabaseClient } from '@supabase/supabase-js';
import { StorageRepository } from '../storage-repository';

export class SupabaseStorageRepository implements StorageRepository {
    constructor(private readonly supabaseClient: SupabaseClient) { }

    async upload(bucketName: string, filePath: string, file: File): Promise<string> {
        const { error } = await this.supabaseClient
            .storage
            .from(bucketName)
            .upload(filePath, file, {
                upsert: true,
            });

        if (error) {
            throw new Error(`Failed to upload file: ${error.message}`);
        }

        const { data: publicUrlData } = this.supabaseClient
            .storage
            .from(bucketName)
            .getPublicUrl(filePath);

        return publicUrlData.publicUrl;
    }
}