# Signal Category 05: Technology & Tool Adoption Signals
## Complete Framework, Skill Guide & Tool-Builder Reference

---

> **SYSTEM CONNECTIONS — HOW THIS FILE FITS**
> - **Activated by:** Process Framework Q6 (Signal Priority Map) when ranked in top 5–6
> - **Configured by:** client.md Section 5 (Competitive Landscape → "Indirect Alternatives" = tools the buyer currently uses; "Direct Competitors" = tools whose abandonment signals opportunity), Section 6 Signal Run N (tool_intent_map — which tool adoption/migration/abandonment = what buying intent for this client)
> - **Executed by:** Working Framework Signal Run N → runs BuiltWith API scans on target domains; checks G2 for new reviews mentioning migrations; scans job descriptions for tool mentions; references this file's Data Sources for extraction logic
> - **Feeds into:** Working Framework data compilation → tech change detected + company matches ICP → scored entry created
> - **Full system map:** See `/Outbound/SYSTEM_ARCHITECTURE.md`

---

## 1. WHAT THIS SIGNAL IS AND WHY IT EXISTS

### Why Tools Are the Best Proxy for Strategy

Every tool a company adopts tells a story. Not just "they use software X" but: they faced problem Y, they allocated budget to solve it, they went through an evaluation process, and they made a commitment to approach Z.

Tools are expensive (in money, time, and organizational change) and companies don't adopt them casually. When a company implements Salesforce, they are saying: "We are serious about building a systematic sales process. We are investing in the infrastructure to do this at scale." When a company adopts Snowflake, they are saying: "We are becoming a data-driven organization. Data is now a strategic asset, not an afterthought."

This makes technology adoption signals extraordinarily rich: they reveal strategic intent, budget allocation, current priorities, and (crucially) the adjacent needs created by the adoption.

### The Three-Phase Technology Signal Model

Every tool creates three distinct signal windows:

**Phase 1: Pre-Adoption Research Phase** (highest signal for complementary services)
- Company is evaluating tools
- They are reading reviews, talking to vendors, attending demos
- Adjacent services needed: consulting on which tool to pick, migration planning, ROI analysis

**Phase 2: Adoption / Implementation Phase** (highest signal for implementation services)
- Company has decided; now implementing
- Most companies underestimate implementation complexity
- Adjacent services needed: implementation consulting, configuration, training, data migration, integration

**Phase 3: Maximize / Optimize Phase** (highest signal for optimization services)
- Tool is live; company wants to get more out of it
- Adjacent services needed: advanced configuration, custom development, ongoing management, training
- This phase can last years and creates recurring revenue opportunities

---

## 2. COMPLETE SIGNAL TAXONOMY

### 2.1 Adoption Signals — Company Starts Using a New Tool

**What creates the need**:
- Any new tool creates adjacent needs
- The more complex the tool, the more adjacent needs it creates
- Enterprise tools (Salesforce, SAP, Workday) create the most adjacent opportunities

**Universal Adoption → Adjacent Need Pattern**:

| Tool Adopted | Category | Primary Adjacent Need |
|-------------|---------|----------------------|
| Salesforce | CRM | Salesforce admin, implementation, customization, training, data migration |
| HubSpot | CRM/Marketing | HubSpot setup, inbound strategy, content engine, integration |
| Marketo | Marketing Automation | Campaign management, lead scoring, data hygiene |
| Snowflake | Data Warehouse | Data engineering, BI/analytics setup, data governance |
| Tableau / Looker | BI/Analytics | Dashboard design, data modeling, training |
| Workday | HRMS | HR process redesign, implementation services, training |
| SAP / Oracle ERP | ERP | ERP implementation, customization, ongoing support |
| Jira | Project Management | Agile coaching, process setup, tool administration |
| Slack | Communication | Workspace organization, integration setup, governance |
| AWS / GCP / Azure | Cloud | Cloud architecture, DevOps, security configuration |
| Kubernetes | Container Orchestration | DevOps/SRE services, cluster management |
| Stripe | Payments | Payment flow design, tax compliance, subscription management |
| Zendesk | Customer Support | Support process design, knowledge base building, reporting |
| Greenhouse / Lever | ATS | Recruiting process design, job description optimization |
| Lattice / Culture Amp | Performance Management | Goal-setting design, manager training, feedback culture |

