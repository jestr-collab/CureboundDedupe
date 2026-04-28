import type { DedupePair } from "@/lib/types";

export type ConfidenceTab = "HIGH" | "MEDIUM" | "LOW" | "ALL";

export const CONFIDENCE_TAB_ORDER: ConfidenceTab[] = [
  "HIGH",
  "MEDIUM",
  "LOW",
  "ALL",
];

export const CONFIDENCE_TAB_LABELS: Record<ConfidenceTab, string> = {
  HIGH: "High",
  MEDIUM: "Medium",
  LOW: "Low",
  ALL: "All",
};

/** Match backend labels (case-insensitive). */
export function normalizeConfidenceLabel(label: string): string {
  return String(label).trim().toUpperCase();
}

export function countPairsByConfidenceTab(pairs: DedupePair[]): Record<
  ConfidenceTab,
  number
> {
  const counts: Record<ConfidenceTab, number> = {
    HIGH: 0,
    MEDIUM: 0,
    LOW: 0,
    ALL: pairs.length,
  };
  for (const p of pairs) {
    const c = normalizeConfidenceLabel(p.confidence_label);
    if (c === "HIGH") counts.HIGH += 1;
    else if (c === "MEDIUM") counts.MEDIUM += 1;
    else if (c === "LOW") counts.LOW += 1;
  }
  return counts;
}

/** Filter by tab, then sort by final_score descending. */
export function pairsForConfidenceTab(
  pairs: DedupePair[],
  tab: ConfidenceTab,
): DedupePair[] {
  const filtered =
    tab === "ALL"
      ? [...pairs]
      : pairs.filter(
          (p) => normalizeConfidenceLabel(p.confidence_label) === tab,
        );
  filtered.sort((a, b) => b.final_score - a.final_score);
  return filtered;
}

export function emptyStateMessage(tab: ConfidenceTab): string {
  if (tab === "ALL") return "No pairs to review.";
  return `No ${tab} confidence duplicates found.`;
}
