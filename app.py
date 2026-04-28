"""FastAPI wrapper around the CSV dedupe pipeline."""

from __future__ import annotations

import tempfile
from pathlib import Path

from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware

from main import run_pipeline

app = FastAPI(title="CRM Dedupe", description="Upload a CSV; receive scored duplicate pairs.")

app.add_middleware(
    CORSMiddleware,
    # Allow the Next.js dev server even if it picks a different port (e.g. 3002).
    allow_origins=[
        "http://127.0.0.1:3000",
        "http://localhost:3000",
        "https://jestr-collab.github.io",
    ],
    allow_origin_regex=r"^http://(localhost|127\.0\.0\.1):\d+$|^https://jestr-collab\.github\.io$",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/upload")
async def upload_csv(file: UploadFile = File(...)) -> list[dict]:
    """
    Accept a CSV upload, run the dedupe pipeline, return scored pairs as JSON.

    Each item includes record_id_1/2, record_1 and record_2 (normalized CRM rows:
    first_name, last_name, email, phone, address, city, state, zip, company),
    final_score, confidence_label, and reasons.
    """
    name = (file.filename or "").lower()
    if not name.endswith(".csv"):
        raise HTTPException(status_code=400, detail="A .csv file is required.")

    suffix = Path(file.filename or "upload.csv").suffix or ".csv"
    tmp_path: Path | None = None
    try:
        body = await file.read()
        with tempfile.NamedTemporaryFile(delete=False, suffix=suffix) as tmp:
            tmp_path = Path(tmp.name)
            tmp.write(body)
        return run_pipeline(tmp_path)
    except OSError as e:
        raise HTTPException(status_code=500, detail=str(e)) from e
    finally:
        if tmp_path is not None:
            tmp_path.unlink(missing_ok=True)
