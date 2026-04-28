"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { AppChrome } from "@/components/layout/AppChrome";
import { useCsvUpload } from "@/components/providers/CsvUploadProvider";
import { useDedupeResults } from "@/components/providers/DedupeResultsProvider";
import { useReviewDecisions } from "@/components/providers/ReviewDecisionsProvider";
import {
  CANONICAL_FIELDS,
  type CanonicalField,
  buildCanonicalRows,
  canonicalRowsToCsv,
  validateMapping,
} from "@/lib/csvMapping";
import { UploadCsvError, uploadCsv } from "@/lib/uploadCsv";
import { UploadSpinner } from "@/components/upload/UploadSpinner";

const NONE = "__none__";

export default function MapColumnsPage() {
  const router = useRouter();
  const {
    parsed,
    mapping,
    setMapping,
    autoRecordId,
    setAutoRecordId: setAutoRecordIdCtx,
  } = useCsvUpload();
  const { setPairs } = useDedupeResults();
  const { clearDecisions } = useReviewDecisions();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!parsed?.headers.length) {
      router.replace("/upload");
    }
  }, [parsed, router]);

  const validation = useMemo(
    () => validateMapping(mapping, autoRecordId),
    [mapping, autoRecordId],
  );

  const setAutoRecordId = useCallback(
    (next: boolean) => {
      setAutoRecordIdCtx(next);
      if (next) {
        setMapping({ ...mapping, record_id: undefined });
      }
    },
    [setAutoRecordIdCtx, setMapping, mapping],
  );

  const updateField = useCallback(
    (field: CanonicalField, sourceColumn: string) => {
      setMapping({
        ...mapping,
        [field]: sourceColumn === NONE ? undefined : sourceColumn,
      });
    },
    [mapping, setMapping],
  );

  const previewRows = useMemo(() => {
    if (!parsed) return [];
    return parsed.rows.slice(0, 3);
  }, [parsed]);

  const handleContinue = useCallback(async () => {
    if (!parsed || !validation.ok) return;
    setSubmitting(true);
    setError(null);
    try {
      const canonical = buildCanonicalRows(
        parsed.rows,
        mapping,
        autoRecordId,
      );
      const csvText = canonicalRowsToCsv(canonical);
      const blob = new Blob([csvText], { type: "text/csv;charset=utf-8" });
      const base = parsed.fileName.replace(/\.csv$/i, "") || "export";
      const file = new File([blob], `${base}-mapped.csv`, {
        type: "text/csv",
      });
      const pairs = await uploadCsv(file);
      clearDecisions();
      setPairs(pairs);
      router.push("/review");
    } catch (err) {
      const message =
        err instanceof UploadCsvError
          ? err.detail
          : err instanceof Error
            ? err.message
            : "Something went wrong. Try again.";
      setError(message);
    } finally {
      setSubmitting(false);
    }
  }, [
    parsed,
    validation.ok,
    mapping,
    autoRecordId,
    clearDecisions,
    setPairs,
    router,
  ]);

  if (!parsed?.headers.length) {
    return (
      <AppChrome>
        <div className="flex min-h-[calc(100dvh-72px)] items-center justify-center px-4">
          <p className="text-sm text-on-surface-variant">Redirecting…</p>
        </div>
      </AppChrome>
    );
  }

  return (
    <AppChrome>
      <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 md:px-10 md:py-14">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Step 2
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold tracking-display text-on-surface">
            Map columns
          </h1>
          <p className="mt-2 max-w-xl text-sm text-on-surface-variant">
            Match each field to a column from{" "}
            <span className="font-medium text-on-surface">{parsed.fileName}</span>
            . Only Record ID (or auto-generated IDs) or Email/Phone is required;
            other fields are optional.
          </p>
        </div>

        <div className="mb-6 rounded-xl border border-on-surface/10 bg-surface-lowest p-4 shadow-cloud-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-on-surface/60">
            Detected columns ({parsed.headers.length})
          </p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {parsed.headers.map((h) => (
              <li
                key={h}
                className="rounded-lg bg-surface-container px-2.5 py-1 text-xs font-medium text-on-surface"
              >
                {h}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-on-surface/10 bg-white/60 p-4 shadow-cloud-sm">
            <input
              type="checkbox"
              checked={autoRecordId}
              onChange={(e) => setAutoRecordId(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-on-surface/30 text-primary focus:ring-primary/40"
            />
            <span>
              <span className="font-semibold text-on-surface">
                Generate record IDs
              </span>
              <span className="mt-0.5 block text-sm text-on-surface-variant">
                Use row numbers (row_1, row_2, …) instead of a Record ID column.
              </span>
            </span>
          </label>

          <div className="overflow-hidden rounded-xl border border-on-surface/10 bg-surface-lowest shadow-cloud">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-on-surface/10 bg-surface-container/40">
                  <th className="px-4 py-3 font-display font-semibold text-on-surface">
                    Your field
                  </th>
                  <th className="px-4 py-3 font-display font-semibold text-on-surface">
                    CSV column
                  </th>
                </tr>
              </thead>
              <tbody>
                {CANONICAL_FIELDS.map(({ key, label, hint }) => (
                  <tr
                    key={key}
                    className="border-b border-on-surface/5 last:border-0"
                  >
                    <td className="px-4 py-3 align-top">
                      <span className="font-medium text-on-surface">{label}</span>
                      {hint ? (
                        <span className="mt-0.5 block text-xs text-on-surface-variant">
                          {hint}
                        </span>
                      ) : null}
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={
                          key === "record_id" && autoRecordId
                            ? NONE
                            : (mapping[key] ?? NONE)
                        }
                        onChange={(e) => updateField(key, e.target.value)}
                        disabled={key === "record_id" && autoRecordId}
                        className="w-full max-w-xs rounded-lg border border-on-surface/15 bg-white px-3 py-2 text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-60"
                        aria-label={`Map ${label}`}
                      >
                        <option value={NONE}>— Not mapped —</option>
                        {parsed.headers.map((h) => (
                          <option key={h} value={h}>
                            {h}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {previewRows.length > 0 ? (
          <div className="mt-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-on-surface/60">
              Preview (first rows)
            </p>
            <div className="mt-2 overflow-x-auto rounded-xl border border-on-surface/10 bg-white/50">
              <table className="min-w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-on-surface/10">
                    {parsed.headers.map((h) => (
                      <th
                        key={h}
                        className="whitespace-nowrap px-3 py-2 font-medium text-on-surface/80"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {previewRows.map((row, i) => (
                    <tr key={i} className="border-b border-on-surface/5">
                      {parsed.headers.map((h) => (
                        <td
                          key={h}
                          className="max-w-[12rem] truncate px-3 py-2 text-on-surface/90"
                          title={String(row[h] ?? "")}
                        >
                          {String(row[h] ?? "") || "—"}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : null}

        {validation.error ? (
          <p className="mt-6 text-sm text-[#9f403d]" role="alert">
            {validation.error}
          </p>
        ) : null}
        {validation.warning ? (
          <p className="mt-4 rounded-lg bg-primary-container/40 px-3 py-2 text-sm text-primary">
            {validation.warning}
          </p>
        ) : null}
        {error ? (
          <p className="mt-4 text-sm text-[#9f403d]" role="alert">
            {error}
          </p>
        ) : null}

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={handleContinue}
            disabled={!validation.ok || submitting}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[linear-gradient(145deg,#0053db_0%,#0048c1_100%)] px-8 py-3 text-sm font-semibold text-on-primary shadow-lg shadow-primary/10 transition-transform hover:opacity-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary/40 enabled:active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? (
              <>
                <UploadSpinner className="h-4 w-4 text-on-primary" />
                Running pipeline…
              </>
            ) : (
              "Continue to review"
            )}
          </button>
          <Link
            href="/upload"
            className="text-sm font-medium text-primary hover:underline"
          >
            Back to upload
          </Link>
        </div>
      </div>
    </AppChrome>
  );
}
