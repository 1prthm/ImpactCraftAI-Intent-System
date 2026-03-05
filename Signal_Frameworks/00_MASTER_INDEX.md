# Signal Frameworks — Master Index
## Navigation, Scoring Reference, and Integration Guide

---

> **WHERE THIS FILE SITS IN THE SYSTEM:**
> This file is part of Layer 1 (Theory Layer). It is the navigation hub for all 12 Signal Framework files.
> It does NOT contain client-specific data. That lives in `/Campaigns/client_[name].md`.
> For the full system map, see `/Outbound/SYSTEM_ARCHITECTURE.md`.
> For how client.md is generated, see `/Frameworks/Process Framework.md`.

---

## Full System File Registry (Quick Reference)

```
/Outbound/
├── SYSTEM_ARCHITECTURE.md       ← Master connection map (start here if lost)
├── CLIENT_TEMPLATE.md           ← Template for client.md output
│
├── /Frameworks/
│   ├── Process Framework.md     ← ENTRY POINT: 10 questions → client.md
│   ├── Outbound Framework.md    ← THEORY: Universal signal definitions (summary layer)
│   └── Working Framework.md     ← EXECUTION: Browser automation engine
│
├── /Signal_Frameworks/
│   ├── 00_MASTER_INDEX.md       ← YOU ARE HERE
│   ├── Signal_01 through Signal_12 (see table below)
│
└── /Campaigns/
    └── client_[name]_[date].md  ← Generated per campaign by Process Framework
```

---

## The 12 Signal Files

| # | File | Signal | Primary Data Source | Reads from client.md |
|---|------|--------|--------------------|--------------------|
| 01 | `Signal_01_Trigger_Event_Detection.md` | Trigger Events | Crunchbase, MCA, LinkedIn | Sections 2, 4, 6-Run1 |
| 02 | `Signal_02_Hiring_Intent_Analysis.md` | Hiring Intent | LinkedIn Jobs, Naukri | Sections 2, 3, 4, 6-RunN |
| 03 | `Signal_03_Content_Narrative_Signals.md` | Content Signals | LinkedIn Posts, Twitter, Podcasts | Sections 3, 6-RunN, 10 |
| 04 | `Signal_04_Engagement_Behavior_Mining.md` | Engagement Mining | LinkedIn Post Engagement | Sections 3, 6-RunN |
| 05 | `Signal_05_Technology_Tool_Adoption.md` | Tech Adoption | BuiltWith, G2, Job Descriptions | Sections 5, 6-RunN |
| 06 | `Signal_06_Community_Event_Participation.md` | Community/Events | Eventbrite, LinkedIn Events | Sections 3, 4, 6-RunN |
| 07 | `Signal_07_News_PR_Media_Signals.md` | News/PR | Google News RSS, Industry RSS | Sections 2, 4, 6-RunN |
| 08 | `Signal_08_Pain_Expression_Vendor_Dissatisfaction.md` | Pain Expression | G2, Reddit, Twitter, LinkedIn | Sections 5, 6-RunN, 10 |
| 09 | `Signal_09_Regulatory_Institutional_Pressure.md` | Regulatory Pressure | MCA, SEBI, RBI, MeitY RSS | Sections 2, 4, 6-RunN |
| 10 | `Signal_10_Financial_Structural_Filing_Signals.md` | Filing Signals | Tofler, MCA, EDGAR, Companies House | Sections 2, 4, 6-RunN |
| 11 | `Signal_11_Timing_Seasonality_Budget_Cycles.md` | Timing (Overlay) | Budget calendars, Industry cycles | Sections 3, 4, 9 |
| 12 | `Signal_12_Network_Proximity_Warm_Path_Mapping.md` | Proximity (Always Last) | LinkedIn, CRM network data | Sections 7, 10 |

**Signal 11 note:** Not a standalone signal run. Applied as a multiplier to all scores during compilation.
**Signal 12 note:** Always runs after all other Signal Runs complete. Enriches every lead with a proximity score.

---

## How Signal Files Connect to client.md

Each Signal file has a **"Client Contextualization"** section containing a generic prompt.
The answer to that prompt — specific to each client — lives in `client.md Section 6, Signal Run N`.

```
Signal File                          client.md
──────────────────────────────────   ──────────────────────────────────────
Section: Client Contextualization    Section 6: Signal Run Configuration
"If a company were about to buy       → "Role-to-Intent Map:
[client's product], what role           'HR Manager': score 8
would they be hiring for?"              'Compliance Officer': score 9"
         ↑                                       ↑
    Universal prompt              Client-specific filled answer
    (never changes)               (generated per campaign)
```

