import { ResultsData } from "@/@types/results-data";
import { EventResultToResultRowMapper } from "@/mappers/event-result-to-result-row-mapper";
import { EventRepository } from "@/repositories/event-repository";
import { EventsResultsRepository } from "@/repositories/events-results-repository";
import { StorageRepository } from "@/repositories/storage-repository";
import { parseXLS } from "@/utils/xls-parser";

export class SaveResultsUseCase {
    constructor(
        private readonly eventRepository: EventRepository,
        private readonly storageRepository: StorageRepository,
        private readonly resultsRepository: EventsResultsRepository,
    ) { }

    async execute(eventId: string, resultsFile: File) {
        const filePath = `events/${eventId}/results.csv`;

        const fileStoredURL = await this.storageRepository.upload("events-results", filePath, resultsFile);

        if (!fileStoredURL) {
            throw new Error("Failed to store results file");
        }

        const jsonData: ResultsData[] = await parseXLS(resultsFile);

        if (!jsonData || jsonData.length === 0) {
            throw new Error("Failed to parse results file");
        }

        const jsonDataMapped = EventResultToResultRowMapper.toBatchDatabase(eventId, jsonData);

        if (!jsonDataMapped || jsonDataMapped.length === 0) {
            throw new Error("Failed to map results data");
        }

        await this.resultsRepository.saveRows(jsonDataMapped, eventId);
        await this.eventRepository.saveResult(eventId, fileStoredURL);

        return {
            fileUrl: fileStoredURL,
            resultsCount: jsonDataMapped.length,
            timestamp: new Date()
        }
    }
}