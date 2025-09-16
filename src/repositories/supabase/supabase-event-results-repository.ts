import { ResultRow } from "@/models/result-row";
import { EventsResultsRepository } from "../events-results-repository";
import { SupabaseClient } from "@supabase/supabase-js";

export class SupabaseEventsResultsRepository implements EventsResultsRepository {
    constructor(private readonly supabaseClient: SupabaseClient) { }

    async saveRows(data: ResultRow[], eventId: string): Promise<void> {
        const batchSize = 50;
        for (let i = 0; i < data.length; i += batchSize) {
            const batch = data.slice(i, i + batchSize);
            await this.supabaseClient.from("events_results").insert(batch);
        }

        console.log(`Inserted ${data.length} results for event ${eventId}`);
    }

    async findByEventId(eventId: string): Promise<ResultRow[]> {
        const { data, error } = await this.supabaseClient
            .from("events_results")
            .select("*")
            .eq("event_id", eventId);

        if (error) {
            console.error("Error fetching results:", error);
            return [];
        }

        return data as ResultRow[];
    }
}
