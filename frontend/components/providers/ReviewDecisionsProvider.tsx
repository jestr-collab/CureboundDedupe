"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { PairDecision } from "@/lib/types";
import { makePairKey } from "@/lib/pairKey";

export type ReviewDecisionsContextValue = {
  /** Immutable snapshot for consumers (e.g. Export). */
  decisions: Readonly<Record<string, PairDecision>>;
  getDecision: (recordId1: string, recordId2: string) => PairDecision | undefined;
  setDecision: (
    recordId1: string,
    recordId2: string,
    decision: PairDecision,
  ) => void;
  /** Remove the stored decision for one pair (same key as setDecision). */
  clearPairDecision: (recordId1: string, recordId2: string) => void;
  clearDecisions: () => void;
};

const ReviewDecisionsContext =
  createContext<ReviewDecisionsContextValue | null>(null);

export function ReviewDecisionsProvider({ children }: { children: ReactNode }) {
  const [decisions, setDecisions] = useState<Record<string, PairDecision>>({});

  const getDecision = useCallback(
    (recordId1: string, recordId2: string) =>
      decisions[makePairKey(recordId1, recordId2)],
    [decisions],
  );

  const setDecision = useCallback(
    (recordId1: string, recordId2: string, decision: PairDecision) => {
      const key = makePairKey(recordId1, recordId2);
      setDecisions((prev) => ({ ...prev, [key]: decision }));
    },
    [],
  );

  const clearPairDecision = useCallback(
    (recordId1: string, recordId2: string) => {
      const key = makePairKey(recordId1, recordId2);
      setDecisions((prev) => {
        if (!(key in prev)) return prev;
        const next = { ...prev };
        delete next[key];
        return next;
      });
    },
    [],
  );

  const clearDecisions = useCallback(() => {
    setDecisions({});
  }, []);

  const value = useMemo<ReviewDecisionsContextValue>(
    () => ({
      decisions,
      getDecision,
      setDecision,
      clearPairDecision,
      clearDecisions,
    }),
    [decisions, getDecision, setDecision, clearPairDecision, clearDecisions],
  );

  return (
    <ReviewDecisionsContext.Provider value={value}>
      {children}
    </ReviewDecisionsContext.Provider>
  );
}

export function useReviewDecisions(): ReviewDecisionsContextValue {
  const ctx = useContext(ReviewDecisionsContext);
  if (!ctx) {
    throw new Error(
      "useReviewDecisions must be used within ReviewDecisionsProvider",
    );
  }
  return ctx;
}
