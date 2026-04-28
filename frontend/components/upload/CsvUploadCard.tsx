"use client";

import { useCallback, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircleIcon } from "@/components/icons/CheckCircleIcon";
import { UploadFileIcon } from "@/components/icons/UploadFileIcon";
import { useCsvUpload } from "@/components/providers/CsvUploadProvider";
import { UploadSpinner } from "@/components/upload/UploadSpinner";

function isCsvFile(file: File): boolean {
  const name = file.name.toLowerCase();
  if (name.endsWith(".csv")) return true;
  const t = file.type.toLowerCase();
  return t === "text/csv" || t === "application/csv";
}

export function CsvUploadCard() {
  const router = useRouter();
  const { loadFileForMapping, isParsing, parseError } = useCsvUpload();
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const openFilePicker = useCallback(() => {
    inputRef.current?.click();
  }, []);

  const pickFile = useCallback((files: FileList | null) => {
    if (!files?.length) return;
    const file = files[0];
    if (!isCsvFile(file)) {
      setError("Please choose a .csv file.");
      return;
    }
    setSelectedFile(file);
    setError(null);
  }, []);

  const onInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      pickFile(e.target.files);
      e.target.value = "";
    },
    [pickFile],
  );

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const onDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);
      pickFile(e.dataTransfer.files);
    },
    [pickFile],
  );

  const handlePrimaryClick = useCallback(async () => {
    if (loading || isParsing) return;
    if (!selectedFile) {
      openFilePicker();
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const ok = await loadFileForMapping(selectedFile);
      if (ok) router.push("/map-columns");
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Something went wrong. Try again.";
      setError(message);
    } finally {
      setLoading(false);
    }
  }, [
    loading,
    isParsing,
    selectedFile,
    openFilePicker,
    loadFileForMapping,
    router,
  ]);

  return (
    <div
      className={[
        "group relative flex flex-col items-center justify-center rounded-xl bg-surface-lowest px-8 py-12 text-center shadow-cloud transition-all duration-300 sm:px-12 sm:py-16 md:px-16 md:py-20",
        "border-2 border-dashed",
        isDragging
          ? "border-primary/40 bg-primary-container/30"
          : "border-transparent hover:border-primary/20",
      ].join(" ")}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".csv,text/csv,application/csv"
        className="sr-only"
        onChange={onInputChange}
        disabled={loading || isParsing}
        aria-label="Choose CSV file"
      />

      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-surface-container transition-transform duration-300 group-hover:scale-105">
        <UploadFileIcon className="text-primary" />
      </div>

      <h2 className="font-display text-xl font-bold tracking-display text-on-surface">
        Upload your CRM export
      </h2>
      <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-on-surface-variant">
        Drag and drop your .csv file here, or use the button to browse.
      </p>

      {selectedFile ? (
        <p className="mt-4 max-w-full truncate px-2 text-xs font-medium text-on-surface/80">
          Selected: <span className="text-on-surface">{selectedFile.name}</span>
        </p>
      ) : null}

      {error || parseError ? (
        <p
          className="mt-4 max-w-md text-sm text-[#9f403d]"
          role="alert"
        >
          {error ?? parseError}
        </p>
      ) : null}

      <button
        type="button"
        onClick={handlePrimaryClick}
        disabled={loading || isParsing}
        className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-[linear-gradient(145deg,#0053db_0%,#0048c1_100%)] px-8 py-3 text-sm font-semibold text-on-primary shadow-lg shadow-primary/10 transition-transform hover:opacity-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary/40 enabled:active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading || isParsing ? (
          <>
            <UploadSpinner className="h-4 w-4 text-on-primary" />
            Reading CSV…
          </>
        ) : (
          "Upload CSV"
        )}
      </button>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-6 sm:gap-8">
        <div className="flex items-center gap-2 text-on-surface-variant">
          <CheckCircleIcon className="shrink-0" />
          <span className="text-[0.6875rem] font-semibold uppercase tracking-wider">
            Max size 50MB
          </span>
        </div>
        <div className="flex items-center gap-2 text-on-surface-variant">
          <CheckCircleIcon className="shrink-0" />
          <span className="text-[0.6875rem] font-semibold uppercase tracking-wider">
            UTF-8 encoded
          </span>
        </div>
      </div>
    </div>
  );
}
