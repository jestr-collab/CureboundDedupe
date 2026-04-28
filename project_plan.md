# 🧠 Project Plan: CRM Data Cleaner & Deduplication Tool

---

## 🎯 1. Product Overview

Goal:
Build a SaaS tool that detects and helps resolve duplicate CRM records from CSV uploads.

Core Workflow:
Upload → Detect duplicates → Review → Export

Target User:
- Salesforce admins
- RevOps / Marketing Ops
- Analysts dealing with messy CRM exports

Core Value:
- Save time
- Prevent duplicate outreach
- Improve data trust

---

## 🧱 2. System Architecture

Frontend:
- Next.js (via Loveable)

Backend:
- FastAPI (hosted on Render)

Database:
- Supabase (Postgres)

Storage:
- Supabase Storage or S3

Auth:
- Supabase Auth

Billing:
- Stripe (later)

Flow:
Frontend → API → Processing → DB → Results → Frontend

---

## 📥 3. Input / Output Contract

Input (CSV columns):
- record_id
- first_name
- last_name
- email
- phone
- address
- city
- state
- zip
- company

Output (duplicate pairs):
- record_id_1
- record_id_2
- confidence_score (0–1)
- confidence_label (high / medium / low)
- reasons (list of strings)

---

## ⚙️ 4. Dedupe Engine

### 4.1 Normalization

- lowercase emails
- strip phone to digits
- trim whitespace
- standardize null values
- normalize casing for names

---

### 4.2 Candidate Generation (Blocking)

Only compare records if:

- same email
- same phone
- same last name + zip
- similar address
- same first initial + last name

---

### 4.3 Scoring System

Each pair receives a score between 0 and 1.

#### Weights:

Email:
- exact match → +0.5

Phone:
- exact match after normalization → +0.4

Name Similarity:
- fuzzy similarity (0–1)
- contribution = similarity * 0.2

Address Similarity:
- fuzzy similarity (0–1)
- contribution = similarity * 0.15

Zip Code:
- exact match → +0.05

Penalty:
- if BOTH email and phone are missing → -0.2

---

### 4.4 Final Score

final_score = sum(all contributions)

Clamp:
- minimum = 0
- maximum = 1

---

### 4.5 Confidence Labels

- score ≥ 0.85 → HIGH
- 0.65 ≤ score < 0.85 → MEDIUM
- score < 0.65 → LOW

---

### 4.6 Explanation Rules

Include reasons:

- if email matched → "Exact email match"
- if phone matched → "Phone match after normalization"
- if name similarity > 0.8 → "High name similarity"
- if address similarity > 0.75 → "Address similarity"

---

## 🤖 5. LLM Usage

Use LLM ONLY for:
- generating clean explanations (optional)
- edge-case reasoning (future)

DO NOT use LLM for:
- core scoring logic
- comparing all records

---

## 🧠 6. API Design

POST /upload
- accepts CSV file
- returns job_id

GET /results/{job_id}
- returns duplicate pairs

Processing:
- async job (non-blocking)

---

## 🖥 7. UI Flow

Landing → Sign Up → Dashboard → Upload → Map Columns → Processing → Review → Export

---

## 🖥 8. UI Screen Definitions

Landing:
- Product overview
- CTA: Upload CSV

Sign Up:
- Email/password or Google

Dashboard:
- List of projects/uploads
- Button: Upload New File

Upload:
- Drag & drop CSV

Map Columns:
- Map CSV fields to required schema
- Show preview rows

Processing:
- Progress indicator
- Steps:
  - Normalizing
  - Matching
  - Scoring

Review:
- Show duplicate pairs
- Display:
  - Record A
  - Record B
  - confidence score
  - reasons
- Actions:
  - Duplicate
  - Not Duplicate
  - Skip

Export:
- Download:
  - duplicate pairs CSV
  - cleaned dataset
  - merge recommendations

---
---

## 📊 8.1 Review at Scale (Large Datasets)

The system must support efficient review of large numbers of duplicate pairs.

### Confidence Buckets

Each pair is categorized into:
- HIGH
- MEDIUM
- LOW

Based on score thresholds:
- HIGH: score ≥ 0.85
- MEDIUM: 0.65 ≤ score < 0.85
- LOW: score < 0.65

### Default Behavior

- The Review page defaults to showing HIGH confidence pairs only
- Pairs are sorted by score descending

### Filtering UI

Provide tabs or filters:
- HIGH (default)
- MEDIUM
- LOW
- ALL

### Result Limits

- Initially show only the first 50 pairs
- Provide a “Load more” button to reveal additional pairs

### Bulk Actions (future)

- Allow “Accept all HIGH duplicates”
- Allow “Reject all LOW duplicates” (optional)

### User Goal

The user should:
- quickly resolve HIGH confidence duplicates
- optionally review MEDIUM pairs
- ignore LOW pairs

The system should minimize manual decisions and prioritize clarity.





## 🗄 9. Database Schema

Tables:

Users
Projects
Uploads
DuplicatePairs
ReviewDecisions

---

## 🚫 10. Non-Goals (v1)

Do NOT build:

- Salesforce native integration
- AppExchange package
- auto-merge functionality
- dashboards/analytics
- complex ML models
- multi-CRM support

---

## 🪜 11. Build Order

1. Dedupe engine (local Python)
2. API (FastAPI)
3. Deploy API (Render)
4. Frontend (Loveable)
5. Connect frontend → API
6. Add Supabase (auth + storage)
7. Polish UX/UI

---

## 🧠 12. Key Principles

- Trust > complexity
- Clarity > AI hype
- Speed > perfection
- One workflow, done extremely well

---
