import { ResultsData } from "@/@types/results-data";
import * as XLSX from "xlsx";

export async function parseXLS(file: File) {
    const arrayBuffer = await file.arrayBuffer();
    const workbook = XLSX.read(arrayBuffer, { type: "array" });

    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];

    const jsonData = XLSX.utils.sheet_to_json(worksheet);
    return jsonData as ResultsData[];
}
