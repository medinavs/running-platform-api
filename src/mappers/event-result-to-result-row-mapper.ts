import { ResultsData } from "@/@types/results-data";
import { ResultRow } from "@/models/result-row";

export class EventResultToResultRowMapper {
    static toDatabase(eventId: string, row: ResultsData): ResultRow {
        return {
            event_id: eventId,
            position: row.Pos,
            bib_number: row.Num,
            athlete_name: row.Atleta,
            gender: row.Sx,
            age: row.Idd,
            age_group: row.Faixa,
            team_position: row.FE,
            team: row.Equipe,
            finish_time: row.Tempo,
        };
    }

    static toResultData(eventResult: ResultRow): ResultsData {
        return {
            Pos: eventResult.position,
            Num: eventResult.bib_number,
            Atleta: eventResult.athlete_name,
            Sx: eventResult.gender,
            Idd: eventResult.age,
            Faixa: eventResult.age_group,
            FE: eventResult.team_position,
            Equipe: eventResult.team,
            Tempo: eventResult.finish_time
        };
    }

    static toBatchDatabase(eventId: string, rows: ResultsData[]): ResultRow[] {
        return rows.map(row => this.toDatabase(eventId, row));
    }

    static toBatchResultData(eventResults: ResultRow[]): ResultsData[] {
        return eventResults.map(result => this.toResultData(result));
    }
}