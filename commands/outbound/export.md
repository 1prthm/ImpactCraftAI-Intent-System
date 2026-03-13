---
name: outbound:export
description: Push scored leads to Google Sheets, CSV, or Final sheet with personalized messages
---

# /outbound:export — Export Pipeline

You are exporting the current pipeline to Google Sheets, CSV, or the Final sheet.

## Process

### Step 1: Load Pipeline

1. Call `GET /api/pipeline` to get all leads
2. Read the active campaign file for context (including Section 12 messaging config)
3. Sort leads by composite score (highest first)

### Step 2: Ask Export Target

Ask the user: "Export to Google Sheets, CSV, Final sheet, or a combination?"

### Google Sheets Export (Pipeline Sheet)

1. Verify `GOOGLE_SHEET_ID` is set in `pipeline/.env`
2. Use the pipeline server's Google Sheets integration
3. The server handles sheet creation, headers, and row insertion
4. Call the bulk sync endpoint or push leads individually
5. Report: "Pushed X leads to Google Sheets — [sheet name]"

Note: The Pipeline sheet does NOT include personalized messages. Use the Final export for that.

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

### Final Sheet Export

The Final export pushes only qualified and reviewed leads to the Final sheet with personalized outreach messages. This is the last step before actual outreach.

1. Verify `GOOGLE_SHEET_ID` is set in `pipeline/.env`
2. Filter leads: only include leads that have passed `/outbound:review` (no unresolved P1 or P2 flags)
3. For each qualified lead, generate a personalized message using the campaign's Section 12 messaging configuration
4. Auto-clean company names: strip legal suffixes (PTY LTD, Pty Ltd, LLC, Inc., Corp., Ltd., GmbH, S.A., etc.)
5. Auto-determine geography pair from lead location (e.g., "Sydney, Australia" or "Austin, Texas")
6. Push to the Final sheet using `gsheets.syncFinalSheet()` or `gsheets.pushFinalLead()` for individual leads

**Final sheet columns:**

| Column | Description |
|--------|-------------|
| Name | Lead full name |
| LinkedIn URL | Profile URL |
| Title | Current job title |
| Company | Company name (auto-cleaned, no legal suffixes) |
| Location | Lead location |
| Composite Score | Numeric score from scoring engine |
| Intent Tier | High / Moderate / Low |
| Engagement Type | S03 (Content), S04 (Engagement), S08 (Pain), etc. |
| Engagement Context | What they posted/commented/engaged with |
| Source Link | URL of the post or content where the signal was detected |
| Source Seed | Name of the seed profile that surfaced this lead |
| Personalized Message | Outreach message generated from Section 12 config |

**Personalized message rules:**
- Messages are generated from the campaign's Section 12 messaging configuration
- Message starts with "Hey {firstName},"
- Company name in the message is cleaned (no legal suffixes)
- Geography pair is determined from lead location and included where relevant
- Seed reference uses the seed's first name
- No em dashes, no dashes, no emojis in the message

7. Report: "Pushed X qualified leads to Final sheet with personalized messages"

### Step 3: Export Summary

```
Export Complete
───────────────
Total exported: 31 leads
Export target: Final sheet
By tier:
  High intent (70+):     8 leads
  Moderate intent (40-69): 15 leads
  Low intent (15-39):     8 leads

Top signals present:
  S04 (Engagement): 28 leads
  S03 (Content): 12 leads
  S08 (Pain): 5 leads

Personalized messages generated: 31
```

## Export Filtering

If the user wants to export a subset:
- "Export only high-intent leads" → filter by compositeScore >= 70
- "Export leads from seed X" → filter by seedSource
- "Export leads with pain signals" → filter by signal type S08
- "Export only reviewed leads to Final" → filter by review status (no P1/P2 flags)
