"""Pair scoring (project plan sections 4.3–4.6)."""

from __future__ import annotations

import math
import re
from difflib import SequenceMatcher
from typing import Any, Mapping, TypedDict

from normalize import normalize_email, normalize_name, normalize_phone

__all__ = [
    "ScoreResult",
    "score_record_pair",
    "name_similarity",
    "address_similarity",
    "Weights",
]


# --- Tunable weights (section 4.3) ------------------------------------------


class Weights:
    """Contributions before clamping."""

    email_exact = 0.5
    phone_exact = 0.4
    name_multiplier = 0.2  # contribution = name_similarity * this
    address_multiplier = 0.15
    zip_exact = 0.05
    both_contact_missing_penalty = -0.2
    spouse_household_penalty = -0.6
    contact_name_conflict_penalty = -0.4


# Explanation thresholds (section 4.6)
NAME_REASON_THRESHOLD = 0.8
ADDRESS_REASON_THRESHOLD = 0.75
FIRST_NAME_SPOUSE_THRESHOLD = 0.4
FULL_NAME_CONFLICT_THRESHOLD = 0.35

# Confidence (section 4.5)
CONF_HIGH_MIN = 0.85
CONF_MEDIUM_MIN = 0.65


class ScoreResult(TypedDict):
    final_score: float
    confidence_label: str
    reasons: list[str]


def _blank_stripped(value: Any) -> str | None:
    if value is None:
        return None
    if isinstance(value, float) and math.isnan(value):
        return None
    s = str(value).strip()
    return s if s else None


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


def _full_name_string(record: Mapping[str, Any]) -> str:
    parts = [
        normalize_name(record.get("first_name")),
        normalize_name(record.get("last_name")),
    ]
    parts = [p for p in parts if p]
    return " ".join(parts)


def _first_initial(name: str | None) -> str | None:
    if not name:
        return None
    s = name.strip()
    return s[0].casefold() if s else None



def _fuzzy_ratio(s1: str, s2: str) -> float:
    if not s1 and not s2:
        return 0.0
    if not s1 or not s2:
        return 0.0
    return SequenceMatcher(None, s1, s2).ratio()


def name_similarity(name_a: str, name_b: str) -> float:
    """
    Fuzzy similarity in [0, 1] for two name strings (already normalized if desired).
    Empty or one-sided empty → 0.0.
    """
    a = " ".join(name_a.split()) if name_a else ""
    b = " ".join(name_b.split()) if name_b else ""
    return _fuzzy_ratio(a.casefold(), b.casefold())


def _normalize_address_for_compare(raw: str) -> str:
    s = " ".join(raw.split()).casefold()
    return re.sub(r"[^\w\s]", "", s)


def address_similarity(address_a: str, address_b: str) -> float:
    """
    Fuzzy similarity in [0, 1] for two address strings.
    Collapses whitespace, lowercases, strips most punctuation for comparison.
    """
    if not address_a or not address_b:
        return 0.0
    a = _normalize_address_for_compare(address_a)
    b = _normalize_address_for_compare(address_b)
    if not a and not b:
        return 0.0
    if not a or not b:
        return 0.0
    return _fuzzy_ratio(a, b)


def _confidence_label(score: float) -> str:
    if score >= CONF_HIGH_MIN:
        return "HIGH"
    if score >= CONF_MEDIUM_MIN:
        return "MEDIUM"
    return "LOW"


def score_record_pair(
    record_a: Mapping[str, Any],
    record_b: Mapping[str, Any],
    *,
    weights: type[Weights] = Weights,
) -> ScoreResult:
    """
    Sum weighted contributions (section 4.3), apply penalty, clamp to [0, 1] (4.4),
    assign label (4.5), and collect explanation strings (4.6).
    """
    reasons: list[str] = []
    total = 0.0

    e_a = normalize_email(record_a.get("email"))
    e_b = normalize_email(record_b.get("email"))
    p_a = normalize_phone(record_a.get("phone"))
    p_b = normalize_phone(record_b.get("phone"))

    email_match = e_a is not None and e_b is not None and e_a == e_b
    phone_match = p_a is not None and p_b is not None and p_a == p_b

    if email_match:
        total += weights.email_exact
        reasons.append("Exact email match")

    if phone_match:
        total += weights.phone_exact
        reasons.append("Phone match after normalization")

    if (
        e_a is None
        and p_a is None
        and e_b is None
        and p_b is None
    ):
        total += weights.both_contact_missing_penalty

    fn_a = normalize_name(record_a.get("first_name"))
    fn_b = normalize_name(record_b.get("first_name"))
    ln_a = normalize_name(record_a.get("last_name"))
    ln_b = normalize_name(record_b.get("last_name"))
    fn_sim = name_similarity(fn_a or "", fn_b or "")
    fn_init_a = _first_initial(fn_a)
    fn_init_b = _first_initial(fn_b)

    name_a = _full_name_string(record_a)
    name_b = _full_name_string(record_b)
    nsim = name_similarity(name_a, name_b)
    total += nsim * weights.name_multiplier
    if nsim > NAME_REASON_THRESHOLD:
        reasons.append("High name similarity")

    # Contact-with-name-conflict heuristic:
    # If we have strong contact matches (email+phone) but the full names strongly disagree,
    # treat this as a likely shared-household/shared-contact case and down-rank.
    if (
        email_match
        and phone_match
        and fn_a
        and fn_b
        and ln_a
        and ln_b
        and nsim < FULL_NAME_CONFLICT_THRESHOLD
    ):
        total += weights.contact_name_conflict_penalty
        reasons.append("Email/phone match but name conflict")

    # Spouse/household heuristic:
    # If contact info matches but first names strongly disagree (and last name matches),
    # down-rank the pair so it doesn't surface as HIGH confidence.
    if (
        (email_match or phone_match)
        and ln_a
        and ln_b
        and ln_a == ln_b
        and fn_a
        and fn_b
        and fn_sim < FIRST_NAME_SPOUSE_THRESHOLD
        and fn_init_a is not None
        and fn_init_b is not None
        and fn_init_a != fn_init_b
    ):
        total += weights.spouse_household_penalty
        reasons.append("Shared contact info but different first names")

    addr_a = _blank_stripped(record_a.get("address")) or ""
    addr_b = _blank_stripped(record_b.get("address")) or ""
    asim = address_similarity(addr_a, addr_b)
    total += asim * weights.address_multiplier
    if asim > ADDRESS_REASON_THRESHOLD:
        reasons.append("Address similarity")

    z_a = _normalize_zip(record_a.get("zip"))
    z_b = _normalize_zip(record_b.get("zip"))
    if z_a is not None and z_b is not None and z_a == z_b:
        total += weights.zip_exact

    final = max(0.0, min(1.0, total))

    return {
        "final_score": final,
        "confidence_label": _confidence_label(final),
        "reasons": reasons,
    }
