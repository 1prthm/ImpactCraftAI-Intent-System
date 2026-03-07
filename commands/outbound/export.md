---
name: outbound:export
description: Push scored leads to Google Sheets or CSV
---

# /outbound:export — Export Pipeline

You are exporting the current pipeline to Google Sheets or a local CSV file.

## Process

### Step 1: Load Pipeline

1. Call `GET /api/pipeline` to get all leads
2. Read the active campaign file for context
3. Sort leads by composite score (highest first)

### Step 2: Ask Export Target

Ask the user: "Export to Google Sheets, CSV, or both?"

### Google Sheets Export

1. Verify `GOOGLE_SHEET_ID` is set in `pipeline/.env`
2. Use the pipeline server's Google Sheets integration
3. The server handles sheet creation, headers, and row insertion
4. Call the bulk sync endpoint or push leads individually
5. Report: "Pushed X leads to Google Sheets — [sheet name]"

### CSV Export

1. Generate CSV with columns:
   - Name, LinkedIn URL, Title, Company, Location
   - Composite Score, Intent Tier
   - Signals (comma-separated types)
   - Signal Details
   - ICP Score, ICP Reason
   - Personalization Notes, Recommended Angle
   - Source Seed
2. Write to `Campaigns/exports/{campaign_id}_{date}.csv`
3. Report: "CSV saved to [path]"

### Step 3: Export Summary

```
Export Complete
───────────────
Total exported: 31 leads
By tier:
  High intent (70+):     8 leads
  Moderate intent (40-69): 15 leads
  Low intent (15-39):     8 leads

Top signals present:
  S04 (Engagement): 28 leads
  S03 (Content): 12 leads
  S08 (Pain): 5 leads
```

## Export Filtering

If the user wants to export a subset:
- "Export only high-intent leads" → filter by compositeScore >= 70
- "Export leads from seed X" → filter by seedSource
- "Export leads with pain signals" → filter by signal type S08
