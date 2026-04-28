/**
 * Map arbitrary CSV columns to the pipeline's canonical CRM schema.
 */

export type CanonicalField =
  | "record_id"
  | "first_name"
  | "last_name"
  | "email"
  | "phone"
  | "address"
  | "city"
  | "state"
  | "zip"
  | "company";

export type ColumnMapping = Partial<Record<CanonicalField, string>>;

export const CANONICAL_FIELDS: {
  key: CanonicalField;
  label: string;
  hint?: string;
}[] = [
  { key: "record_id", label: "Record ID", hint: "Unique row key" },
  { key: "first_name", label: "First name" },
  { key: "last_name", label: "Last name" },
  { key: "email", label: "Email" },
  { key: "phone", label: "Phone" },
  { key: "address", label: "Address" },
  { key: "city", label: "City" },
  { key: "state", label: "State" },
  { key: "zip", label: "ZIP / Postal" },
  { key: "company", label: "Company" },
];

const HEADER_ORDER: CanonicalField[] = [
  "record_id",
  "first_name",
  "last_name",
  "email",
  "phone",
  "address",
  "city",
  "state",
  "zip",
  "company",
];

function normHeader(h: string): string {
  return h.toLowerCase().replace(/\s+/g, " ").trim();
}

/** Pre-map columns when names resemble the canonical schema. */
export function guessColumnMapping(headers: string[]): ColumnMapping {
  const mapping: ColumnMapping = {};
  const used = new Set<string>();
  const tryField = (field: CanonicalField, patterns: RegExp[]) => {
    for (const h of headers) {
      if (used.has(h)) continue;
      const n = normHeader(h);
      if (patterns.some((re) => re.test(n))) {
        mapping[field] = h;
        used.add(h);
        return;
      }
    }
  };

  tryField("record_id", [
    /^record[_\s-]?id$/,
    /^crm[_\s-]?id$/,
    /^contact[_\s-]?id$/,
    /^lead[_\s-]?id$/,
    /^id$/,
  ]);
  tryField("first_name", [
    /^first[_\s-]?name$/,
    /^fname$/,
    /^given[_\s-]?name$/,
    /^first$/,
  ]);
  tryField("last_name", [
    /^last[_\s-]?name$/,
    /^lname$/,
    /^surname$/,
    /^family[_\s-]?name$/,
    /^last$/,
  ]);
  tryField("email", [/^e-?mail$/, /^email[_\s-]?address$/]);
  tryField("phone", [/^phone$/, /^mobile$/, /^tel$/, /^telephone$/]);
  tryField("address", [/^address$/, /^street$/, /^addr$/]);
  tryField("city", [/^city$/]);
  tryField("state", [/^state$/, /^province$/, /^region$/]);
  tryField("zip", [/^zip$/, /^postal$/, /^postcode$/]);
  tryField("company", [/^company$/, /^account$/, /^organization$/]);

  return mapping;
}

export type ValidationResult = {
  ok: boolean;
  error?: string;
  warning?: string;
};

/**
 * Minimum: Record ID (mapped or auto-generated), or at least Email or Phone
 * so rows can be identified for matching.
 */
export function validateMapping(
  mapping: ColumnMapping,
  autoRecordId: boolean,
): ValidationResult {
  const hasId = autoRecordId || !!mapping.record_id;
  const hasContact = !!mapping.email || !!mapping.phone;
  if (!hasId && !hasContact) {
    return {
      ok: false,
      error:
        "Map Record ID (or enable auto-generated IDs), or map Email or Phone.",
    };
  }
  if (hasId && !mapping.email && !mapping.phone) {
    return {
      ok: true,
      warning:
        "Adding Email or Phone improves duplicate detection across your data.",
    };
  }
  return { ok: true };
}

function cell(
  row: Record<string, string>,
  sourceColumn: string | undefined,
): string {
  if (!sourceColumn) return "";
  const v = row[sourceColumn];
  if (v === undefined || v === null) return "";
  return String(v).trim();
}

/** Build canonical row objects from parsed rows + mapping. */
export function buildCanonicalRows(
  rows: Record<string, string>[],
  mapping: ColumnMapping,
  autoRecordId: boolean,
): Record<CanonicalField, string>[] {
  return rows.map((row, i) => {
    const get = (f: CanonicalField) => cell(row, mapping[f]);
    let record_id = get("record_id");
    if (autoRecordId || !record_id) {
      record_id = `row_${i + 1}`;
    }
    return {
      record_id,
      first_name: get("first_name"),
      last_name: get("last_name"),
      email: get("email"),
      phone: get("phone"),
      address: get("address"),
      city: get("city"),
      state: get("state"),
      zip: get("zip"),
      company: get("company"),
    };
  });
}

/** Serialize canonical rows to CSV text (UTF-8) for the dedupe API. */
export function canonicalRowsToCsv(
  rows: Record<CanonicalField, string>[],
): string {
  const header = HEADER_ORDER.join(",");
  const lines = [header];
  for (const row of rows) {
    const cells = HEADER_ORDER.map((k) => {
      const v = row[k] ?? "";
      if (/[",\r\n]/.test(v)) {
        return `"${v.replace(/"/g, '""')}"`;
      }
      return v;
    });
    lines.push(cells.join(","));
  }
  return lines.join("\r\n");
}
