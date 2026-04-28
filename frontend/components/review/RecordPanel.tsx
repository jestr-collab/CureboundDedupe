import type { NormalizedCrmRecord } from "@/lib/types";

type RecordPanelProps = {
  letter: "A" | "B";
  record: NormalizedCrmRecord;
};

const FIELD_ROWS: {
  key: keyof Omit<NormalizedCrmRecord, "record_id">;
  label: string;
}[] = [
  { key: "first_name", label: "First name" },
  { key: "last_name", label: "Last name" },
  { key: "email", label: "Email" },
  { key: "phone", label: "Phone" },
  { key: "address", label: "Address" },
  { key: "city", label: "City" },
  { key: "state", label: "State" },
  { key: "zip", label: "ZIP" },
  { key: "company", label: "Company" },
];

function displayValue(v: string | null): string {
  return v && v.trim() !== "" ? v : "—";
}

export function RecordPanel({ letter, record }: RecordPanelProps) {
  return (
    <div className="flex flex-col rounded-xl bg-surface-low px-5 py-6 sm:px-6">
      <div className="flex items-start gap-3 pb-1">
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-secondary-container font-display text-base font-bold text-on-secondary-container"
          aria-hidden
        >
          {letter}
        </div>
        <div className="min-w-0 flex-1 text-left">
          <p className="text-[0.6875rem] font-semibold uppercase tracking-widest text-on-surface-variant">
            Record {letter}
          </p>
          <p className="mt-1 break-all font-mono text-xs text-on-surface-variant">
            ID {record.record_id}
          </p>
        </div>
      </div>

      <dl className="mt-4 space-y-2.5">
        {FIELD_ROWS.map(({ key, label }) => (
          <div
            key={key}
            className="grid grid-cols-1 gap-0.5 sm:grid-cols-[minmax(0,7.5rem)_1fr] sm:gap-3"
          >
            <dt className="text-[0.6875rem] font-semibold uppercase tracking-widest text-on-surface-variant/90">
              {label}
            </dt>
            <dd className="text-sm leading-snug text-on-surface sm:text-left">
              {displayValue(record[key])}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
