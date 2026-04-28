"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AppChrome } from "@/components/layout/AppChrome";
import { useDedupeResults } from "@/components/providers/DedupeResultsProvider";
import { ReviewPairCard } from "@/components/review/ReviewPairCard";
import { makePairKey } from "@/lib/pairKey";
import {
  CONFIDENCE_TAB_LABELS,
  CONFIDENCE_TAB_ORDER,
  type ConfidenceTab,
  countPairsByConfidenceTab,
  emptyStateMessage,
  pairsForConfidenceTab,
} from "@/lib/reviewAtScale";

const PAGE_SIZE = 50;

export default function ReviewPage() {
  const router = useRouter();
  const { pairs } = useDedupeResults();
  const [tab, setTab] = useState<ConfidenceTab>("HIGH");
  const [visibleLimit, setVisibleLimit] = useState(PAGE_SIZE);

  useEffect(() => {
    if (pairs === null) {
      router.replace("/upload");
    }
  }, [pairs, router]);

  useEffect(() => {
    setVisibleLimit(PAGE_SIZE);
  }, [tab, pairs]);

  const tabCounts = useMemo(
    () => (pairs ? countPairsByConfidenceTab(pairs) : null),
    [pairs],
  );

  const filteredSorted = useMemo(() => {
    if (!pairs) return [];
    return pairsForConfidenceTab(pairs, tab);
  }, [pairs, tab]);

  const visiblePairs = useMemo(
    () => filteredSorted.slice(0, visibleLimit),
    [filteredSorted, visibleLimit],
  );

  const hasMore = visibleLimit < filteredSorted.length;

  if (pairs === null) {
    return null;
  }

  return (
    <AppChrome>
      <div className="px-4 py-10 sm:px-6 md:px-10 md:py-14 lg:px-12">
        <div className="mx-auto max-w-5xl">
          <header className="mb-8 md:mb-10">
            <h1 className="font-display text-3xl font-bold tracking-display text-on-surface md:text-4xl">
              Review pairs
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-on-surface-variant">
              Confirm or dismiss each suggestion. Your choices stay in this
              browser session only.
            </p>
            <p className="mt-2 text-sm font-medium text-on-surface-variant">
              {pairs.length === 0
                ? "No pairs to review."
                : `${pairs.length} pair${pairs.length === 1 ? "" : "s"} from your upload`}
            </p>
          </header>

          {pairs.length > 0 && tabCounts ? (
            <>
              <div
                className="mb-8 border-b border-on-surface/10"
                role="tablist"
                aria-label="Filter by confidence"
              >
                <div className="-mb-px flex flex-wrap gap-1 sm:gap-2">
                  {CONFIDENCE_TAB_ORDER.map((id) => {
                    const selected = tab === id;
                    const count = tabCounts[id];
                    return (
                      <button
                        key={id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        id={`review-tab-${id}`}
                        onClick={() => setTab(id)}
                        className={[
                          "relative rounded-t-lg px-4 py-3 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary/40",
                          selected
                            ? "text-primary after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-primary"
                            : "text-on-surface/55 hover:text-on-surface/80",
                        ].join(" ")}
                      >
                        <span>{CONFIDENCE_TAB_LABELS[id]}</span>
                        <span
                          className={
                            selected
                              ? "ml-1.5 tabular-nums text-primary/80"
                              : "ml-1.5 tabular-nums text-on-surface-variant"
                          }
                        >
                          ({count})
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {filteredSorted.length === 0 ? (
                <p
                  className="rounded-xl border border-on-surface/10 bg-surface-lowest px-6 py-12 text-center text-sm font-medium text-on-surface-variant"
                  role="status"
                >
                  {emptyStateMessage(tab)}
                </p>
              ) : (
                <>
                  <p className="mb-6 text-sm text-on-surface-variant">
                    Showing{" "}
                    <span className="font-semibold text-on-surface">
                      {visiblePairs.length}
                    </span>
                    {filteredSorted.length > visiblePairs.length ? (
                      <>
                        {" "}
                        of{" "}
                        <span className="font-semibold text-on-surface">
                          {filteredSorted.length}
                        </span>
                      </>
                    ) : null}{" "}
                    in this filter · sorted by score (highest first)
                  </p>

                  <div className="flex flex-col gap-8 md:gap-10">
                    {visiblePairs.map((pair, index) => (
                      <ReviewPairCard
                        key={makePairKey(pair.record_id_1, pair.record_id_2)}
                        pair={pair}
                        index={index}
                      />
                    ))}
                  </div>

                  {hasMore ? (
                    <div className="mt-10 flex justify-center">
                      <button
                        type="button"
                        onClick={() =>
                          setVisibleLimit((n) => n + PAGE_SIZE)
                        }
                        className="rounded-xl border-2 border-on-surface/15 bg-surface-lowest px-8 py-3 text-sm font-semibold text-on-surface transition-colors hover:border-primary/30 hover:bg-primary-container/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary/40"
                      >
                        Load more ({Math.min(PAGE_SIZE, filteredSorted.length - visibleLimit)}{" "}
                        more)
                      </button>
                    </div>
                  ) : null}
                </>
              )}
            </>
          ) : null}
        </div>
      </div>
    </AppChrome>
  );
}
