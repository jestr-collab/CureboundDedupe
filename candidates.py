"""Candidate pair generation via blocking (project plan section 4.2)."""

from __future__ import annotations

import math
from collections import defaultdict
from itertools import combinations
from typing import Any, Mapping, Sequence

from normalize import normalize_email, normalize_name, normalize_phone

__all__ = ["generate_candidate_pairs"]


def _normalize_zip(value: Any) -> str | None:
    """ZIP for blocking: digits only, first five (US ZIP5). Missing/invalid → None."""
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


def _record_id_str(record: Mapping[str, Any]) -> str | None:
    if "record_id" not in record:
        return None
    return str(record["record_id"])


def _pairs_from_bucket(ids: list[str]) -> set[tuple[str, str]]:
    uniq = sorted(set(ids))
    if len(uniq) < 2:
        return set()
    return {tuple(sorted((a, b))) for a, b in combinations(uniq, 2)}


def generate_candidate_pairs(records: Sequence[Mapping[str, Any]]) -> list[tuple[str, str]]:
    """
    Blocking: same normalized email, same normalized phone, or same
    normalized last name + ZIP5. Records without a usable key for a rule are
    skipped for that rule.

    Returns unique pairs as (record_id_1, record_id_2) with lexicographically
    sorted ids within each pair. Pairs are sorted for stable output.
    """
    pairs: set[tuple[str, str]] = set()

    by_email: defaultdict[str, list[str]] = defaultdict(list)
    by_phone: defaultdict[str, list[str]] = defaultdict(list)
    by_last_zip: defaultdict[tuple[str, str], list[str]] = defaultdict(list)

    for r in records:
        rid = _record_id_str(r)
        if rid is None:
            continue

        e = normalize_email(r.get("email"))
        if e:
            by_email[e].append(rid)

        p = normalize_phone(r.get("phone"))
        if p:
            by_phone[p].append(rid)

        ln = normalize_name(r.get("last_name"))
        z = _normalize_zip(r.get("zip"))
        if ln and z:
            by_last_zip[(ln, z)].append(rid)

    for bucket in by_email.values():
        pairs |= _pairs_from_bucket(bucket)
    for bucket in by_phone.values():
        pairs |= _pairs_from_bucket(bucket)
    for bucket in by_last_zip.values():
        pairs |= _pairs_from_bucket(bucket)

    return sorted(pairs)
