---
name: outbound:run
description: Execute all prioritized signal runs for the active campaign
---

# /outbound:run — Execute Signal Runs

You are executing the signal detection pipeline for the active campaign.

## Pre-Flight Checks

1. **Read the active campaign file:**
   - Check `pipeline/.active_campaign` for the filename
   - Read the campaign file from `Campaigns/`
   - If no active campaign, tell the user to run `/outbound:plan` first

2. **Parse campaign configuration:**
   - Extract Section 6 (Signal Priority Map) — this tells you which signals to run and in what order
   - Extract signal weights from the scoring configuration
   - Extract ICP filters, disqualification rules, and personalization anchors

3. **Verify the pipeline server is running:**
   - Check if `http://localhost:3000` responds
   - If not, tell the user to start it: `cd pipeline && npm start`

## Execution

### Step 1: Launch Signal Agents Based on Priority Map

Read Section 6 of the campaign file. For each prioritized signal (typically 4-6):

- Launch the corresponding signal agent from `agents/signals/`
- Pass it the full campaign configuration
- **Launch independent signals in parallel** — signals that don't depend on each other should run simultaneously

**Signal dependency rules:**
- Signals 01-10 are independent of each other — run them in parallel
- Signal 11 (Timing) is NOT a standalone run — it applies as a multiplier AFTER other signals complete
- Signal 12 (Network Proximity) ALWAYS runs LAST, after all other signals

So the execution order is:
```
Parallel batch: [S01, S02, S03, S04, S05, S06, S07, S08, S09, S10] (only the prioritized ones)
    ↓ wait for all to complete
Sequential: S11 (Timing overlay — multiply scores)
    ↓
Sequential: S12 (Proximity — enrich all leads with warm path data)
```

### Step 2: Collect Results

As each signal agent completes:
- Collect the leads it found with their signal scores
- Merge leads that appear across multiple signals (same person, different signals)
- Track which signals fired for each lead

### Step 3: Score All Leads

For each lead in the merged set:
- Call the scoring engine (`pipeline/services/scorer.js` logic):
  - Apply signal weights from the campaign file
  - Apply freshness multipliers based on signal detection dates
  - Apply overlap bonuses based on how many distinct signals fired
- Calculate composite score and assign intent tier

### Step 4: Apply Filters

For each scored lead:
- Run ICP matching against campaign Section 4 (target company profile)
- Run disqualification checks against campaign Section 8
- Run vendor detection to catch people selling into the space
- Remove leads below the minimum score threshold

### Step 5: Trigger Review

After scoring and filtering:
- Tell the user how many leads were collected, scored, and filtered
- Show a summary: X leads total, Y after filtering, breakdown by intent tier
- Suggest running `/outbound:review` for multi-agent quality checking
- Suggest running `/outbound:export` to push results to Google Sheets

## Progress Reporting

Throughout execution, report progress:
- "Launching 5 signal agents in parallel..."
- "Signal 03 (Content Narrative) complete: 12 leads found"
- "Signal 08 (Pain Expression) complete: 3 high-intent leads found"
- "All signals complete. Applying timing overlay..."
- "Scoring 47 leads..."
- "Filtering: 47 → 31 leads after ICP + disqualification"

## Error Handling

- If a signal agent fails, log the error and continue with remaining signals. Don't abort the entire run.
- If the pipeline server is unreachable, all API-dependent operations will fail — tell the user clearly.
- If no leads are found, suggest adjusting signal priorities or search queries in the campaign file.

## Special Signal Rules

- **Signal 08 (Pain Expression)**: If prioritized, note that this signal has the fastest freshness decay (24h peak). Tell the user that pain leads should be contacted within 24 hours.
- **Signal 11 (Timing)**: Always applied, even if not in the priority list. It's a multiplier, not optional.
- **Signal 12 (Proximity)**: Only runs if there are leads to enrich. No leads = skip proximity.