### 2.2 Migration Signals — Company Switches From One Tool to Another

Migrations are particularly valuable because:
1. The company has clearly decided to change — receptiveness is maximum
2. Migrations take longer than expected — adjacent services need is prolonged
3. Data migration is always complex — technical services needed
4. New tools need configuration from scratch — implementation services needed

**High-Value Migration Patterns**:

| Migration | What It Signals | Adjacent Need |
|-----------|---------------|---------------|
| Salesforce → HubSpot (or vice versa) | CRM philosophy change; inbound vs. outbound balance shifting | CRM migration services, data cleanup, re-configuration |
| Excel/Google Sheets → Any dedicated tool | Moving from manual to systematized | Process redesign, tool implementation, training |
| On-premise → Cloud | Infrastructure modernization | Cloud migration consulting, DevOps setup |
| Legacy ERP → Modern ERP | Major organizational change | ERP implementation, change management |
| Mailchimp → Klaviyo/Braze | Moving from basic to sophisticated email marketing | Email program strategy, segmentation design |
| Confluence → Notion | Culture shift toward flexibility | Knowledge management redesign |
| Google Analytics → Mixpanel | Moving from web analytics to product analytics | Product analytics strategy, event taxonomy design |
| Jira → Linear | Engineering culture modernization | Engineering process redesign |

**Detecting Migrations**:
- BuiltWith "History" tab: shows when technologies were added/removed
- G2 reviews mentioning "switched from" or "replaced"
- Job descriptions: "Experience migrating from X to Y"
- LinkedIn posts: "We just moved from X to Y, here's what we learned"
- Support forum posts: "We're migrating from X, need help with Y"

### 2.3 Abandonment Signals — Company Stops Using a Tool

Abandonments signal:
1. The previous solution failed or was outgrown
2. There may be a gap now (if no replacement was adopted)
3. The company is in a re-evaluation phase

**High-Value Abandonment Patterns**:
| Abandonment | Possible Interpretation | Outreach Angle |
|------------|------------------------|----------------|
| Stopped using Salesforce | Budget constraints / CRM overhaul / disillusionment | "Are you moving to a lighter solution or going without?" |
| Stopped using an agency tool | Brought function in-house or switched agencies | "Did you find an alternative that works better?" |
| Stopped using analytics tools | Budget cut or underutilization | "We help companies get actual ROI from analytics" |
| Stopped using a security tool | Budget cut → vulnerability window | "Security gaps often emerge in transition periods" |

---

## 3. DATA SOURCES — COMPLETE REFERENCE

### 3.1 BuiltWith — The Gold Standard for Web Technology Detection

**What it detects**: Every technology running on a company's website — analytics tools, marketing automation, CDN, payment processors, JavaScript libraries, CMS, chat widgets, A/B testing tools, and more.

**Key capability**: Historical data — you can see when a technology was added or removed from a website, which reveals adoption and abandonment events.

**API Access**:
- BuiltWith API: `https://api.builtwith.com/v21/api.json?KEY={key}&LOOKUP={domain}`
- Returns: Current and historical technologies, with first_detected and last_detected dates
- Cost: $295/month for 20,000 domain lookups; Enterprise plans for higher volume

**What to Extract**: For each company's domain in the BuiltWith results, note:
- Technologies currently active (name + category + first detected date)
- Technologies recently removed — present in history but no longer active (name + category + last detected date)
- A technology added in the last 90 days = adoption signal; a technology whose last detected date is within the last 90 days but no longer present = abandonment signal

Compare current stack vs. what was there 90 days ago to surface adoptions and abandonments.

### 3.2 Slintel (now 6sense) / Bombora — Intent Data Platforms

**What they detect**: Technology adoption across the web + buyer intent signals (companies actively researching specific categories).

