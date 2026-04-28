"""Normalization helpers for CRM dedupe (project plan section 4.1)."""

from __future__ import annotations

import math
import re
from typing import Any, Optional

def _blank_to_none(value: Any) -> Optional[str]:
    """Return stripped text, or None for null, NaN, empty, or whitespace-only."""
    if value is None:
        return None
    if isinstance(value, float) and math.isnan(value):
        return None
    if not isinstance(value, str):
        value = str(value)
    s = value.strip()
    return None if s == "" else s


def normalize_email(value: Any) -> Optional[str]:
    """
    Lowercase email, strip edges, remove internal whitespace for consistent matching.
    Returns None for null/empty inputs.
    """
    s = _blank_to_none(value)
    if s is None:
        return None
    s = "".join(s.split()).lower()
    return s or None


def normalize_phone(value: Any) -> Optional[str]:
    """
    Keep digits only, then normalize US numbers to 10 digits: if 11 digits
    starting with 1, drop the leading country code. Returns None for null/empty inputs.
    Accepts strings or integers (e.g. CSV numeric cells).
    """
    if value is None:
        return None
    if isinstance(value, float) and math.isnan(value):
        return None
    raw = str(value) if not isinstance(value, str) else value
    digits = re.sub(r"\D", "", raw)
    if not digits:
        return None
    if len(digits) == 11 and digits.startswith("1"):
        digits = digits[1:]
    return digits


def normalize_name(value: Any) -> Optional[str]:
    """
    Trim whitespace, collapse internal spaces, apply title casing for names.
    Returns None for null/empty inputs.
    """
    s = _blank_to_none(value)
    if s is None:
        return None
    s = " ".join(s.split())
    return s.title()
