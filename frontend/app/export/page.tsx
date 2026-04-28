"use client";

import { useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { AppChrome } from "@/components/layout/AppChrome";
import { useDedupeResults } from "@/components/providers/DedupeResultsProvider";
import { useReviewDecisions } from "@/components/providers/ReviewDecisionsProvider";
import {
  buildApprovedDuplicatesCsv,
  buildReviewedDecisionsCsv,
  downloadCsvFile,
} from "@/lib/csvDownload";
import { mergePairsWithDecisions } from "@/lib/reviewDecisions";

export default function ExportPage() {
  const router = useRouter();
  const { pairs } = useDedupeResults();
  const { decisions } = useReviewDecisions();

  useEffect(() => {
    if (pairs === null) {
      router.replace("/upload");
    }
  }, [pairs, router]);

  const merged = useMemo(() => {
    if (!pairs) return [];
    return mergePairsWithDecisions(pairs, decisions);
  }, [pairs, decisions]);

  const stats = useMemo(() => {
    let duplicate = 0;
    let notDuplicate = 0;
    let skipped = 0;
    let undecided = 0;
    for (const row of merged) {
      if (row.decision === "duplicate") duplicate++;
      else if (row.decision === "not_duplicate") notDuplicate++;
      else if (row.decision === "skip") skipped++;
      else undecided++;
    }
    return {
      total: merged.length,
      duplicate,
      notDuplicate,
      skipped,
      undecided,
    };
  }, [merged]);

  const downloadReviewed = () => {
    const csv = buildReviewedDecisionsCsv(merged);
    downloadCsvFile("reviewed-decisions.csv", csv);
  };

  const downloadApproved = () => {
    const csv = buildApprovedDuplicatesCsv(merged);
    downloadCsvFile("approved-duplicates.csv", csv);
  };

  if (pairs === null) {
    return null;
  }

  const hasPairs = stats.total > 0;

  return (
    <AppChrome>
      <div className="px-4 py-10 sm:px-6 md:px-10 md:py-14 lg:px-12">
        <div className="mx-auto max-w-5xl">
          <header className="mb-10 md:mb-12">
            <h1 className="font-display text-3xl font-bold tracking-display text-on-surface md:text-4xl">
              Export
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-on-surface-variant">
              Download your review outcomes as CSV. Files are generated in the
              browser; nothing is sent to a server.
            </p>
          </header>

          <section
            className="mb-10 rounded-xl bg-surface-lowest px-5 py-6 shadow-cloud sm:px-8 sm:py-8"
            aria-label="Review summary"
          >
            <h2 className="text-[0.6875rem] font-semibold uppercase tracking-widest text-on-surface-variant">
              Summary
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              <SummaryRow label="Total pairs" value={stats.total} emphasize />
              <SummaryRow label="Marked duplicate" value={stats.duplicate} />
              <SummaryRow
                label="Marked not duplicate"
                value={stats.notDuplicate}
              />
              <SummaryRow label="Skipped" value={stats.skipped} />
              <SummaryRow label="Undecided" value={stats.undecided} />
            </ul>
          </section>

          <section className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-stretch">
            <button
              type="button"
              onClick={downloadReviewed}
              disabled={!hasPairs}
              className="rounded-xl bg-[linear-gradient(145deg,#0053db_0%,#0048c1_100%)] px-6 py-3 text-sm font-semibold text-on-primary shadow-lg shadow-primary/10 transition-opacity hover:opacity-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary/40 disabled:cursor-not-allowed disabled:opacity-45 sm:min-w-[240px]"
            >
              Download reviewed decisions CSV
            </button>
            <button
              type="button"
              onClick={downloadApproved}
              disabled={!hasPairs}
              className="rounded-xl bg-secondary-container px-6 py-3 text-sm font-semibold text-on-secondary-container transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary/30 disabled:cursor-not-allowed disabled:opacity-45 sm:min-w-[240px]"
            >
              Download approved duplicates CSV
            </button>
          </section>

          {!hasPairs ? (
            <p className="mt-6 text-sm text-on-surface-variant">
              No pairs loaded. Upload a file and complete review to export.
            </p>
          ) : null}
        </div>
      </div>
    </AppChrome>
  );
}

function SummaryRow({
  label,
  value,
  emphasize,
}: {
  label: string;
  value: number;
  emphasize?: boolean;
}) {
  return (
    <li className="flex items-center justify-between gap-4 rounded-xl bg-surface-low px-4 py-3.5">
      <span className="text-sm text-on-surface-variant">{label}</span>
      <span
        className={`font-display tabular-nums tracking-tight text-on-surface ${
          emphasize ? "text-2xl font-bold" : "text-xl font-semibold"
        }`}
      >
        {value}
      </span>
    </li>
  );
}