**Slintel/6sense API**: Returns companies currently in-market for specific technologies or categories.
- Example query: "Which companies in India are currently evaluating CRM tools?"
- Returns: List of companies showing research behavior, their current stack, and intent score.

**Bombora**: B2B intent data — tracks which companies are consuming content about specific topics across millions of B2B websites. High signal for research phase.

**Cost**: Both platforms are $15,000–$50,000/year. Consider for larger clients or as a data source to license.

### 3.3 G2 / Capterra Reviews — Migration and Adoption Evidence

G2 and Capterra reviews often explicitly state:
- "We switched from [previous tool] to [current tool]"
- "We recently implemented this and needed..."
- "After using this for 6 months, we found..."

**What to Mine from Reviews**:
- New reviews mentioning the company's migration journey
- Reviews with specific mentions of implementation challenges (adjacent service needs)
- Negative reviews (overlap with Signal 08 — pain expression)

**Extraction Method**:
- G2 has an API (limited) — `GET /v1/products/{product_id}/reviews`
- Capterra: No official API; scrape with Playwright
- Filter: reviews from last 30 days, containing keywords like "just switched," "recently implemented," "migrating from"

### 3.4 Job Descriptions as Technology Stack Indicators

Job descriptions reveal the current stack ("experience with Salesforce required") and the target stack ("we're moving to AWS"):

**What to look for in job descriptions**:
- Current stack clues: "experience with [tool] required," "proficiency in [tool] is required," "we use [tool] for," "our stack includes [tool]"
- Migration/target stack clues: "we're migrating to [tool]," "will help us implement [tool]," "we're evaluating [tool]," "we plan to adopt [tool]"

### 3.5 GitHub — Open Source Technology Adoption

**What it reveals**:
- Which open source tools a company's engineers are using
- New repositories created for specific technologies (adoption signal)
- Stars and watches on specific tool repositories

**Extraction**:
- GitHub API (free): `GET /users/{org}/repos` — lists org repositories
- Check languages, dependency files (package.json, requirements.txt), and README mentions
- Track when a company creates a new repo for a new technology = adoption signal

### 3.6 LinkedIn Company Posts and Engineer Posts

Engineers and developers often announce new tool adoptions publicly:
- "We just migrated our data warehouse to Snowflake!"
- "After 6 months of using K8s in production, here's what we learned"
- "We switched from Jira to Linear and the team loves it"

These are explicit adoption announcements that are simultaneously a signal AND a conversation starter.

---

## 4. TOOL-TO-CLIENT MAPPING — HOW TO BUILD FOR ANY CLIENT

### The Tool Mapping Framework

For every client, answer:
1. What tools do companies adopt just BEFORE they need our service?
2. What tools do companies migrate FROM that creates our opportunity?
3. What tools do companies adopt that creates ADJACENT needs we fill?
4. What tools does the company abandon that we could replace?

### Example Mappings

#### For a Salesforce Implementation Partner

| Technology Signal | Signal Type | Intent Score | What to Offer |
|------------------|------------|-------------|---------------|
| Salesforce first detected on domain | Adoption | 10 | "We specialize in Salesforce implementations — would love to help you get it set up right" |
| Salesforce detected + no admin role posting | Adoption without expertise | 9 | "You just adopted Salesforce — do you have in-house admin expertise?" |
| Salesforce detected for 6+ months | Optimization opportunity | 7 | "Most companies find ROI improves significantly after proper configuration" |
| Previous CRM removed; Salesforce added | Migration signal | 9 | "We help teams migrate data and processes to Salesforce cleanly" |

#### For a Data Engineering / Analytics Firm

| Technology Signal | Signal Type | Intent Score | What to Offer |
|------------------|------------|-------------|---------------|
| Snowflake / Databricks first detected | Adoption | 10 | "You just adopted Snowflake — the data modeling that goes on top is what unlocks the value" |
| Tableau / Looker detected without data warehouse | Visualization without foundation | 9 | "BI tools without a clean data model are frustrating — most teams hit this wall" |
| Google Analytics removed; Mixpanel added | Migration to product analytics | 8 | "Moving to product analytics requires a new approach to event taxonomy" |
| Segment adopted | Customer data platform | 8 | "Segment is powerful — the value multiplies with clean data pipelines feeding it" |
| Data stack modernization (multiple cloud tools added) | Active build | 9 | "Building a modern data stack is a multi-layer project — happy to map it out" |

