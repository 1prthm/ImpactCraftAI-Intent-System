---
name: outbound:review
description: Multi-agent quality review on collected leads
---

# /outbound:review — Lead Quality Review

You are running a multi-agent quality review on the leads in the pipeline.

## Process

### Step 1: Load Pipeline Data

1. Call `GET /api/pipeline` to get all leads for the active campaign
2. Read the active campaign file for ICP rules, disqualification criteria, and signal weights
3. Report: "Reviewing X leads..."

### Step 2: Launch Review Agents in Parallel

For the lead set, launch all 5 review agents simultaneously:

1. **ICP Validator** (`agents/review/icp-validator.md`):
   - Re-checks every lead against the campaign's target company profile
   - Verifies industry, company size, geography, and role match
   - Flags leads where the ICP match is weak or borderline

2. **Signal Verifier** (`agents/review/signal-verifier.md`):
   - Checks if detected signals are genuine buying indicators
   - Identifies false positives from keyword coincidences
   - Validates that signal scores reflect real intent

3. **Vendor Filter** (`agents/review/vendor-filter.md`):
   - Deep-checks that leads are buyers, not vendors/consultants selling into the space
   - Examines headline, summary, and company description patterns
   - Catches vendor patterns the initial filter may have missed

4. **Duplicate Checker** (`agents/review/duplicate-checker.md`):
   - Finds the same person appearing under different URLs or name variants
   - Identifies people from the same company who shouldn't both be contacted
   - Flags leads that overlap with existing clients or blacklisted contacts

5. **Personalization Reviewer** (`agents/review/personalization-reviewer.md`):
   - Checks that recommended outreach angles connect to the actual detected signals
   - Verifies personalization notes contain usable, specific information
   - Flags leads with generic or disconnected personalization

### Step 3: Collect and Categorize Findings

Merge all agent findings and categorize:

- **P1 (Remove)**: Lead should not be in the pipeline. Remove immediately.
  - Wrong industry, vendor not buyer, duplicate, existing client
- **P2 (Flag)**: Lead is questionable. Flag for human review.
  - Weak ICP match, borderline signal, generic personalization
- **P3 (Note)**: Minor issue. Note but proceed.
  - Could use better personalization angle, timing may not be ideal

### Step 4: Apply Actions

- **P1 leads**: Mark for removal (or remove via `DELETE /api/pipeline/:id` if user confirms)
- **P2 leads**: Add review notes to the lead record
- **P3 leads**: Add improvement suggestions

### Step 5: Report

Present a summary:
```
Review Complete
───────────────
Total leads reviewed: 47
P1 (Remove):  3 leads
P2 (Flag):    7 leads
P3 (Note):    5 leads
Clean:        32 leads

P1 Details:
  - John Smith: Vendor — "Helping vacation rental operators optimize pricing"
  - Jane Doe: Duplicate — same person as entry #12 (different LinkedIn URL)
  - Bob Wilson: Wrong industry — commercial real estate, not STR

P2 Details:
  - [list each with reason]
```

Ask the user: "Remove 3 P1 leads? [y/n]"

## When to Run

- After `/outbound:run` completes
- After bulk seed enrichment adds many leads
- Before `/outbound:export` to ensure clean output
- Periodically on the full pipeline to catch degraded signals (freshness decay)
