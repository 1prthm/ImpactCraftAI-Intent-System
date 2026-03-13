# Outbound System — Claude Code Instructions

## What This System Is

Signal-based outbound lead generation system. Clone this repo, create a campaign file for your client, and run the full pipeline: detect buying intent through 12 signal categories, score leads with composite scoring (freshness decay + overlap bonuses), generate personalized outreach messages, and export prioritized prospect lists.

## Quick Start (New Client)

1. Clone the repo and run `cd pipeline && npm install`
2. Copy `.env.example` to `.env` and fill in your API keys
3. Run `/outbound:plan` — answer 10 questions, generates your campaign file in `/Campaigns/`
4. Run `/outbound:seeds` — add competitor/influencer profiles as signal sources
5. Run `/outbound:run` — detect intent signals from seed engagement
6. Run `/outbound:review` — quality check leads
7. Run `/outbound:export` — push qualified leads to Final sheet with personalized messages

That's it. The system handles company name cleaning, geography detection, and message generation from your campaign config.

## Slash Commands

Use these to operate the system:

| Command | What It Does |
|---------|-------------|
| `/outbound:plan` | Set up a new campaign (research + 10 questions + generate client.md) |
| `/outbound:seeds` | Add and manage seed profiles |
| `/outbound:run` | Execute signal detection for the active campaign |
| `/outbound:review` | Multi-agent quality review on pipeline leads |
| `/outbound:score` | Recalculate scores with current freshness data |
| `/outbound:export` | Push results to Google Sheets, CSV, or Final sheet with personalized messages |
| `/outbound:compound` | Document campaign learnings for future use |
| `/outbound:status` | Show system status and next steps |

## Project Structure

```
/Outbound/
├── .claude-plugin/plugin.json          ← Plugin manifest (registers all commands, agents, skills)
├── CLAUDE.md                           ← This file
├── SYSTEM_ARCHITECTURE.md              ← Master connection map
├── CLIENT_TEMPLATE.md                  ← Blank campaign template
├── SIGNAL_ENGINE.md                    ← Signal theory reference
├── process.md                          ← Build process documentation
│
├── commands/outbound/                  ← Slash command definitions
│   ├── plan.md                         ← /outbound:plan
│   ├── seeds.md                        ← /outbound:seeds
│   ├── run.md                          ← /outbound:run
│   ├── review.md                       ← /outbound:review
│   ├── score.md                        ← /outbound:score
│   ├── export.md                       ← /outbound:export
│   ├── compound.md                     ← /outbound:compound
│   └── status.md                       ← /outbound:status
│
├── agents/
│   ├── signals/                        ← One agent per signal type (12 total)
│   │   ├── trigger-event.md            ← S01
│   │   ├── hiring-intent.md            ← S02
│   │   ├── content-narrative.md        ← S03
│   │   ├── engagement-behavior.md      ← S04
│   │   ├── tech-adoption.md            ← S05
│   │   ├── community-event.md          ← S06
│   │   ├── news-pr.md                  ← S07
│   │   ├── pain-expression.md          ← S08 (time-critical, fastest decay)
│   │   ├── regulatory-pressure.md      ← S09
│   │   ├── filing-signals.md           ← S10
│   │   ├── timing-overlay.md           ← S11 (multiplier, not standalone)
│   │   └── network-proximity.md        ← S12 (always runs LAST)
│   ├── review/                         ← Quality review agents (5 total)
│   │   ├── icp-validator.md
│   │   ├── signal-verifier.md
│   │   ├── vendor-filter.md
│   │   ├── duplicate-checker.md
│   │   └── personalization-reviewer.md
│   └── research/                       ← Pre-campaign research agents (4 total)
│       ├── client-researcher.md
│       ├── competitor-researcher.md
│       ├── industry-scanner.md
│       └── learnings-researcher.md
│
├── skills/                             ← Reusable automation modules
│   ├── linkedin-scrape/SKILL.md
│   ├── signal-detect/SKILL.md
│   ├── score-calculate/SKILL.md
│   ├── sheets-sync/SKILL.md
│   └── browser-session/SKILL.md
│
├── docs/campaign-learnings/            ← Compounding knowledge (grows over time)
│
├── Frameworks/                         ← Theory and process references
│   ├── Process Framework.md
│   ├── Outbound Framework.md
│   └── Working Framework.md
│
├── Signal_Frameworks/                  ← Deep signal specs (01-12)
│   ├── 00_MASTER_INDEX.md
│   └── Signal_01 through Signal_12
│
├── Campaigns/                          ← Generated campaign files
│   └── {client}_{campaign}_client.md
│
└── pipeline/                           ← Node.js backend
    ├── server.js                       ← Express API server
    ├── models/                         ← MongoDB schemas (Seed, Pipeline, PostScraped)
    ├── services/                       ← Business logic
    │   ├── campaign.js                 ← Campaign file parser
    │   ├── signals.js                  ← S03/S04/S08 detection
    │   ├── scorer.js                   ← Composite scoring engine
    │   ├── filter.js                   ← ICP matching + disqualification
    │   ├── personalizer.js             ← Message builder (company cleaning, geo pairs, intent messages)
    │   ├── linkedin.js                 ← RapidAPI LinkedIn wrapper
    │   ├── aiQualifier.js              ← GPT-4o lead qualification
    │   ├── seedScorer.js               ← Seed relevance scoring
    │   ├── googleSheets.js             ← Google Sheets sync
    │   └── logger.js                   ← SSE log broadcaster
    ├── scripts/                        ← One-off utility scripts (message updates, sheet sync)
    ├── routes/                         ← API endpoints
    └── public/                         ← Dashboard UI
```