#### For a DevOps / Cloud Services Firm

| Technology Signal | Signal Type | Intent Score | What to Offer |
|------------------|------------|-------------|---------------|
| AWS / GCP / Azure first detected | Cloud adoption | 9 | "Moving to cloud infrastructure needs the right architecture from day one" |
| Docker adopted without Kubernetes | Container use without orchestration | 8 | "Docker at scale usually pushes toward Kubernetes — we've helped teams make this transition" |
| Monitoring tool adopted (Datadog, New Relic) | Observability building | 7 | "Observability tools work best when the alerting strategy is well-designed" |
| On-premise tools removed | Cloud migration | 10 | "We specialize in exactly this — clean migrations with minimal downtime" |
| Multiple cloud tools adopted rapidly | Active infrastructure build | 9 | "Rapid multi-cloud adoption creates architecture complexity — worth reviewing before it becomes a problem" |

#### For a CRM / RevOps Consulting Firm

| Technology Signal | Signal Type | Intent Score | What to Offer |
|------------------|------------|-------------|---------------|
| HubSpot adopted (no agency partner) | CRM adoption without expertise | 10 | "HubSpot is powerful — what you set up in the first 90 days shapes everything" |
| Salesforce + HubSpot both detected | Stack complexity | 8 | "Two CRMs is always a sign of RevOps confusion — we help unify the stack" |
| Marketing automation adopted | Marketing ops | 8 | "Marketing automation requires clean CRM data to work — we help connect the two" |
| CRM removed (abandonment) | Evaluation mode | 9 | "CRM churn is almost always about process, not the tool — happy to share what we've seen" |

---

## 5. AUTOMATION ARCHITECTURE

### Complete System Design

```
[Technology Stack Monitoring]
    ├── BuiltWith API Scanner (weekly, per target domain)
    ├── G2/Capterra Review Monitor (daily, new review detection)
    ├── Job Description Tech Extractor (daily, from job board pipeline)
    ├── GitHub Org Monitor (weekly, new repo creation)
    └── LinkedIn Post Monitor for Tech Announcements (daily)
            |
            v
[Change Detection Engine]
    ├── Compare current stack vs. last snapshot
    ├── Detect new tools (additions)
    ├── Detect removed tools (abandonments)
    └── Classify migration (addition + removal in same category)
            |
            v
[Intent Classification]
    ├── Map detected change to client's tool_intent_map
    ├── Score relevance of change to client offering
    └── Determine signal type: adjacent_need | migration | abandonment
            |
            v
[Company Enrichment + ICP Check]
    ├── Fetch company profile
    ├── Score ICP match
    └── Identify decision-maker for this technology category
            |
            v
[Scoring + Pipeline Routing]
    ├── Calculate composite score
    ├── Apply freshness multiplier
    └── Route to appropriate outreach tier
```

### Processing Steps

For each domain with detected tech changes:
1. Check new adoptions — for each newly detected tool, look it up in the client's `tool_intent_map` (configured in client.md Section 6); if relevance ≥ 6, build a pipeline entry
2. Check abandonments — same relevance check; abandonments of competitor tools or prerequisite tools score highly
3. Detect migrations — if a tool was removed and a replacement in the same category was added, treat it as a migration signal (relevance threshold: 5+)
4. If no specific tool match in the intent map, fall back to category-level scoring

---

## 6. OUTREACH TEMPLATES BY TECHNOLOGY SIGNAL

### Template 01: New Tool Adoption — First CRM

**Trigger**: Company just adopted HubSpot (first CRM detected on their domain)

**Subject**: "{company} just adopted HubSpot — one thing worth getting right early"

