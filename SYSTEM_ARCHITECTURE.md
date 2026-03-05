# System Architecture — Signal-Based Outbound System
## The Complete Connection Map: How Every File Talks to Every Other File

---

## The One-Sentence Summary

**Process Framework asks 10 questions → answers generate client.md → client.md configures the Signal Frameworks → Signal Frameworks instruct the Working Framework on what to look for → Working Framework runs the browser → output is a scored lead list.**

---

## File Registry — Every File, Its Role, and What It Connects To

```
/Outbound/
│
├── SYSTEM_ARCHITECTURE.md          ← YOU ARE HERE. The master map.
│
├── /Frameworks/
│   ├── Process Framework.md        ← ENTRY POINT. 10 questions → client.md
│   ├── Outbound Framework.md       ← THEORY LAYER. Universal signal definitions
│   └── Working Framework.md        ← EXECUTION LAYER. Browser automation engine
│
├── /Signal_Frameworks/
│   ├── 00_MASTER_INDEX.md          ← SIGNAL INDEX. Scoring, overlap bonuses, tech stack
│   ├── Signal_01_Trigger_Event_Detection.md
│   ├── Signal_02_Hiring_Intent_Analysis.md
│   ├── Signal_03_Content_Narrative_Signals.md
│   ├── Signal_04_Engagement_Behavior_Mining.md
│   ├── Signal_05_Technology_Tool_Adoption.md
│   ├── Signal_06_Community_Event_Participation.md
│   ├── Signal_07_News_PR_Media_Signals.md
│   ├── Signal_08_Pain_Expression_Vendor_Dissatisfaction.md
│   ├── Signal_09_Regulatory_Institutional_Pressure.md
│   ├── Signal_10_Financial_Structural_Filing_Signals.md
│   ├── Signal_11_Timing_Seasonality_Budget_Cycles.md
│   └── Signal_12_Network_Proximity_Warm_Path_Mapping.md
│
└── /Campaigns/                     ← GENERATED AT RUNTIME (not pre-existing)
    └── client_[name]_[date].md     ← OUTPUT OF PROCESS FRAMEWORK. Per-campaign config.
```

---

## Layer Architecture — Three Layers, One Flow

```
╔══════════════════════════════════════════════════════════════════╗
║  LAYER 1: THEORY LAYER                                           ║
║  What signals exist universally, how they work, why they work    ║
║                                                                   ║
║  Files:  Outbound Framework.md                                   ║
║          Signal_01 through Signal_12 (the deep-dive specs)       ║
║                                                                   ║
║  Purpose: Never changes. Permanent reference. No client data.    ║
╠══════════════════════════════════════════════════════════════════╣
║  LAYER 2: CONFIGURATION LAYER                                    ║
║  What this specific client needs from those universal signals    ║
║                                                                   ║
║  Files:  Process Framework.md (creates it)                       ║
║          client.md (the output — one per campaign)               ║
║                                                                   ║
║  Purpose: Created fresh for every campaign. Client-specific.     ║
╠══════════════════════════════════════════════════════════════════╣
║  LAYER 3: EXECUTION LAYER                                        ║
║  How the browser actually goes and collects the configured data  ║
║                                                                   ║
║  Files:  Working Framework.md                                    ║
║                                                                   ║
║  Purpose: Reads from client.md, executes browser runs,           ║
║           produces the scored lead output.                        ║
╚══════════════════════════════════════════════════════════════════╝
```

---

## The Data Flow — What Each File Reads and Writes

### File: `Process Framework.md`
- **Reads from**: Nothing. It is the starting point.
- **Writes to**: `client.md` (generates it from the 10 answers)
- **References for context**: `Outbound Framework.md` (to present the 12 signal categories in Q6)
- **Passes to**: `client.md` which then feeds both the Signal Frameworks and Working Framework

### File: `Outbound Framework.md`
- **Reads from**: Nothing. It is permanent reference.
- **Writes to**: Nothing.
- **Referenced by**: `Process Framework.md` (Q6 uses the 12 category list), all 12 Signal files (expand on each category), `00_MASTER_INDEX.md`
- **Relationship to Signal Files**: The Outbound Framework is the summary layer. Each Signal_0X file is the deep implementation spec for one category.

### File: `client.md` (generated per campaign)
- **Reads from**: Nothing. It is the output of Process Framework.
- **Writes to**: Nothing directly. It IS the configuration document.
- **Read by**: Working Framework (for execution config), all activated Signal files (for their specific context)
- **Contains**: Everything the system needs to know about this campaign — see `CLIENT_TEMPLATE.md` for full structure.

