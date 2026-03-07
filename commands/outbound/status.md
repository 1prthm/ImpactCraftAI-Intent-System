---
name: outbound:status
description: Show active campaign, signal run progress, and lead counts
---

# /outbound:status — System Status

You are showing the current state of the outbound system.

## What to Report

### 1. Active Campaign

- Read `pipeline/.active_campaign` for the filename
- Read and parse the campaign file
- Show: client name, offering, target industry, buyer persona

### 2. Pipeline Server

- Check if `http://localhost:3000` is responding
- If yes: "Server running"
- If no: "Server offline — run `cd pipeline && npm start`"

### 3. Seed Count

- Call `GET /api/seeds`
- Show: total seeds, enriched seeds, average relevance score
- Show: top 3 seeds by relevance score

### 4. Pipeline Count

- Call `GET /api/pipeline`
- Show: total leads, breakdown by intent tier
  - High intent (70+): X
  - Moderate intent (40-69): X
  - Low intent (15-39): X
- Show: top 5 leads by composite score

### 5. Signal Distribution

- Across all pipeline leads, count signal occurrences
- Show: which signals are most common, which are rare
- Show: average overlap count (how many signals per lead)

### 6. Campaign Learnings

- Check `docs/campaign-learnings/` for files
- Show: how many learning files exist, most recent one
- If none: "No learnings captured yet — run `/outbound:compound` after completing a campaign"

### 7. Quick Actions

Suggest next steps based on current state:
- No campaign → "Run `/outbound:plan` to set up a campaign"
- Campaign but no seeds → "Run `/outbound:seeds` to add seed profiles"
- Seeds but not enriched → "Run `/outbound:seeds` and enrich them"
- Leads in pipeline → "Run `/outbound:review` to quality-check, or `/outbound:export` to push to Sheets"
- Campaign looks complete → "Run `/outbound:compound` to capture learnings"

## Format

Keep it clean and scannable:
```
OUTBOUND STATUS
═══════════════
Campaign:  StrategyCues Campaign 1
Client:    StrategyCues
Industry:  Vacation Rentals / STR
Server:    Running (localhost:3000)

Seeds:     12 total | 8 enriched | avg relevance: 76
Pipeline:  47 leads | 8 high | 15 moderate | 24 low

Signal Distribution:
  S04 Engagement:  42 leads
  S03 Content:     18 leads
  S08 Pain:         5 leads
  Avg overlap:     1.4 signals/lead

Learnings: 0 files (run /outbound:compound)

Next: /outbound:review → /outbound:export → /outbound:compound
```
