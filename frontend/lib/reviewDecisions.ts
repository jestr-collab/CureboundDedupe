import { makePairKey } from "@/lib/pairKey";
import type {
  DedupePair,
  DedupePairWithDecision,
  PairDecision,
} from "@/lib/types";

/**
 * Join current duplicate pairs with decisions from the shared store (for Export, etc.).
 */
export function mergePairsWithDecisions(
  pairs: DedupePair[],
  decisions: Readonly<Record<string, PairDecision>>,
): DedupePairWithDecision[] {
  return pairs.map((pair) => ({
    ...pair,
    decision:
      decisions[makePairKey(pair.record_id_1, pair.record_id_2)] ?? null,
  }));
}