**This means:** You never edit the Signal files for a specific client. You fill in the client.md. The Signal files are permanent reference specs.

---

## How Signal Files Connect to Working Framework

The Working Framework runs signal data collection. For each Signal Run, it:
1. Reads `client.md Section 6 → Signal Run N` for the configuration
2. References the corresponding `Signal_0X.md → Automation Architecture` section for the query logic
3. Executes the browser actions

```
Working Framework says: "Execute Signal Run 2 (Hiring Intent)"
    ↓ reads
client.md Section 6, Run 2: "Search for HR Manager + Compliance Officer, India, 50-500 employees..."
    ↓ references
Signal_02_Hiring_Intent_Analysis.md: "NLP pipeline for JD parsing, greenfield scoring..."
    ↓ executes
Browser: LinkedIn Jobs search with those specific parameters
```

---

## Signal Priority Matrix (For New Client Onboarding)

Fill this during Process Framework Q6. Copy the completed version into client.md Section 6.

| Signal | Description | Accessibility for This Client (1–5) | Relevance for This Client (1–5) | Priority Score (A×R) |
|--------|------------|-------------------------------------|--------------------------------|---------------------|
| 01 Trigger Events | Companies at inflection points | | | |
| 02 Hiring Intent | Job postings as strategic declarations | | | |
| 03 Content Signals | Buyers narrating their challenges | | | |
| 04 Engagement Mining | What buyers engage with reveals priorities | | | |
| 05 Tech Adoption | Tool changes reveal strategic shifts | | | |
| 06 Community/Events | Participation = self-selection | | | |
| 07 News/PR | Media coverage = change happening | | | |
| 08 Pain Expression | Highest intent; most time-critical | | | |
| 09 Regulatory | Non-discretionary demand | | | |
| 10 Filing Signals | Government-confirmed actions | | | |
| 11 Timing | Always active overlay | — | — | Always |
| 12 Proximity | Always runs last | — | — | Always |

**Rule:** Select the top 5–6 by Priority Score. Those become the active Signal Runs in client.md Section 6.

---

## Universal Scoring Formula

```
composite_score = Σ (signal_score × signal_weight × freshness_multiplier) × overlap_bonus

WHERE:
  signal_score         = 0–10 per individual signal (see each Signal file's Scoring Matrix)
  signal_weight        = client-specific weight from client.md Section 12
  freshness_multiplier = time decay factor (see table below)
  overlap_bonus        = multiplier for multiple signals firing on same lead (see table below)
```

---

## Freshness Decay — Universal Reference

| Signal Age | Multiplier | Note |
|-----------|-----------|------|
| 0–7 days | 1.0x | Full weight |
| 8–21 days | 0.8x | High weight |
| 22–45 days | 0.5x | Moderate weight |
| 46–90 days | 0.2x | Low weight — verify before acting |
| 90+ days | 0 | Discard or archive |

**Signal 08 exception (Pain Signals):** Decay is faster.
- 0–24 hours: 1.0x
- 1–3 days: 0.7x
- 4–7 days: 0.4x
- 7+ days: 0.1x (near-discard)

---

## Signal Overlap Bonuses

When multiple signal categories fire for the same lead or company:

| Signals Triggered | Bonus Multiplier | Action |
|------------------|-----------------|--------|
| 1 signal | 1.0x | Standard processing |
| 2 signals | 1.3x | Elevated priority |
| 3 signals | 1.7x | High-priority queue |
| 4 signals | 2.2x | Top of pipeline |
| 5+ signals | 3.0x | Immediate human review + outreach |

---

## Score-to-Action Tiers — Universal Reference

| Composite Score | Tier | Action |
|----------------|------|--------|
| 80–100 | Ultra High Intent | Immediate; phone + email + LinkedIn; senior sender |
| 60–79 | High Intent | Within 24 hours; multi-channel |
| 40–59 | Moderate Intent | Standard sequence; 48-hour window |
| 20–39 | Low-Moderate | Nurture sequence; watch for more signals |
| 0–19 | Low Intent | Archive; monthly re-evaluation |

*Client-specific thresholds can override these defaults in client.md Section 12.*

---

## Cross-Signal Integration Map

The real power is in signal combinations. Use this map to identify when multiple signals amplify each other:

