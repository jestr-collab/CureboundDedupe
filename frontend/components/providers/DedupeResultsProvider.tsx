"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { DedupePair } from "@/lib/types";

type DedupeResultsContextValue = {
  pairs: DedupePair[] | null;
  setPairs: (pairs: DedupePair[] | null) => void;
  clearPairs: () => void;
};

const DedupeResultsContext = createContext<DedupeResultsContextValue | null>(
  null,
);

export function DedupeResultsProvider({ children }: { children: ReactNode }) {
  const [pairs, setPairsState] = useState<DedupePair[] | null>(null);

  const setPairs = useCallback((next: DedupePair[] | null) => {
    setPairsState(next);
  }, []);

  const clearPairs = useCallback(() => {
    setPairsState(null);
  }, []);

  const value = useMemo(
    () => ({ pairs, setPairs, clearPairs }),
    [pairs, setPairs, clearPairs],
  );

  return (
    <DedupeResultsContext.Provider value={value}>
      {children}
    </DedupeResultsContext.Provider>
  );
}

export function useDedupeResults(): DedupeResultsContextValue {
  const ctx = useContext(DedupeResultsContext);
  if (!ctx) {
    throw new Error(
      "useDedupeResults must be used within DedupeResultsProvider",
    );
  }
  return ctx;
}