### File: `Working Framework.md`
- **Reads from**: `client.md` — specifically:
  - Section 6 (Signal Priority Map) → determines which Signal Runs to execute and in what order
  - Section 4 (Target Company Profile) → populates LinkedIn/Crunchbase/Tofler search filters
  - Section 3 (Buyer Persona) → populates role and seniority filters
  - Section 8 (Disqualification Filters) → applied during data compilation
  - Section 9 (Volume & Metrics) → determines depth of each signal run
  - Section 10 (Personalization Anchors) → populates the "Personalization Notes" column in output
  - Scoring Configuration section → drives composite score calculation
- **References**: The relevant Signal_0X files for the query logic of each Signal Run
- **Writes to**: Output Google Sheet / CSV (the final scored lead list)

### File: `Signal_01` through `Signal_12`
- **Reads from**: `client.md` — each signal file reads specific fields (mapped below)
- **Referenced by**: Working Framework (for query construction during execution)
- **Contains**: The permanent spec for how each signal works + client-configurable sections
- **Important distinction**: These files are reference specs. The actual configured version for each campaign lives in `client.md` Section 6 (Signal Run Configuration).

### File: `00_MASTER_INDEX.md`
- **Reads from**: Nothing. It is a navigation and reference document.
- **References**: All 12 Signal files, `Outbound Framework.md`, Process Framework (for onboarding checklist)
- **Purpose**: Quick-reference scoring tables, overlap bonuses, tech stack, onboarding checklist

---

## The Exact Connection: 10 Questions → client.md Fields → Signal Files

This table is the core of the connection. Each question feeds specific client.md fields, which in turn configure specific signal runs.

| Question | client.md Section | Signal Files That Read It |
|---------|------------------|--------------------------|
| Q1: Client Identity | Section 1 | All signals (base context) |
| Q2: Offering & Problem | Section 2 | S01, S02, S03, S07, S08, S09 |
| Q3: Buyer Persona | Section 3 | S02, S03, S04, S06, S11, S12 |
| Q4: Target Company Profile | Section 4 | S01, S02, S06, S09, S10, S11 |
| Q5: Competitive Landscape | Section 5 | S05, S08 |
| Q6: Signal Priority Map | Section 6 | ALL — this section IS the activation switch |
| Q7: Outreach Channel & Method | Section 7 | S12 (proximity path format depends on channel) |
| Q8: Disqualification Criteria | Section 8 | Working Framework (filter layer) |
| Q9: Volume & Metrics | Section 9 | Working Framework (determines run depth) |
| Q10: Personalization Anchors | Section 10 | S03, S04, S08, S12 |

---

## The Exact Connection: client.md Fields → Signal Runs

Each Signal file has a "Client Contextualization" section. The client.md Section 6 (Signal Run Configuration) is the filled-in version of those prompts. This is how they connect:

### Signal 01 — Trigger Event Detection
**Reads from client.md:**
- Section 2: Offering → to know what problem the trigger must precede
- Section 4: Target Company Profile → to filter trigger events by company type
- Section 6, Signal Run 1: Specific trigger types to monitor (leadership, funding, expansion, etc.)
**Working Framework Signal Run:** Uses client.md S6/Run-1 to configure Crunchbase + LinkedIn + Tofler searches

### Signal 02 — Hiring Intent Analysis
**Reads from client.md:**
- Section 2: Offering → to build role-to-intent map
- Section 3: Buyer Persona → the seniority/title of the person hiring signals indicate
- Section 4: Target Company Profile → company size/industry filter
- Section 6, Signal Run N: Specific job titles and JD keywords to search
**Working Framework Signal Run:** Uses client.md S6/Run-N to configure LinkedIn Jobs + Naukri searches

### Signal 03 — Content Narrative Signals
**Reads from client.md:**
- Section 3: Buyer Persona → whose content to monitor (the role that creates content)
- Section 10: Personalization Anchors → the "Buyer's Language" field = exact keywords to search for
- Section 6, Signal Run N: Pain keywords, aspiration keywords, milestone keywords
**Working Framework Signal Run:** Uses keywords from client.md to run LinkedIn Posts + Twitter searches

### Signal 04 — Engagement Behavior Mining
**Reads from client.md:**
- Section 3: Buyer Persona → ICP filter for engagers
- Section 6, Signal Run N: Hub account list (built from Q3 — who does this buyer follow?)
**Working Framework Signal Run:** Uses hub list from client.md to monitor specific account engagements

