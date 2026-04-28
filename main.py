"""Dedupe pipeline: load CSV → normalize → candidates → score."""

from __future__ import annotations

import argparse
import csv
import json
import math
import sys
from pathlib import Path
from typing import Any, TypedDict

from candidates import generate_candidate_pairs
from normalize import normalize_email, normalize_name, normalize_phone
from scoring import score_record_pair

__all__ = [
    "NormalizedRecord",
    "PipelineResult",
    "load_csv_records",
    "normalize_records",
    "run_pipeline",
]


class NormalizedRecord(TypedDict):
    """Single row after normalize_records (JSON-serializable)."""

    record_id: str
    first_name: str | None
    last_name: str | None
    email: str | None
    phone: str | None
    address: str | None
    city: str | None
    state: str | None
    zip: str | None
    company: str | None


class PipelineResult(TypedDict):
    record_id_1: str
    record_id_2: str
    record_1: NormalizedRecord
    record_2: NormalizedRecord
    final_score: float
    confidence_label: str
    reasons: list[str]


def _normalize_header(name: str | None) -> str:
    if not name:
        return ""
    return name.strip().lower().replace(" ", "_")


def _cell_to_value(value: Any) -> Any:
    if value is None:
        return None
    if isinstance(value, float) and math.isnan(value):
        return None
    s = str(value).strip()
    return None if s == "" else s


def _normalize_zip(value: Any) -> str | None:
    if value is None:
        return None
    if isinstance(value, float) and math.isnan(value):
        return None
    s = str(value).strip()
    if not s:
        return None
    digits = "".join(c for c in s if c.isdigit())
    if len(digits) >= 5:
        return digits[:5]
    return None


def _optional_str(value: Any) -> str | None:
    if value is None:
        return None
    if isinstance(value, float) and math.isnan(value):
        return None
    s = str(value).strip()
    return s if s else None


def load_csv_records(path: str | Path) -> list[dict[str, Any]]:
    """Read CSV rows as dicts with normalized header keys (lowercase, underscores)."""
    path = Path(path)
    rows: list[dict[str, Any]] = []
    with path.open(newline="", encoding="utf-8-sig") as f:
        reader = csv.DictReader(f)
        if not reader.fieldnames:
            return rows
        for raw in reader:
            row = {
                _normalize_header(k): _cell_to_value(v)
                for k, v in raw.items()
                if k is not None
            }
            rows.append(row)
    return rows


def normalize_records(records: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """
    Apply normalization to CRM fields. Drops rows without a non-empty record_id.
    """
    out: list[dict[str, Any]] = []
    for r in records:
        rid = r.get("record_id")
        if rid is None or str(rid).strip() == "":
            continue
        out.append(
            {
                "record_id": str(rid).strip(),
                "first_name": normalize_name(r.get("first_name")),
                "last_name": normalize_name(r.get("last_name")),
                "email": normalize_email(r.get("email")),
                "phone": normalize_phone(r.get("phone")),
                "address": _optional_str(r.get("address")),
                "city": _optional_str(r.get("city")),
                "state": _optional_str(r.get("state")),
                "zip": _normalize_zip(r.get("zip")),
                "company": _optional_str(r.get("company")),
            }
        )
    return out


def run_pipeline(csv_path: str | Path) -> list[PipelineResult]:
    """
    Load CSV, normalize records, generate candidate pairs, score each pair.
    Returns sorted results (by record_id_1, then record_id_2).
    """
    raw = load_csv_records(csv_path)
    records = normalize_records(raw)
    by_id = {r["record_id"]: r for r in records}
    pairs = generate_candidate_pairs(records)
    results: list[PipelineResult] = []
    for rid1, rid2 in pairs:
        a = by_id[rid1]
        b = by_id[rid2]
        scored = score_record_pair(a, b)
        results.append(
            {
                "record_id_1": rid1,
                "record_id_2": rid2,
                "record_1": dict(a),
                "record_2": dict(b),
                "final_score": scored["final_score"],
                "confidence_label": scored["confidence_label"],
                "reasons": list(scored["reasons"]),
            }
        )
    results.sort(key=lambda x: (x["record_id_1"], x["record_id_2"]))
    return results


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="CRM dedupe pipeline (CSV → scored pairs).")
    parser.add_argument(
        "csv_path",
        type=Path,
        help="Path to input CSV (record_id, names, email, phone, address, zip, …).",
    )
    args = parser.parse_args(argv)
    try:
        out = run_pipeline(args.csv_path)
    except OSError as e:
        print(e, file=sys.stderr)
        return 1
    json.dump(out, sys.stdout, indent=2)
    sys.stdout.write("\n")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
