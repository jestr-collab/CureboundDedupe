import Papa from "papaparse";

export type ParsedCsvTable = {
  /** Original header strings from the file. */
  headers: string[];
  /** One object per row; keys = headers (first row). */
  rows: Record<string, string>[];
  fileName: string;
};

export function parseCsvFile(file: File): Promise<ParsedCsvTable> {
  return new Promise((resolve, reject) => {
    Papa.parse<Record<string, string>>(file, {
      header: true,
      skipEmptyLines: "greedy",
      transformHeader: (h: string) => h.trim(),
      complete: (results) => {
        const fields = results.meta.fields?.filter(Boolean) ?? [];
        const rows = (results.data as Record<string, string>[]).filter(
          (row) =>
            Object.values(row).some(
              (v) => v !== undefined && v !== null && String(v).trim() !== "",
            ),
        );
        resolve({
          headers: fields,
          rows,
          fileName: file.name,
        });
      },
      error: (err) => reject(err),
    });
  });
}
