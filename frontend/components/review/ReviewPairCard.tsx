"use client";

import type { DedupePair, PairDecision } from "@/lib/types";
import { useReviewDecisions } from "@/components/providers/ReviewDecisionsProvider";
import { ConfidenceBadge } from "@/components/review/ConfidenceBadge";
import { RecordPanel } from "@/components/review/RecordPanel";
import { ReasonPills } from "@/components/review/ReasonPills";

const DECISION_STATUS: Record<PairDecision, string> = {
  duplicate: "Marked as duplicate",
  not_duplicate: "Marked as not duplicate",
  skip: "Marked as skipped",
};

type ReviewPairCardProps = {
  pair: DedupePair;
  index: number;
};

export function ReviewPairCard({ pair, index }: ReviewPairCardProps) {
  const { record_id_1, record_id_2 } = pair;
  const { getDecision, setDecision, clearPairDecision } = useReviewDecisions();
  const decision = getDecision(record_id_1, record_id_2) ?? null;
  const decided = decision !== null;

  const scorePct = Math.round(pair.final_score * 100);

  const accentBorder =
    decision === "duplicate"
      ? "border-l-primary"
      : decision === "not_duplicate"
        ? "border-l-[#506076]"
        : decision === "skip"
          ? "border-l-on-surface-variant/50"
          : "border-l-transparent";

  return (
    <article
      className={`overflow-hidden rounded-xl border-l-4 bg-surface-lowest shadow-cloud transition-[box-shadow] duration-200 ${accentBorder}`}
      aria-labelledby={`pair-heading-${index}`}
    >
      <div className="bg-surface-low px-5 py-4 sm:px-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <p id={`pair-heading-${index}`} className="sr-only">
              Pair {index + 1}: records {record_id_1} and {record_id_2}
            </p>
            <ConfidenceBadge label={pair.confidence_label} />
            <div className="flex items-baseline gap-2">
              <span className="text-[0.6875rem] font-semibold uppercase tracking-widest text-on-surface-variant">
                Match score
              </span>
              <span className="font-display text-2xl font-bold tabular-nums tracking-tight text-on-surface">
                {scorePct}
                <span className="text-lg font-semibold text-on-surface-variant">
                  %
                </span>
              </span>
            </div>
          </div>
          <div className="min-w-0 lg:max-w-xl">
            <ReasonPills reasons={pair.reasons} />
          </div>
        </div>

        {decision ? (
          <div
            className={
              decision === "duplicate"
                ? "mt-4 rounded-lg bg-primary-container px-4 py-3 text-sm font-semibold text-primary"
                : decision === "not_duplicate"
                  ? "mt-4 rounded-lg bg-secondary-container px-4 py-3 text-sm font-semibold text-on-secondary-container"
                  : "mt-4 rounded-lg bg-surface-container px-4 py-3 text-sm font-semibold text-on-surface"
            }
            role="status"
            aria-live="polite"
          >
            {DECISION_STATUS[decision]}
          </div>
        ) : null}
      </div>

      <div className="grid gap-4 p-4 sm:p-6 md:grid-cols-2 md:gap-5">
        <RecordPanel letter="A" record={pair.record_1} />
        <RecordPanel letter="B" record={pair.record_2} />
      </div>

      <div className="bg-surface-container/50 px-5 py-4 sm:px-6">
        {decided ? (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => clearPairDecision(record_id_1, record_id_2)}
              className="rounded-xl px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary-container/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary/40"
            >
              Change decision
            </button>
          </div>
        ) : (
          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:flex-wrap sm:justify-end sm:gap-3">
            <button
              type="button"
              onClick={() =>
                setDecision(record_id_1, record_id_2, "not_duplicate")
              }
              className="rounded-xl bg-secondary-container px-5 py-2.5 text-sm font-semibold text-on-secondary-container transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary/30"
            >
              Not duplicate
            </button>
            <button
              type="button"
              onClick={() => setDecision(record_id_1, record_id_2, "skip")}
              className="rounded-xl px-5 py-2.5 text-sm font-semibold text-on-surface-variant transition-colors hover:bg-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary/30"
            >
              Skip
            </button>
            <button
              type="button"
              onClick={() => setDecision(record_id_1, record_id_2, "duplicate")}
              className="rounded-xl bg-[linear-gradient(145deg,#0053db_0%,#0048c1_100%)] px-5 py-2.5 text-sm font-semibold text-on-primary shadow-lg shadow-primary/10 transition-opacity hover:opacity-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary/40"
            >
              Duplicate
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
