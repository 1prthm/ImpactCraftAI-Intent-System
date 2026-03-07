---
name: outbound:score
description: Recalculate composite scores with latest data
---

# /outbound:score — Recalculate Scores

You are recalculating composite scores for all leads in the pipeline using current freshness data and campaign weights.

## Why Rescoring Matters

Signal freshness decays over time. A lead scored 85 a week ago may now score 60 because their signals have aged. Rescoring ensures the pipeline reflects current reality.

## Process

### Step 1: Load Data

1. Read the active campaign file for signal weights and scoring thresholds
2. Call `GET /api/pipeline` to get all leads
3. Report: "Rescoring X leads..."

### Step 2: Recalculate Each Lead

For each lead:

1. Get their signals array (type, score, detectedAt)
2. Recalculate freshness multiplier for each signal based on current date:
   - S08 (Pain): 0-1d = 1.0, 1-3d = 0.7, 3-7d = 0.4, 7+ = 0.1
   - S04 (Engagement): 0-1d = 1.0, 1-3d = 0.9, 3-7d = 0.7, 7-14d = 0.5, 14-30d = 0.3, 30+ = 0
   - All others: 0-7d = 1.0, 8-21d = 0.8, 22-45d = 0.5, 46-90d = 0.2, 90+ = 0
3. Apply signal weights from campaign configuration
4. Calculate overlap bonus based on distinct signal count
5. Compute new composite score
6. Assign new intent tier

### Step 3: Identify Changes

Compare old scores to new scores:
- Flag leads that dropped tiers (e.g., high → moderate)
- Flag leads whose signals have fully decayed (score → 0)
- Flag leads that moved UP in tier (new signals added since last score)

### Step 4: Report

```
Rescoring Complete
──────────────────
Total leads: 47
Unchanged: 31
Dropped tier: 8
  - 3 leads: high → moderate
  - 5 leads: moderate → low
Fully decayed: 2 (recommend removal)
Improved: 6

Top 10 by new score:
  1. Name (score: 82, tier: high) — S08 + S04 + S03
  2. ...
```

Suggest actions:
- Remove fully decayed leads
- Prioritize tier-droppers for immediate outreach (before they decay further)
- Run `/outbound:export` to update Google Sheets with new scores
