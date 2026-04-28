import { API_BASE } from "@/lib/config";
import type { DedupePair, NormalizedCrmRecord } from "@/lib/types";

export class UploadCsvError extends Error {
  readonly status: number;
  readonly detail: string;

  constructor(message: string, status: number, detail: string) {
    super(message);
    this.name = "UploadCsvError";
    this.status = status;
    this.detail = detail;
  }
}

async function readErrorDetail(res: Response): Promise<string> {
  try {
    const data: unknown = await res.json();
    if (
      data &&
      typeof data === "object" &&
      "detail" in data &&
      data.detail !== undefined
    ) {
      const d = (data as { detail: unknown }).detail;
      if (typeof d === "string") return d;
      if (Array.isArray(d)) {
        return d
          .map((item) =>
            typeof item === "object" &&
            item &&
            "msg" in item &&
            typeof (item as { msg: unknown }).msg === "string"
              ? (item as { msg: string }).msg
              : String(item),
          )
          .join("; ");
      }
    }
  } catch {
    /* ignore */
  }
  return res.statusText || "Request failed";
}

type ScoredPairApiRow = {
  record_id_1: string;
  record_id_2: string;
  record_1?: unknown;
  record_2?: unknown;
  final_score: number;
  confidence_label: string;
  reasons: string[];
};

/** Core pipeline row: ids, score, label, reasons (record_1/record_2 optional — legacy API). */
function isScoredPairApiRow(row: unknown): row is ScoredPairApiRow {
  if (!row || typeof row !== "object") return false;
  const r = row as Record<string, unknown>;
  if (typeof r.record_id_1 !== "string" || typeof r.record_id_2 !== "string") {
    return false;
  }
  if (typeof r.final_score !== "number" || typeof r.confidence_label !== "string") {
    return false;
  }
  if (!Array.isArray(r.reasons)) return false;
  if (!r.reasons.every((x) => typeof x === "string")) return false;
  return true;
}

function coerceStr(v: unknown): string | null {
  if (v === null || v === undefined) return null;
  return String(v);
}

function coerceNormalizedRecord(
  v: unknown,
  fallbackRecordId: string,
): NormalizedCrmRecord {
  if (v && typeof v === "object") {
    const o = v as Record<string, unknown>;
    const idRaw = o.record_id;
    const record_id =
      typeof idRaw === "string"
        ? idRaw
        : idRaw !== null && idRaw !== undefined
          ? String(idRaw)
          : fallbackRecordId;
    return {
      record_id,
      first_name: coerceStr(o.first_name),
      last_name: coerceStr(o.last_name),
      email: coerceStr(o.email),
      phone: coerceStr(o.phone),
      address: coerceStr(o.address),
      city: coerceStr(o.city),
      state: coerceStr(o.state),
      zip: coerceStr(o.zip),
      company: coerceStr(o.company),
    };
  }
  return {
    record_id: fallbackRecordId,
    first_name: null,
    last_name: null,
    email: null,
    phone: null,
    address: null,
    city: null,
    state: null,
    zip: null,
    company: null,
  };
}

function normalizeDedupePairsFromApi(data: unknown): DedupePair[] {
  if (!Array.isArray(data)) {
    throw new UploadCsvError(
      "Unexpected response from server",
      200,
      "Invalid JSON shape",
    );
  }
  const out: DedupePair[] = [];
  for (let i = 0; i < data.length; i++) {
    const row = data[i];
    if (!isScoredPairApiRow(row)) {
      throw new UploadCsvError(
        "Unexpected response from server",
        200,
        "Invalid JSON shape",
      );
    }
    out.push({
      record_id_1: row.record_id_1,
      record_id_2: row.record_id_2,
      record_1: coerceNormalizedRecord(row.record_1, row.record_id_1),
      record_2: coerceNormalizedRecord(row.record_2, row.record_id_2),
      final_score: row.final_score,
      confidence_label: row.confidence_label,
      reasons: row.reasons,
    });
  }
  return out;
}

export async function uploadCsv(file: File): Promise<DedupePair[]> {
  const form = new FormData();
  form.append("file", file, file.name);

  let res: Response;
  try {
    res = await fetch(`${API_BASE}/upload`, {
      method: "POST",
      body: form,
    });
  } catch {
    throw new UploadCsvError(
      "Network error",
      0,
      `Could not reach the server. Is it running at ${API_BASE}?`,
    );
  }

  if (!res.ok) {
    const detail = await readErrorDetail(res);
    throw new UploadCsvError(detail, res.status, detail);
  }

  const data: unknown = await res.json();
  return normalizeDedupePairsFromApi(data);
}
