---
name: outbound:plan
description: Set up a new campaign with research-backed planning
---

# /outbound:plan — Campaign Planning

You are setting up a new outbound campaign. Follow this process exactly.

## Phase 1: Gather Context

Before asking the user anything, do your own homework:

1. **Ask for the client name and website URL** — these are the only two things you need from the user upfront.

2. **Launch research agents in parallel:**
   - Use the `client-researcher` agent: Give it the website URL. It will return company identity, offering, problem solved, and industry context.
   - Use the `competitor-researcher` agent: Give it the company name and industry. It will return competitor landscape.
   - Use the `industry-scanner` agent: Give it the industry. It will return recent news, trends, and suggested signal priorities.
   - Use the `learnings-researcher` agent: Give it the industry and buyer persona type. It will return relevant learnings from past campaigns in `docs/campaign-learnings/`.

3. **Wait for all research to complete** before proceeding.

## Phase 2: Guided Intake (10 Questions)

Present the user with the 10 Process Framework questions, but pre-fill answers from research where possible. Format each question as:

```
Q1: Client Identity
[Pre-filled from research]: Company Name, what they do, their positioning
→ Confirm, adjust, or rewrite:
```

The 10 questions (reference `Frameworks/Process Framework.md` for full detail):

1. **Client Identity** — Who is the client? What do they do?
2. **Offering & Problem** — What product/service is being campaigned? What problem does it solve?
3. **Buyer Persona** — Who is the ideal buyer? Title, seniority, department, frustrations?
4. **Target Company Profile** — Industry, size, geography, exclusions?
5. **Competitive Landscape** — Direct competitors, indirect alternatives, "do nothing" option?
6. **Signal Priority Map** — Which of the 12 signals matter most? (Suggest based on industry research)
7. **Outreach Channel** — LinkedIn, email, phone? What method?
8. **Disqualification Criteria** — Who should be excluded? Role exclusions, min company size, existing clients?
9. **Volume & Metrics** — How many leads per week? Campaign timeline?
10. **Personalization Anchors** — Buyer's language, emotional pain points, case studies available?

## Phase 3: Generate Campaign File

After all 10 answers are confirmed:

1. Read `CLIENT_TEMPLATE.md` from the project root
2. Fill in all 13 sections using the confirmed answers
3. Generate a filename: `{clientname}_{campaign_descriptor}_client.md` (lowercase, underscores)
4. Write the file to the `Campaigns/` directory
5. Update `pipeline/.active_campaign` with the new filename
6. Confirm to the user: campaign file created, active campaign set

## Phase 4: Signal Weight Recommendation

Based on the research and the answers:

1. Recommend signal weights for Section 12 of the campaign file
2. If the `learnings-researcher` found relevant past campaigns, incorporate those learnings into the weight recommendations
3. Explain why you're recommending each weight
4. Let the user approve or adjust

## Important Rules

- Never skip the research phase. Even if the user wants to "just answer the questions," run the research agents first — it takes seconds and catches things humans miss.
- If the `learnings-researcher` returns relevant findings, present them prominently: "Past campaigns in [industry] found that [signal X] produced the best leads."
- The campaign file must be complete and parseable by `pipeline/services/campaign.js`. Follow the exact field naming conventions in `CLIENT_TEMPLATE.md`.
- Always set the new campaign as active after creation.