```
Hi {first_name},

I noticed {company} recently started using HubSpot.

The first 90 days of CRM implementation determines whether it becomes the system of record your team actually uses or an expensive data graveyard. The most common issues at this stage are: [3 specific issues].

We've implemented HubSpot for {N} companies at {company}'s size and stage. Happy to share a quick checklist of what to prioritize (and what to avoid) in the early days.

Useful?

{sender_name}
```

---

### Template 02: Migration Signal — CRM Switch

**Trigger**: Company removed Salesforce, added HubSpot

**Subject**: "Migrating from Salesforce to HubSpot — a few things to watch"

```
Hi {first_name},

I noticed {company} made the switch from Salesforce to HubSpot. That's a significant migration — a lot of companies get the tool decision right but the data migration wrong.

The most common issues we see: [specific migration problem 1], [problem 2], and [problem 3 about process vs. tool].

We've helped {N} companies through this exact migration. Happy to share what a clean migration looks like vs. what causes pain 6 months later.

{sender_name}
```

---

### Template 03: Adoption Without Implementation Expertise

**Trigger**: Company adopted a complex enterprise tool, no specialist role posted

**Subject**: "Maximizing {tool} at {company}"

```
Hi {first_name},

I saw {company} recently adopted {tool}. {Tool} is powerful but notoriously underutilized without the right setup.

Most companies get maybe 20–30% of the value they're paying for in the first year. The gap is almost always in [specific setup/configuration issue].

We've helped {similar_company_1} and {similar_company_2} get to full utilization within 60 days of adoption.

Worth a 15-minute call to share what we've seen?

{sender_name}
```

---

### Template 04: Tool Abandonment (Potential Gap or Re-Evaluation)

**Trigger**: Company removed analytics tool from their stack

**Subject**: "Noticed {company} moved away from {abandoned_tool}"

```
Hi {first_name},

I noticed {company} recently stopped using {abandoned_tool}.

That usually means one of two things: either the tool wasn't delivering value (in which case you might have a gap) or you've found something better (in which case you may need implementation support).

Either way, we work in this space and have helped companies get from "tool confusion" to clear decisions. Happy to share a few thoughts if useful.

{sender_name}
```

---

## 7. EDGE CASES AND PITFALLS

### Pitfall 01: BuiltWith Detection Lag

**Problem**: BuiltWith doesn't scan every domain in real-time. Some domains are only re-scanned every 30–90 days. By the time you detect an adoption, it may already be 2 months old.

**Solution**: For high-priority target companies, request priority scanning through BuiltWith's Pro plan. Also cross-reference with job postings and LinkedIn posts for corroboration.

### Pitfall 02: Tools Used for Testing vs. Production

**Problem**: Some companies install a tool on their website for evaluation/testing purposes, not actual use. BuiltWith detects the script present, not whether it's actively being used.

**Solution**: Check for corroborating signals: a job posting requiring experience with the tool, a LinkedIn post about adoption, or evidence of the tool in job descriptions.

### Pitfall 03: Technology Detected on Marketing Site vs. Internal Tools

**Problem**: BuiltWith only detects what's on the website. It won't detect internal tools, backend systems, or B2B platforms that don't leave a front-end footprint.

**Solution**: Supplement BuiltWith with job description technology extraction (which reveals internal tools the website doesn't show) and LinkedIn posts from engineers and technical staff.

### Pitfall 04: Company Has Multiple Domains

**Problem**: A large company may have different technology stacks on different domains (marketing site, product site, investor site, regional sites).

**Solution**: When building the monitoring watchlist, always add all known domains for target companies. Aggregate technology signals across all domains into a unified profile.

---

## 8. METRICS AND KPIs

| Metric | Target |
|--------|--------|
| Domains monitored weekly | All ICP companies with known domains |
| Technology changes detected per week | Varies; typically 5–20% of monitored domains show a change monthly |
| Changes passing relevance threshold | 20–30% of detected changes |
| Response rate to tech-signal outreach | 15–25% |
| Time from detection to outreach | <72 hours |
| False positive rate | <20% (some BuiltWith signals are noisy) |

---

*Living reference for Signal 05. Update tool_intent_map for each client and recalibrate relevance scores based on campaign data.*
