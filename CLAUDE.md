# Outbound System — Claude Code Instructions

## What This System Is

Signal-based outbound lead generation system. Detects buying intent through 12 signal categories, scores leads with composite scoring (freshness decay + overlap bonuses), and outputs prioritized prospect lists.

## Slash Commands

Use these to operate the system:

| Command | What It Does |
|---------|-------------|
| `/outbound:plan` | Set up a new campaign (research + 10 questions + generate client.md) |
| `/outbound:seeds` | Add and manage seed profiles |
| `/outbound:run` | Execute signal detection for the active campaign |
| `/outbound:review` | Multi-agent quality review on pipeline leads |
| `/outbound:score` | Recalculate scores with current freshness data |
| `/outbound:export` | Push results to Google Sheets or CSV |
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
    │   ├── personalizer.js             ← Personalization notes + angle recommendation
    │   ├── linkedin.js                 ← RapidAPI LinkedIn wrapper
    │   ├── aiQualifier.js              ← GPT-4o lead qualification
    │   ├── seedScorer.js               ← Seed relevance scoring
    │   ├── googleSheets.js             ← Google Sheets sync
    │   └── logger.js                   ← SSE log broadcaster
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