| Signal Combination | What It Means | Action Priority |
|-------------------|--------------|----------------|
| S01 (Trigger) + S02 (Hiring) | Company at inflection AND actively building | Very High |
| S01 (Trigger) + S07 (News) | Same trigger caught from two sources — confirmed | Very High |
| S02 (Hiring) + S03 (Content) | Confirmed function-build AND decision-maker broadcasting the need | Very High |
| S03 (Content) + S04 (Engagement) | Creates content AND engages with same topic — obsessed with problem | High |
| S04 (Engagement) + S08 (Pain) | Double confirmation: passive AND active expression of same pain | Ultra High |
| S05 (Tech) + S02 (Hiring) | Tool adopted AND now hiring expertise — early deployment window | High |
| S07 (News) + S10 (Filing) | News + government confirmation = two independent sources | High |
| S08 (Pain) + ANY | Pain signal always elevates any combination to top tier | Ultra High |
| S09 (Regulatory) + S10 (Filing) | Regulatory pressure + company took structural action in response | Very High |
| S10 (Filing) + S01 (Trigger) | Filing IS the trigger — doubly confirmed | Very High |

---

## Technology Stack Reference (For Building)

### Data Collection Layer
| Signal | Platform | Access Method | Cost |
|--------|---------|--------------|------|
| S01 Trigger | Crunchbase | Pro API + webhooks | $99/month |
| S01 Trigger | MCA (India) | Tofler API | ~₹10–50/call |
| S01 Trigger | LinkedIn | Playwright scraping | Alt account |
| S02 Hiring | LinkedIn Jobs | Playwright scraping | Alt account |
| S02 Hiring | Naukri | Playwright scraping | Alt account |
| S03 Content | LinkedIn Posts | Playwright scraping | Alt account |
| S03 Content | Twitter/X | API v2 | $100/month Basic |
| S04 Engagement | LinkedIn Post Engagers | Phantombuster | $70/month |
| S05 Tech | BuiltWith | API | $295/month |
| S05 Tech | G2 | API (limited) + scraping | Free |
| S06 Events | Eventbrite | API | Free tier |
| S07 News | Google News | RSS (free) | Free |
| S07 News | Industry publications | RSS (free) | Free |
| S08 Pain | G2 / Capterra | Scraping | Free |
| S08 Pain | Reddit | PRAW API | Free |
| S09 Regulatory | Government RSS feeds | RSS | Free |
| S10 Filing | Tofler | API | ~₹10–50/call |
| S10 Filing | EDGAR | Official API | Free |
| S12 Proximity | Proxycurl | API | $49/month |
| All Contact | Apollo.io | API | $39/month |

### Processing Layer
```
Language:     Python (primary)
Browser:      Playwright + Chromium (controlled by Working Framework)
NLP:          spaCy + HuggingFace transformers
Queue:        Celery + Redis (for async processing)
Database:     PostgreSQL (structured) + Redis (caching)
Scheduler:    Celery Beat (daily monitoring jobs)
```

### Output Layer
```
Primary:      Google Sheets (browser-written via Working Framework)
Secondary:    Local CSV (direct file write)
Alerts:       Slack webhook (ultra-high intent leads)
CRM:          HubSpot / Salesforce (via API or manual import)
```

---

## Client Onboarding Sequence (Cross-References)

This checklist connects the Process Framework intake to the Signal Framework configuration:

- [ ] **Step 1**: Open `Frameworks/Process Framework.md` → Run the 10-question intake
- [ ] **Step 2**: Review the Analysis Engine output → Approve or adjust
- [ ] **Step 3**: Verify generated `client.md` matches `CLIENT_TEMPLATE.md` structure
- [ ] **Step 4**: Score all 12 signals using the Priority Matrix above → Select top 5–6
- [ ] **Step 5**: For each selected signal, open its `Signal_0X.md` → Read "Client Contextualization" section → Confirm client.md Section 6 answers that question correctly
- [ ] **Step 6**: Configure `client.md Section 12` scoring weights based on signal priority order
- [ ] **Step 7**: Verify `client.md Section 8` disqualification filters are complete
- [ ] **Step 8**: Open `Frameworks/Working Framework.md` → Confirm browser profile is ready for selected platforms
- [ ] **Step 9**: Run Signal Run 1 (highest priority) → Verify output before running all runs
- [ ] **Step 10**: After all runs complete, review scored output → Verify disqualification filters fired correctly

---

*This index is the navigation hub for the Signal Framework layer. For the full system connection map, always refer to `SYSTEM_ARCHITECTURE.md`. For client-specific configuration, always refer to the generated `client.md` in `/Campaigns/`.*
