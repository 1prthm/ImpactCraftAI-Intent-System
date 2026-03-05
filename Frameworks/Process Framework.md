# Process.md

## System Activation & Campaign Intelligence Intake

### The Master Control File for Every Campaign

---

## What This Document Governs

This document defines the exact process that runs every single time the outbound system is activated. No campaign runs without this process completing first. No signal detection begins without the output of this process. This is the ignition key.

The process has three stages:

1. **Intake** — The system asks you a fixed set of questions. You answer them.
2. **Analysis** — The system takes your answers and builds a deep strategic understanding of the campaign — not just repeating what you said, but reasoning about it, expanding it, and identifying things you may not have considered.
3. **Output** — The system generates a `client.md` file that becomes the single source of truth for every downstream action. The working mechanism reads from `client.md`. The 12 signal runs read from `client.md`. The scoring model reads from `client.md`. Nothing operates on assumptions — everything operates on what `client.md` says.

---

## Stage 1: The Intake — 10 Fixed Questions

These 10 questions are asked every time, for every campaign, regardless of industry, client, or objective. They are designed to extract the complete picture in the minimum number of questions. Each question has a specific purpose — it is not filler. Every question feeds directly into one or more components of the signal framework and working mechanism.

The system will present these questions to you one at a time or all at once (your preference), and you answer in natural language. Short answers are fine. Long, detailed answers are better. The more context you give, the sharper the `client.md` becomes.

---

### Question 1: The Client Identity

**"Who is the client, and what does their company do?"**

**What the system needs to understand from your answer:**
- Client's company name
- What the company does in plain language (not marketing jargon)
- The core product or service they sell
- How they make money — what is the actual transaction? (software subscription, consulting retainer, project-based fees, commission, licensing, etc.)
- How long the company has been operating
- Company size and geography (where they are based, where they operate)

**Why this matters for downstream:**
The system needs to understand the client deeply enough to reason about their market position. A 3-person startup selling AI tools has a completely different outbound strategy than a 200-person consulting firm. The business model determines the deal size, which determines how much effort per lead is justified. A client selling $500/month SaaS subscriptions cannot afford the same cost-per-lead as a client selling $50,000 consulting engagements.

**Example answer:**
> "The client is ScaleHR, a Bangalore-based HR tech company. They sell a cloud-based HRMS platform — payroll, leave management, compliance, attendance. SaaS model, monthly subscription, typical deal is 1-3 lakhs per year. They have been around for 4 years, about 60 employees, mostly serving Indian mid-market companies."

---

### Question 2: The Offering Being Sold

**"What specific product, service, or solution is this campaign promoting? What exact problem does it solve for the buyer?"**

**What the system needs to understand from your answer:**
- The specific offering being campaigned (a company may have multiple products — which one is this campaign about?)
- The exact problem this offering solves, described from the buyer's perspective, not the seller's
- What happens if the buyer does NOT solve this problem? What is the cost of inaction?
- What makes this offering different from alternatives the buyer has? (not marketing positioning — actual functional differences)
- Is this a new offering, an established offering, or a revised version of something existing?

**Why this matters for downstream:**
This directly shapes the pain expression signals (Signal 08) the system will look for. If the system knows the exact problem being solved, it can search for people complaining about that exact problem. It also shapes the content creation signals (Signal 03) — the system will search for people posting about this specific challenge. The cost of inaction helps the system understand urgency — high cost of inaction means the system should prioritize recent signals over older ones.

**Example answer:**
> "This campaign is for their compliance automation module. It automatically generates PF, ESI, and PT filings for companies. The problem is that mid-size companies (50-500 employees) are doing this manually through their CA or an internal HR person, and they keep getting hit with penalties for late or incorrect filings. If they don't fix this, they face government penalties, audit issues, and employee trust problems. The differentiator is that ScaleHR auto-updates when compliance rules change — most competitors require manual updates."

---

### Question 3: The Ideal Buyer Profile

**"Who is the exact person we are trying to reach? Describe the human being — their role, their seniority, their daily reality, what they care about, what stresses them."**

