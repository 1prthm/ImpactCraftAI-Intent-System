---
name: outbound:compound
description: Document campaign learnings for future use
---

# /outbound:compound — Capture Campaign Learnings

You are documenting what worked and what didn't in the current campaign so future campaigns can learn from it. This is the most important command for long-term system improvement.

## Process

### Step 1: Gather Campaign Data

1. Read the active campaign file for full configuration
2. Call `GET /api/pipeline` to get all leads
3. Call `GET /api/seeds` to get all seeds
4. Analyze the data to extract patterns

### Step 2: Analyze Performance (5 Dimensions)

Analyze each dimension and document findings:

#### 2a: Signal Effectiveness
- Which signals produced the most leads?
- Which signals produced the HIGHEST-SCORING leads?
- Which signals had the highest false positive rate?
- Recommend adjusted signal weights based on actual results
- Example: "S04 (Engagement) produced 60% of leads but only 20% of high-intent leads. S08 (Pain) produced 10% of leads but 50% of high-intent leads. Recommend increasing S08 weight from 1.0 to 2.0."

#### 2b: Seed Quality
- Which seeds generated the most pipeline leads?
- Which seeds had the best conversion ratio (leads added / engagers scraped)?
- What profile characteristics did the best seeds share?
- Example: "Seeds with relevance score > 80 generated 3x more pipeline leads than seeds scoring 70-80."

#### 2c: ICP Accuracy
- How many leads passed ICP matching but were later flagged in review?
- Were there patterns in false positives? (e.g., certain job titles that seem relevant but aren't)
- Were there patterns in false negatives? (leads rejected by ICP that actually were good)
- Suggest ICP filter adjustments

#### 2d: Query & Keyword Performance
- Which pain keywords matched the most real buyers?
- Which industry keywords produced noise vs signal?
- Were there keywords that should be added or removed?

#### 2e: Outreach Angles
- If available: which recommended angles correlate with higher-scoring leads?
- Which personalization patterns were most common for high-intent leads?

### Step 3: Write Learning File

Create a learning document at:
`docs/campaign-learnings/{campaign_id}_{date}.md`

Structure:
```markdown
# Campaign Learnings: {client_name} — {campaign_descriptor}
Date: {date}
Industry: {industry}
Buyer Persona: {persona}
Campaign Duration: {start} to {end}

## Results Summary
- Total seeds: X
- Total pipeline leads: Y
- High intent leads: Z
- Conversion rate (seeds → pipeline): X%

## Signal Effectiveness
| Signal | Leads Found | High-Intent Leads | False Positive Rate | Recommended Weight |
...

## Top Performing Seeds
...

## ICP Filter Findings
...

## Keyword Performance
### High performers: ...
### Low performers / noise: ...

## Recommendations for Similar Campaigns
1. ...
2. ...
3. ...

## Tags
industry: {industry}
persona: {buyer_persona_type}
signals_used: S03, S04, S08
```

### Step 4: Confirm and Report

Tell the user:
- What was documented
- Key findings (top 3)
- Where the learning file was saved
- "These learnings will be automatically discovered by `/outbound:plan` when setting up future campaigns in the {industry} industry."

## Why This Matters

This is the compounding loop. Without this step, Campaign #10 is the same quality as Campaign #1. With this step, every campaign makes the system smarter:
- Signal weights get tuned based on what actually works
- Seed selection improves based on what generates real leads
- ICP filters tighten based on false positive patterns
- Keyword lists refine based on real-world matching data

The more campaigns you run, the better every future campaign becomes.
