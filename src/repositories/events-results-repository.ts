import { ResultRow } from "@/models/result-row";

export interface EventsResultsRepository {
    saveRows(data: ResultRow[], eventId: string): Promise<void>;
    findByEventId(eventId: string): Promise<ResultRow[]>;
}