## Key Rules

- Signal 08 (Pain) has the fastest freshness decay — contact within 24 hours
- Signal 11 (Timing) is a multiplier overlay, never a standalone run
- Signal 12 (Proximity) always runs LAST after all other signals
- 30-day cooldown on re-scraping any LinkedIn profile
- LinkedIn rate limits: 80 profile views/day, 30 search pages/day
- Campaign files live in `/Campaigns/` and must be parseable by `pipeline/services/campaign.js`
- The active campaign is tracked in `pipeline/.active_campaign`
- Always run `/outbound:compound` after completing a campaign to capture learnings

## Personalized Messaging

Messages are generated from campaign Section 12 config. The system is fully campaign-agnostic — swap the campaign file and messages adapt automatically.

**How it works:**
- `personalizer.js` reads Section 12 from the active campaign (intent line, statistic, portfolio noun, CTA, seed topics)
- Company names are auto-cleaned: strips PTY LTD, LLC, Inc, Ltd, GmbH, S.A. de C.V., Private Limited, etc.
- Geography pairs are auto-resolved from lead location (US→US/UK, UK→UK/EU, Europe→EU/UK, AU→AU/UK, UAE→UAE/UK, etc.)
- Seed topic is matched from campaign config or falls back to campaign industry
- Company used in message must be the target-industry company, not an unrelated position

**Message rules:** No em dashes, no dashes, no emojis. Always starts with "Hey {firstName},". References seed first name + content topic.

**Three Google Sheets tabs:**
- `Seeds` — seed profiles (competitors, influencers)
- `Pipeline` — all detected leads with signals and scores (no messages)
- `Final` — qualified leads only, with personalized outreach messages

## Creating a New Campaign

1. Copy `CLIENT_TEMPLATE.md` to `Campaigns/{client}_{campaign}_client.md`
2. Fill in Sections 1-11 (ICP, target companies, signals, personalization anchors)
3. Fill in Section 12 (Personalized Messaging) with your client-specific:
   - Intent line, statistic/insight, portfolio noun, company line template, CTA
   - Seed topic overrides (map each seed to their content area)
4. Run `/outbound:plan` for guided setup, or fill manually

## Running the Pipeline Server

```bash
cd pipeline
npm start        # Production
npm run dev      # Development with nodemon
```

Server runs at `http://localhost:3000`. Dashboard at root URL.

## Environment Variables (pipeline/.env)

Required:
- `MONGODB_URI` — MongoDB connection string
- `RAPIDAPI_KEY` — RapidAPI key for LinkedIn data
- `RAPIDAPI_HOST` — RapidAPI host

Optional:
- `GOOGLE_SHEET_ID` — Google Sheets sync target
- `OPENAI_API_KEY` — AI lead qualification
