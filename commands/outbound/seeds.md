---
name: outbound:seeds
description: Add and manage seed profiles for the active campaign
---

# /outbound:seeds — Seed Profile Management

You are managing seed profiles (competitors, influencers, thought leaders) for the active campaign.

## What Seeds Are

Seeds are NOT prospects. Seeds are industry figures whose AUDIENCE contains prospects. We mine their post engagement to find people who are actively interested in topics related to our client's offering.

## Operations

### Add Seeds

When the user provides LinkedIn URLs:

1. Verify the pipeline server is running at `http://localhost:3000`
2. For each URL, call `POST /api/seeds` with `{ linkedinUrl: "<url>" }`
3. The server will:
   - Scrape the profile via RapidAPI
   - Score seed relevance (industry match, content quality, influence)
   - Save to the seed database
   - Push to Google Sheets
4. Report results: name, title, company, relevance score

### List Seeds

Call `GET /api/seeds` and display:
- Name, title, company
- Relevance score and tier
- Whether they've been enriched (engagement mined)
- Pipeline count (how many leads came from this seed)

### Find Similar Seeds

For a given seed, call `POST /api/seeds/:id/enrich/similar`:
- This finds LinkedIn profiles similar to the seed
- Only profiles with relevance score >= 70 are added as new seeds
- Report: how many new seeds were added

### Enrich Seeds (Mine Engagement)

For a given seed, call `POST /api/seeds/:id/enrich/intent`:
- This scrapes the seed's recent posts
- Collects everyone who reacted or commented
- Scores each engager on ICP match + intent signals
- Adds qualifying engagers to the pipeline
- Report: how many leads added to pipeline, how many rejected

### Bulk Enrich

When the user says "enrich all seeds" or similar:
- Get all seeds from `GET /api/seeds`
- Sort by relevance score (highest first)
- Enrich each one sequentially (to respect API rate limits)
- Report running totals

## Seed Suggestions

If the user doesn't have seed ideas, suggest based on the campaign file:
- Competitor employees (from Section 5)
- Industry thought leaders (search LinkedIn for the industry + "thought leader" or "speaker")
- Conference speakers at relevant events
- Authors of popular content about the buyer's pain points

## Rate Limits

- LinkedIn API via RapidAPI has rate limits. Space requests appropriately.
- The 30-day cooldown prevents re-scraping the same person within a month.
- If rate limits are hit, tell the user and suggest waiting before continuing.
