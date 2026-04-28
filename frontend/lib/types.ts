export type NormalizedCrmRecord = {
  record_id: string;
  first_name: string | null;
  last_name: string | null;
  email: string | null;
  phone: string | null;
  address: string | null;
  city: string | null;
  state: string | null;
  zip: string | null;
  company: string | null;
};

export type DedupePair = {
  record_id_1: string;
  record_id_2: string;
  record_1: NormalizedCrmRecord;
  record_2: NormalizedCrmRecord;
  final_score: number;
  confidence_label: string;
  reasons: string[];
};

export type PairDecision = "duplicate" | "not_duplicate" | "skip";

export type DedupePairWithDecision = DedupePair & {
  decision: PairDecision | null;
};
