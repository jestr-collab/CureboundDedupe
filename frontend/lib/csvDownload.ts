import type { DedupePairWithDecision } from "@/lib/types";

function csvCell(value: unknown): string {
  if (value === null || value === undefined) return "";
  const s = String(value);
  if (/[",\n\r]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

function toCsv(headers: string[], rows: string[][]): string {
  const lines = [
    headers.map(csvCell).join(","),
    ...rows.map((row) => row.map(csvCell).join(",")),
  ];
  return lines.join("\r\n");
}

function decisionForCsv(d: DedupePairWithDecision["decision"]): string {
  if (d === null) return "";
  return d;
}

/** All pairs with scores, reasons, and review decision (blank if undecided). */
export function buildReviewedDecisionsCsv(
  rows: DedupePairWithDecision[],
): string {
  const headers = [
    "record_id_1",
    "record_id_2",
    "final_score",
    "confidence_label",
    "reasons",
    "decision",
  ];
  const data = rows.map((r) => [
    r.record_id_1,
    r.record_id_2,
    String(r.final_score),
    r.confidence_label,
    r.reasons.join("; "),
    decisionForCsv(r.decision),
  ]);
  return toCsv(headers, data);
}

/** Pairs explicitly marked duplicate (for downstream merge workflows). */
export function buildApprovedDuplicatesCsv(
  rows: DedupePairWithDecision[],
): string {
  const approved = rows.filter((r) => r.decision === "duplicate");
  const headers = [
    "record_id_1",
    "record_id_2",
    "final_score",
    "confidence_label",
    "reasons",
  ];
  const data = approved.map((r) => [
    r.record_id_1,
    r.record_id_2,
    String(r.final_score),
    r.confidence_label,
    r.reasons.join("; "),
  ]);
  return toCsv(headers, data);
}

export function downloadCsvFile(filename: string, csvBody: string): void {
  const bom = "\uFEFF";
  const blob = new Blob([bom + csvBody], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.rel = "noopener";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
