import type { DedupePair } from "@/lib/types";

type Confidence = DedupePair["confidence_label"];

const styles: Record<string, string> = {
  HIGH: "bg-primary-container text-primary",
  MEDIUM: "bg-secondary-container text-on-secondary-container",
  LOW: "bg-surface-container text-on-surface-variant",
};

export function ConfidenceBadge({ label }: { label: Confidence }) {
  const key = String(label).toUpperCase();
  const className = styles[key] ?? styles.LOW;
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-[0.6875rem] font-semibold uppercase tracking-wider ${className}`}
    >
      {key} confidence
    </span>
  );
}