**What the system needs to understand from your answer:**
- Job title(s) of the primary decision maker
- Job title(s) of secondary influencers (people who influence the decision but don't sign the check)
- Seniority level (C-suite, VP, Director, Manager, Individual Contributor)
- What does this person's day look like? What are they responsible for?
- What metric or outcome are they measured on?
- What is their biggest professional frustration right now?
- Do they have budget authority, or do they need to convince someone above them?

**Why this matters for downstream:**
This is the single most important input for LinkedIn searches, engagement mining, and content signal detection. If the system knows the exact role and seniority, it can filter searches precisely. If it knows what stresses the buyer, it can identify pain expression signals more accurately. If it knows the buyer needs to convince a superior, the outreach messaging needs to provide ammunition (case studies, ROI data) that the buyer can forward upward.

**Example answer:**
> "Primary buyer is the HR Head or HR Director. In mid-size companies, this person manages everything — hiring, payroll, compliance, employee grievances. They are measured on employee satisfaction, audit results, and cost efficiency. Their biggest frustration is that compliance rules keep changing and they find out after a penalty. Secondary influencer is the CFO or Finance Head — they approve the budget but won't evaluate the tool themselves. They care about reducing penalties and audit risk."

---

### Question 4: The Target Company Profile

**"Describe the ideal company we are targeting. Industry, size, revenue, geography, stage, structure — everything that defines the company we want to reach."**

**What the system needs to understand from your answer:**
- Industry or industries (be specific — "technology" is too broad; "B2B SaaS companies" is better)
- Company size by employee count (ranges are fine: 50-200, 200-500, etc.)
- Company revenue or turnover range (if relevant)
- Geographic focus (specific cities, states, countries, or "anywhere")
- Company stage (startup, growth, established, enterprise)
- Company structure considerations (private vs. public, family-owned vs. VC-backed, single-entity vs. multi-subsidiary)
- Any exclusions — types of companies to explicitly avoid

**Why this matters for downstream:**
This directly configures every search filter across LinkedIn, Crunchbase, Tofler, and Google. The employee count determines LinkedIn company size filters. The geography determines location filters. The stage determines which platforms are most relevant (Crunchbase for funded startups, Tofler/MCA for established Indian companies). Exclusions prevent wasted effort — if the client says "no IT services companies, they build their own HR tools," the system needs to know that.

**Example answer:**
> "Target is Indian companies, 50 to 500 employees, in manufacturing, D2C e-commerce, healthcare, and logistics — basically non-tech industries where HR is not their core competency. Revenue above 5 crore annually. Mostly private companies, not publicly listed. Avoid IT/ITES companies — they usually build internal tools or use global platforms like Workday. Focus on Bangalore, Mumbai, Delhi NCR, Pune, Hyderabad, and Chennai."

---

### Question 5: The Competitive Landscape

**"Who are the alternatives the buyer is currently using or considering? This includes direct competitors, indirect alternatives, and the 'do nothing' option."**

**What the system needs to understand from your answer:**
- Direct competitors (companies selling a similar product/service)
- Indirect alternatives (different approach to solving the same problem — e.g., a CA firm doing manual compliance vs. compliance software)
- The "do nothing" or "do it internally" option (is the buyer's alternative to simply not buy anything and continue as they are?)
- What the buyer dislikes about current alternatives (if you know)
- What the buyer likes about current alternatives (if you know — this tells the system what your client needs to match or beat)

**Why this matters for downstream:**
This is the backbone of Signal 08 (Pain Expression). The system will search for negative reviews, complaints, and dissatisfaction signals about these specific competitors. It also feeds Signal 05 (Technology Adoption) — if the system knows the buyer might be using Competitor X's software, it can track companies switching away from Competitor X. The "do nothing" option is important because if most prospects are not using any solution at all, the outreach strategy shifts from "switch to us" to "here's why you need this in the first place."

**Example answer:**
> "Direct competitors are GreytHR, Keka, and ZingHR. Indirect alternative is the company's CA or payroll outsourcing firm handling compliance manually. Many companies in this segment are doing compliance through their CA — they don't even know automated tools exist. Common complaints about GreytHR: customer support is slow. Keka: pricing gets expensive at scale. ZingHR: UI is clunky and hard to train employees on. The biggest competitor is actually inertia — most prospects are just doing it the old way and haven't considered automation."

---

### Question 6: The Signal Priority Map

**"Based on your experience with this client's industry, which of these signal types do you think are most likely to indicate a ready buyer? Rank them or tell me which ones feel most relevant."**

The system presents the 12 signal categories as a reference:

1. Trigger Events (leadership change, funding, expansion, etc.)
2. Hiring Intent (specific roles being posted)
3. Content Creation (prospects posting about relevant challenges)
4. Engagement Behavior (prospects engaging with relevant content)
5. Technology Adoption (tool changes or new software adoption)
6. Community & Event Participation (attending relevant events)
7. News & PR (media mentions indicating change)
8. Pain Expression (complaints, negative reviews, asking for alternatives)
9. Regulatory Pressure (new compliance requirements, policy changes)
10. Financial Filings (capital changes, director changes, structural shifts)
11. Timing & Seasonality (budget cycles, industry-specific timing)
12. Network Proximity (warm paths to the prospect)

**What the system needs to understand from your answer:**
- Which 4-6 signals are most actionable for this specific campaign?
- Are there any signals that are clearly irrelevant for this industry?
- Are there any signals where you already have some data or a starting point?
- Is there a specific signal you want the system to prioritize above all others?

**Why this matters for downstream:**
The system cannot run all 12 signals with equal depth for every campaign — time and platform rate limits make that impractical. Your prioritization tells the system where to invest the most browser time and extraction effort. A campaign where regulatory pressure is the dominant signal (e.g., new labor code compliance) should spend 40% of its time on Signal 09 and Signal 01, not on technology adoption signals.

**Example answer:**
> "For this one, I think the strongest signals are: (1) Regulatory Pressure — labor compliance rules changed recently, companies are scrambling. (2) Hiring Intent — companies hiring HR Managers or Compliance Officers probably don't have systems in place. (3) Pain Expression — people complaining about GreytHR or complaining about compliance penalties. (4) Trigger Events — companies crossing 50 employees suddenly have PF/ESI obligations. (5) Engagement Behavior — HR people engaging with compliance-related content on LinkedIn. Technology adoption and financial filings are less relevant here."

---

### Question 7: The Outreach Channel & Method

**"How will we reach out to these leads? What channels and what style?"**

**What the system needs to understand from your answer:**
- Primary outreach channel: Cold email, LinkedIn message, LinkedIn connection request + message, phone call, WhatsApp, or a combination
- Outreach sequence structure: How many touchpoints? Over how many days?
- Outreach tone: Formal and professional, casual and conversational, consultative and advisory, or direct and offer-driven
- Is the outreach coming from the client's brand/team, or from your agency on behalf of the client?
- What email infrastructure is being used? (Instantly, Smartlead, Lemlist, manual Gmail, etc.)
- Is there a specific CTA (call to action)? Book a demo, schedule a call, reply for more info, attend a webinar, download a resource?

**Why this matters for downstream:**
The outreach channel determines what contact data the system needs to extract. If the channel is email, the system needs to find email addresses (via Apollo, Lusha, or email pattern detection). If the channel is LinkedIn, the system needs LinkedIn profile URLs. If the channel is phone, the system needs phone numbers. The CTA determines how the personalization notes are structured in the output — a "book a demo" CTA needs different personalization than a "reply for insights" CTA.

**Example answer:**
> "Primary channel is cold email via Instantly. Secondary is LinkedIn connection request from the client's founder's profile with a personalized note. Sequence: 3 emails over 10 days, then 1 LinkedIn touch. Tone should be consultative — not salesy, more like 'we noticed this about your company and thought this might be relevant.' CTA is to book a 15-minute call. Outreach comes from the client's founder, not from our agency."

---

### Question 8: The Disqualification Criteria

**"Who should we explicitly NOT target? What makes a lead bad even if they look good on paper?"**

**What the system needs to understand from your answer:**
- Company types to exclude (already covered partially in Q4, but this goes deeper)
- Roles to exclude (e.g., "don't target HR interns or junior recruiters")
- Companies that are already clients of the client (avoid embarrassing outreach)
- Companies that have been pitched before and said no (if you have this data)
- Companies currently in an active sales pipeline (avoid duplicate outreach)
- Any blacklisted companies or individuals
- Behavioral disqualifiers: companies showing signs of financial distress, companies in legal trouble, companies with very bad employer brand (if relevant)
- Geographic exclusions (specific cities or regions to avoid)
- Companies below a minimum digital presence threshold (if they don't have a website or LinkedIn presence, they may not be reachable or relevant)

**Why this matters for downstream:**
Disqualification criteria act as hard filters in the system. Every lead generated by every signal run passes through these filters before it reaches the output sheet. A single bad lead that turns out to be an existing client or a previously rejected prospect damages the client relationship. This question prevents that.

**Example answer:**
> "Don't target any company already using ScaleHR — I'll share that list separately. Don't target companies below 30 employees (even if they look relevant, the deal size is too small). Don't target companies in the government or public sector — their procurement process is too long. Don't target any company where the HR function is outsourced to a PEO (Professional Employer Organization) — they won't buy HR software. Avoid any company that's visibly in financial distress (layoffs, shutdowns, negative news). Also exclude any company where we already ran a campaign in the last 6 months."

---

### Question 9: The Success Metrics & Volume

**"How many leads do we need, what does a successful campaign look like, and what conversion expectations should we calibrate to?"**

**What the system needs to understand from your answer:**
- Target number of final qualified leads for this campaign
- Expected conversion rate from outreach to response
- Expected conversion rate from response to booked meeting
- Expected conversion rate from meeting to closed deal (if known)
- Deal value range (to help calibrate how much effort per lead is justified)
- Campaign timeline — when does this campaign need to start producing results?
- Is this a one-time campaign or a recurring monthly effort?
- Any volume constraints on the outreach side? (e.g., email sending limits, LinkedIn connection request limits)

**Why this matters for downstream:**
If the target is 5 booked meetings and the expected response-to-meeting rate is 30%, the system needs to produce approximately 50 outreach-ready leads (assuming a 30% response rate from high-intent leads, that is about 15 responses, of which 30% book, giving you roughly 5 meetings). This backward math determines how many leads each signal run needs to generate, which determines how deep the system goes on each platform. A campaign needing 200 leads runs very differently from a campaign needing 20.

**Example answer:**
> "We need 30-40 qualified leads for this campaign. Expecting about 15-20% response rate since these will be high-intent. From responses, about 30-40% should convert to a booked call. So we are targeting 5-8 booked meetings from this batch. Deal value is 1-2 lakhs per year, so each meeting is worth about 30-40k in pipeline. This is a monthly recurring campaign — we will run this process once a month with fresh signals. Email sending limit is 50 emails per day across 3 sending accounts."

---

### Question 10: The Personalization Anchors

**"What topics, events, pain points, or contexts should we reference in the outreach to make it feel relevant and personal? What would make the prospect think 'this person actually understands my situation'?"**

**What the system needs to understand from your answer:**
- Industry-specific pain points that resonate emotionally (not just logically) with the buyer
- Recent industry events, news, or changes that are top-of-mind for the target audience right now
- Common objections or hesitations the buyer has — and how to preemptively address them
- Success stories or case studies that would resonate with this audience (specific numbers, specific industries, specific outcomes)
- Language and terminology the buyer uses — how do they describe their own problem? (This is often different from how the seller describes the solution)
- Cultural or regional nuances (if targeting specific geographies, are there local references or sensitivities to consider?)
- What the buyer is likely proud of, and how to acknowledge it (people respond to outreach that respects their competence, not just highlights their problems)

**Why this matters for downstream:**
This is the final layer that transforms raw lead data into effective outreach. The system's personalization notes in the output sheet are built from two sources: (a) the specific signal data collected about each lead (what they posted, what they engaged with, what trigger event occurred at their company) and (b) these broader personalization anchors that apply to the entire target audience. The combination of individual-level data and audience-level context produces outreach that feels like it was written by someone who deeply understands the prospect's world.

**Example answer:**
> "The biggest emotional pain point is the fear of penalties — HR heads lose sleep over getting a show-cause notice from PF or ESI authorities. Reference the recent PF rule changes that happened in January — everyone in HR is talking about it. Common objection is 'we already have a CA handling this' — counter with 'your CA files, but does your CA alert you before a deadline or auto-update when rules change?' We have a case study of a 200-person manufacturing company in Pune that reduced compliance penalties by 90% in 6 months — this resonates strongly. Use language like 'statutory compliance' and 'filing deadlines' — that is how HR people talk about this, not 'compliance automation.' Also, acknowledge that HR heads in mid-size companies are overworked and wearing many hats — they appreciate being seen as someone doing a hard job, not someone doing a bad job."

---

## Stage 2: The Analysis Engine

After all 10 questions are answered, the system does not immediately jump to lead generation. It first performs a deep analysis of your answers to build a comprehensive campaign intelligence picture. This analysis is what separates a smart system from a dumb automation.

### What the Analysis Engine Does

**Cross-Reference Analysis:**
The system cross-references your answers across all 10 questions to find implicit insights you may not have stated explicitly. For example:
- If Q4 says "target companies crossing 50 employees" and Q2 says "the product solves PF/ESI compliance," the system infers that the trigger event is the PF/ESI registration threshold — companies crossing 20 employees must register for PF, those crossing 10 for ESI. This becomes a precise trigger event to detect.
- If Q5 says "biggest competitor is inertia" and Q7 says "outreach tone should be consultative," the system infers that the outreach should educate, not sell — the prospect does not know they have a problem, so the message must create awareness before pitching a solution.

**Signal Strategy Generation:**
For each of the prioritized signal categories from Q6, the system generates the specific implementation plan:
- Exact search queries to run on each platform
- Exact keywords to monitor for content and engagement signals
- Exact competitor products to monitor for pain expression signals
- Exact job titles to search for hiring intent signals
- Exact regulatory bodies and filings to monitor for regulatory signals
- Exact timing windows to align outreach with budget cycles

**Buyer Psychology Mapping:**
The system builds a psychological profile of the buyer persona from Q3 and Q10:
- What motivates them (career safety, efficiency, recognition)
- What scares them (penalties, audit failures, looking incompetent)
- What language triggers positive attention
- What language triggers defensive reactions
- What their decision-making process looks like (solo decision, committee, needs approval)

**Outreach Angle Generation:**
The system generates 3-5 distinct outreach angles that can be A/B tested:
- Each angle is rooted in a different pain point or motivation
- Each angle references a different signal type as the personalization hook
- Each angle uses a different CTA intensity (soft ask vs. direct ask)

**Disqualification Filter Configuration:**
The system converts Q8 answers into hard-coded filters:
- Company exclusion list (existing clients, previous rejections, blacklisted)
- Role exclusion rules (minimum seniority, excluded titles)
- Company attribute exclusions (minimum size, excluded industries, excluded geographies)
- Behavioral exclusion triggers (financial distress indicators, negative news patterns)

### Analysis Output Format

The analysis is not just stored internally — it is presented to you for review before proceeding. The system shows you:

1. **Campaign Summary** — a 3-4 sentence summary of what this campaign is about
2. **Buyer Profile Summary** — who we are targeting and why they would buy
3. **Signal Strategy** — which signals we are prioritizing and what exactly we are searching for
4. **Outreach Strategy** — the angles, tone, and sequence structure
5. **Filters & Exclusions** — what is being excluded and why
6. **Volume Plan** — how many leads each signal run needs to produce to meet the target
7. **Risk Factors** — anything the system identified as a potential problem (e.g., very narrow target market, high competition for the same audience, timing misalignment with budget cycles)

You review this analysis. If something is wrong or missing, you correct it. Once you approve, the system generates `client.md`.

---

## Stage 3: The Output — client.md Generation

The `client.md` file is the single source of truth for the entire campaign. Every downstream process reads from this file. It is structured specifically for machine consumption — the working mechanism and signal runs parse it directly.

### client.md Structure

```markdown
# Client Brief: [Client Company Name]
## Campaign: [Campaign Name / Identifier]
## Generated: [Date and Time]
## Status: [Active / Paused / Completed]

---

## 1. Client Identity
- Company Name: [...]
- Industry: [...]
- Business Model: [...]
- Company Size: [...]
- Geography: [...]
- Years in Operation: [...]

## 2. Campaign Offering
- Product/Service: [...]
- Problem Solved: [...]
- Cost of Inaction: [...]
- Key Differentiator: [...]
- Offering Maturity: [New / Established / Revised]

## 3. Buyer Persona — Primary
- Title(s): [...]
- Seniority: [...]
- Daily Reality: [...]
- Measured On: [...]
- Core Frustration: [...]
- Budget Authority: [Yes / Needs Approval]

## 3b. Buyer Persona — Secondary (Influencer)
- Title(s): [...]
- Role in Decision: [...]
- What They Care About: [...]

## 4. Target Company Profile
- Industries: [...]
- Employee Range: [...]
- Revenue Range: [...]
- Geography: [...]
- Stage: [...]
- Structure: [...]
- Exclusions: [...]

## 5. Competitive Landscape
- Direct Competitors: [...]
- Indirect Alternatives: [...]
- "Do Nothing" Option: [...]
- Known Competitor Weaknesses: [...]
- Known Competitor Strengths: [...]

## 6. Signal Priority Map
- Priority 1: [Signal Category] — [Specific Implementation]
- Priority 2: [Signal Category] — [Specific Implementation]
- Priority 3: [Signal Category] — [Specific Implementation]
- Priority 4: [Signal Category] — [Specific Implementation]
- Priority 5: [Signal Category] — [Specific Implementation]
- Deprioritized: [Signal Categories not relevant]

## 7. Outreach Configuration
- Primary Channel: [...]
- Secondary Channel: [...]
- Sequence: [...]
- Tone: [...]
- Sender Identity: [...]
- CTA: [...]
- Tool: [...]

## 8. Disqualification Filters
- Company Exclusion List: [file path or inline list]
- Role Exclusions: [...]
- Attribute Exclusions: [...]
- Behavioral Exclusions: [...]
- Recency Exclusion: [No re-targeting within X months]

## 9. Volume & Metrics
- Target Qualified Leads: [...]
- Expected Response Rate: [...]
- Expected Meeting Rate: [...]
- Target Meetings: [...]
- Deal Value Range: [...]
- Campaign Type: [One-time / Recurring Monthly]
- Sending Limits: [...]

## 10. Personalization Anchors
- Emotional Pain Points: [...]
- Recent Industry Events: [...]
- Common Objections & Counters: [...]
- Case Studies: [...]
- Buyer's Language: [...]
- Cultural Nuances: [...]
- Acknowledgment Points: [...]

---

## Signal Run Configuration (Auto-Generated)

### Signal Run 1: [Priority Signal Name]
- Platform(s): [...]
- Search Queries: [...]
- Filters: [...]
- Keywords to Detect: [...]
- Output Fields: [...]
- Max Time Allocation: [...]

### Signal Run 2: [Priority Signal Name]
- Platform(s): [...]
- Search Queries: [...]
- Filters: [...]
- Keywords to Detect: [...]
- Output Fields: [...]
- Max Time Allocation: [...]

[... repeated for each prioritized signal ...]

---

## Outreach Angles (Auto-Generated)

### Angle A: [Name]
- Hook: [...]
- Pain Point Referenced: [...]
- Signal Personalization: [...]
- CTA: [...]

### Angle B: [Name]
- Hook: [...]
- Pain Point Referenced: [...]
- Signal Personalization: [...]
- CTA: [...]

### Angle C: [Name]
- Hook: [...]
- Pain Point Referenced: [...]
- Signal Personalization: [...]
- CTA: [...]

---

## Scoring Configuration

### Signal Weights for This Campaign
| Signal Category | Weight |
|----------------|--------|
| [Priority 1] | [1.5-2.0] |
| [Priority 2] | [1.3-1.5] |
| [Priority 3] | [1.0-1.3] |
| [Priority 4] | [0.8-1.0] |
| [Priority 5] | [0.5-0.8] |

### Score Thresholds
- Ultra High Intent: [X]+ 
- High Intent: [X-Y]
- Moderate Intent: [X-Y]
- Low-Moderate: [X-Y]
- Discard Below: [X]
```

---

## The Complete System Flow

Here is the entire process from the moment you activate the system to the moment leads are in your hands, showing how `process.md`, the 10 questions, `client.md`, the signal framework, and the working mechanism all connect:

```
STEP 1: ACTIVATION
━━━━━━━━━━━━━━━━━━
You open Claude Code and say: "Activate outbound system for a new campaign."

         │
         ▼

STEP 2: INTAKE (This Document — Process.md)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
System presents 10 fixed questions.
You answer each question.
System confirms all answers received.

         │
         ▼

STEP 3: ANALYSIS ENGINE
━━━━━━━━━━━━━━━━━━━━━━━
System cross-references all 10 answers.
System generates signal strategy, buyer psychology map,
outreach angles, filters, and volume plan.
System presents the analysis to you for review.
You approve or request changes.

         │
         ▼

STEP 4: CLIENT.MD GENERATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
System generates the complete client.md file.
File is saved locally on your machine.
This file becomes the single source of truth.

         │
         ▼

STEP 5: SIGNAL FRAMEWORK ACTIVATION (Framework.md)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
System reads the Signal Priority Map from client.md.
System configures each signal run with specific queries,
filters, keywords, and platforms from client.md.
System prepares the execution sequence.

         │
         ▼

STEP 6: WORKING MECHANISM EXECUTION (Working-Mechanism.md)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
System launches the browser with saved profile.
System executes each signal run sequentially:
  → Signal Run 1 (highest priority signal)
  → Signal Run 2
  → Signal Run 3
  → Signal Run 4
  → Signal Run 5
  → Network Proximity Mapping (Signal 12 always runs last)
Each run writes to temporary files.

         │
         ▼

STEP 7: DATA COMPILATION & SCORING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
System reads all temporary files.
System de-duplicates leads.
System applies disqualification filters from client.md.
System calculates composite intent scores using
weights from client.md scoring configuration.
System classifies leads into intent tiers.

         │
         ▼

STEP 8: OUTPUT GENERATION
━━━━━━━━━━━━━━━━━━━━━━━━━
System writes the final lead list to Google Sheet or CSV.
Each lead includes:
  - Contact details
  - Company details
  - All signal data (which signals fired, what was detected)
  - Composite score and tier
  - Proximity path
  - Personalization notes (specific to this lead)
  - Recommended outreach angle (from client.md angles)

         │
         ▼

STEP 9: YOUR REVIEW
━━━━━━━━━━━━━━━━━━━
You review the output sheet.
You verify top-tier leads.
You make final go/no-go on each lead.

         │
         ▼

STEP 10: CAMPAIGN LAUNCH
━━━━━━━━━━━━━━━━━━━━━━━━
You feed verified leads into your campaign tool.
Outreach sequences begin.
Responses are tracked.
Results feed back into the next campaign cycle.
```

---

## File Dependency Map

```
process.md (this file)
    │
    │   Governs the intake and analysis process
    │   Defines the 10 questions and analysis engine
    │
    ▼
client.md (generated per campaign)
    │
    │   Contains all campaign intelligence
    │   Read by both downstream systems
    │
    ├──────────────────────────┐
    │                          │
    ▼                          ▼
framework.md               working-mechanism.md
(Signal Framework)          (Browser Automation)
    │                          │
    │  Defines WHAT signals    │  Defines HOW the browser
    │  to detect and how to    │  collects data from each
    │  score them              │  platform
    │                          │
    └──────────┬───────────────┘
               │
               ▼
        OUTPUT: Google Sheet / CSV
        (Final scored lead list)
```

---

## Rules for the System

1. **Never skip the intake.** Even if you think you know the client well, answer all 10 questions every time. Different campaigns for the same client may have different targets, signals, and objectives.

2. **Never modify client.md manually during a campaign run.** If you need to change something, stop the run, update the answers through the intake process, regenerate client.md, and restart.

3. **Always review the analysis before approving client.md generation.** The analysis step is your last chance to catch errors or misalignments before the automation runs.

4. **One client.md per campaign.** If a client has two different offerings being campaigned simultaneously, each one gets its own intake, its own analysis, and its own client.md.

5. **Archive completed client.md files.** After a campaign is complete, move the client.md to an archive folder with the date. This builds a historical record of all campaigns run, which becomes valuable for pattern recognition over time.

6. **The 10 questions do not change.** They are fixed because they are designed to extract a complete picture regardless of industry or context. What changes is your answers — and the system's analysis adapts to whatever you provide.

---

*This process is the starting point of every campaign. Nothing runs without it. The discipline of answering these 10 questions every time ensures that no campaign launches on assumptions, and every signal run operates on verified, structured intelligence.*