### Signal 05 — Technology & Tool Adoption
**Reads from client.md:**
- Section 5: Competitive Landscape → which tools the buyer is currently using (indirect alternatives)
- Section 6, Signal Run N: Tool-to-intent map (which tool adoption = buying signal for this client)
**Working Framework Signal Run:** Uses tool list from client.md to configure BuiltWith + G2 scans

### Signal 06 — Community & Event Participation
**Reads from client.md:**
- Section 3: Buyer Persona → which communities this buyer participates in
- Section 4: Target Company Profile → geography determines which events are relevant
- Section 6, Signal Run N: Specific event list and community list
**Working Framework Signal Run:** Uses event/community list from client.md to scrape attendee data

### Signal 07 — News, PR & Media Signals
**Reads from client.md:**
- Section 2: Offering → what type of news indicates a company needs this
- Section 4: Target Company Profile → geography determines which publications to monitor
- Section 6, Signal Run N: High-intent news keywords + publication list
**Working Framework Signal Run:** Uses keywords from client.md for RSS feed monitoring + Google News

### Signal 08 — Pain Expression & Vendor Dissatisfaction
**Reads from client.md:**
- Section 5: Competitive Landscape → which competitors' negative reviews to mine
- Section 10: Personalization Anchors → the "Buyer's Language" field = exact complaint keywords
- Section 6, Signal Run N: Pain keywords + competitor list for monitoring
**Working Framework Signal Run:** Uses competitor list + pain keywords from client.md for G2, Reddit, LinkedIn scans

### Signal 09 — Regulatory & Institutional Pressure
**Reads from client.md:**
- Section 2: Offering → which regulations this offering helps companies comply with
- Section 4: Target Company Profile → industry determines which regulatory bodies are relevant
- Section 6, Signal Run N: Regulatory watchlist (specific bodies + keywords)
**Working Framework Signal Run:** Uses regulatory body list from client.md for RSS + portal monitoring

### Signal 10 — Financial & Structural Filing Signals
**Reads from client.md:**
- Section 2: Offering → which filing events precede the need for this offering
- Section 4: Target Company Profile → geography determines which registry to monitor (MCA/EDGAR/CH)
- Section 6, Signal Run N: Filing signal map (which filing type = which buying intent)
**Working Framework Signal Run:** Uses filing signal map from client.md for Tofler + Zauba + EDGAR scans

### Signal 11 — Timing, Seasonality & Budget Cycles
**Reads from client.md:**
- Section 3: Buyer Persona → role determines timing windows (CFO timing vs. CMO timing)
- Section 4: Target Company Profile → industry determines seasonal patterns
- Section 9: Volume & Metrics → campaign timeline determines which window we are in
**Role in system:** Applied as a multiplier to all other signal scores. Not a standalone signal run.

### Signal 12 — Network Proximity & Warm Path Mapping
**Reads from client.md:**
- Section 7: Outreach Channel → determines which proximity path is most useful (email vs. LinkedIn)
- Section 10: Personalization Anchors → shared context types to look for
**Role in system:** Always runs LAST, after all other signal runs. Enriches every lead with a proximity score.

---

## The Working Framework Signal Run Mapping

The Working Framework describes "Signal Run 1" through "Signal Run 6" as examples. In reality, the number of signal runs depends on client.md Section 6. Here is how to map them:

```
client.md Section 6 → Signal Priority Map
├── Priority 1 Signal → Signal Run 1 in Working Framework
├── Priority 2 Signal → Signal Run 2 in Working Framework
├── Priority 3 Signal → Signal Run 3 in Working Framework
├── Priority 4 Signal → Signal Run 4 in Working Framework
├── Priority 5 Signal → Signal Run 5 in Working Framework
├── Priority 6 Signal (optional) → Signal Run 6 in Working Framework
├── Signal 11 (Timing) → NOT a separate run. Applied as multiplier in compilation phase.
└── Signal 12 (Proximity) → ALWAYS Signal Run Last. Runs after all others.
```

**When the Working Framework executes a Signal Run, it:**
1. Opens `client.md` → reads Section 6 → finds the Run's platform, search queries, filters, keywords
2. Opens the corresponding `Signal_0X.md` → reads the Automation Architecture section for the query logic
3. Executes the browser actions as described in the Working Framework
4. Writes to a temporary output file tagged with the signal type

---

## How client.md Section 6 Connects to Signal Files (Detail)

