"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { ColumnMapping } from "@/lib/csvMapping";
import { guessColumnMapping } from "@/lib/csvMapping";
import type { ParsedCsvTable } from "@/lib/parseCsv";
import { parseCsvFile } from "@/lib/parseCsv";

export type CsvUploadContextValue = {
  parsed: ParsedCsvTable | null;
  mapping: ColumnMapping;
  autoRecordId: boolean;
  parseError: string | null;
  isParsing: boolean;
  setMapping: (m: ColumnMapping) => void;
  setAutoRecordId: (v: boolean) => void;
  loadFileForMapping: (file: File) => Promise<boolean>;
  clearSession: () => void;
};

const CsvUploadContext = createContext<CsvUploadContextValue | null>(null);

export function CsvUploadProvider({ children }: { children: ReactNode }) {
  const [parsed, setParsed] = useState<ParsedCsvTable | null>(null);
  const [mapping, setMappingState] = useState<ColumnMapping>({});
  const [autoRecordId, setAutoRecordId] = useState(false);
  const [parseError, setParseError] = useState<string | null>(null);
  const [isParsing, setIsParsing] = useState(false);

  const setMapping = useCallback((m: ColumnMapping) => {
    setMappingState(m);
  }, []);

  const loadFileForMapping = useCallback(async (file: File) => {
    setIsParsing(true);
    setParseError(null);
    try {
      const table = await parseCsvFile(file);
      if (!table.headers.length) {
        setParseError("No columns found in this file.");
        setParsed(null);
        setMappingState({});
        return false;
      }
      setParsed(table);
      setMappingState(guessColumnMapping(table.headers));
      setAutoRecordId(false);
      return true;
    } catch (e) {
      const msg =
        e instanceof Error ? e.message : "Could not read this CSV file.";
      setParseError(msg);
      setParsed(null);
      setMappingState({});
      return false;
    } finally {
      setIsParsing(false);
    }
  }, []);

  const clearSession = useCallback(() => {
    setParsed(null);
    setMappingState({});
    setAutoRecordId(false);
    setParseError(null);
  }, []);

  const value = useMemo(
    () => ({
      parsed,
      mapping,
      autoRecordId,
      parseError,
      isParsing,
      setMapping,
      setAutoRecordId,
      loadFileForMapping,
      clearSession,
    }),
    [
      parsed,
      mapping,
      autoRecordId,
      parseError,
      isParsing,
      setMapping,
      loadFileForMapping,
      clearSession,
    ],
  );

  return (
    <CsvUploadContext.Provider value={value}>{children}</CsvUploadContext.Provider>
  );
}

export function useCsvUpload(): CsvUploadContextValue {
  const ctx = useContext(CsvUploadContext);
  if (!ctx) {
    throw new Error("useCsvUpload must be used within CsvUploadProvider");
  }
  return ctx;
}