The Signal Run Configuration block in client.md Section 6 is directly structured from each Signal file's "Automation Logic" section. The connection is:

```
Signal File: "Automation Logic" pseudocode
         ↓  (filled in with client-specific values)
client.md Section 6: Signal Run Configuration
         ↓  (read by)
Working Framework: browser execution
```

Example for Signal 02 (Hiring Intent):

```
Signal_02 defines this universal logic:
    DEFINE role_intent_map FOR each client:
        { "Head of Marketing": { intent: "building_function", score: 9 } }

client.md Section 6 contains:
    Signal Run 2: Hiring Intent
    - Platforms: LinkedIn Jobs, Naukri
    - Role-to-Intent Map:
      "HR Manager": score 8 (building HR function)
      "Compliance Officer": score 9 (regulatory gap)
      "Payroll Specialist": score 9 (manual process pain)
    - JD Keywords: "PF compliance," "ESI filing," "statutory compliance," "from scratch"
    - Greenfield Keywords: "first HR hire," "build HR function," "set up payroll"

Working Framework reads client.md Section 6, Signal Run 2:
    → Navigates to LinkedIn Jobs
    → Searches "HR Manager" + "Compliance Officer" in India, 50-500 employees
    → Clicks each result, scans description for JD keywords from client.md
    → Scores by matching keywords against intent map from client.md
    → Writes to temp file
```

---

## The Scoring Connection

The composite scoring model in `00_MASTER_INDEX.md` is the universal formula. The client-specific weights live in `client.md` Scoring Configuration section. The Working Framework applies those weights during compilation.

```
00_MASTER_INDEX.md:
    composite_score = Σ (signal_score × signal_weight × freshness_multiplier)
                      + overlap_bonus

client.md Scoring Configuration:
    Signal Weights for This Campaign:
    | Signal 09 (Regulatory) | 2.0  |  ← highest priority for this client
    | Signal 01 (Trigger)    | 1.5  |
    | Signal 02 (Hiring)     | 1.3  |
    | Signal 08 (Pain)       | 1.2  |
    | Signal 04 (Engagement) | 1.0  |

Working Framework compilation phase:
    Reads weights from client.md → applies to each signal score collected
    Applies freshness multiplier (from Signal file freshness tables)
    Applies overlap bonus (from 00_MASTER_INDEX.md)
    Calculates final composite score
    Routes to tier based on thresholds from client.md
```

---

## The Outreach Connection

Signal files define outreach templates by signal type. client.md defines outreach angles (A/B/C). Working Framework populates personalization notes per lead. The output sheet contains the recommended angle + lead-specific signal data. The human assembles the final message.

```
Signal_0X.md → Template library (generic, signal-type templates)
client.md Section: Outreach Angles → client-specific angles (generated in analysis stage)
Output Sheet: Personalization Notes column → lead-specific signal data for this exact person
    ↓
Human assembles: [Angle A/B/C hook] + [lead-specific signal detail] = final message
```

---

## What Is Still Missing (Not Yet Built, But Connected Here)

This architecture is fully designed. The following artifacts need to be created at runtime:

1. **`/Campaigns/client_[name]_[date].md`** — Generated by Process Framework after intake. Template lives in `CLIENT_TEMPLATE.md`.
2. **Temporary signal run files** — Written by Working Framework during execution. Deleted after compilation.
3. **Output Google Sheet / CSV** — Final artifact. Written by Working Framework after compilation.

The `CLIENT_TEMPLATE.md` file (at the Outbound root) is the template for #1. It exists as a reference — the actual client.md is generated from it during the Process Framework Stage 3.

---

## Quick Reference: Which File to Open For What Purpose

| I want to... | Open this file |
|-------------|---------------|
| Start a new campaign | `Frameworks/Process Framework.md` |
| Understand how signals work universally | `Frameworks/Outbound Framework.md` |
| Understand a specific signal in depth | `Signal_Frameworks/Signal_0X_*.md` |
| See how the browser executes signal runs | `Frameworks/Working Framework.md` |
| See scoring formulas and overlap bonuses | `Signal_Frameworks/00_MASTER_INDEX.md` |
| See the full system connection map | This file (`SYSTEM_ARCHITECTURE.md`) |
| See what client.md looks like | `CLIENT_TEMPLATE.md` |
| See an active campaign configuration | `Campaigns/client_[name]_[date].md` |

---

*This file is the permanent architecture reference. It does not change when campaigns change. It changes only when the system architecture itself evolves.*
