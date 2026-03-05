# Universal Signal-Based Outbound Framework v1.0

## The Paradigm Shift: From Filters to Signals

**Traditional outbound** treats lead generation as a database query — apply filters (industry, size, revenue, role), extract a list, blast a campaign. This approach produces low-intent data because it answers only one question: *"Does this company match a static profile?"*

**Signal-based outbound** treats lead generation as behavioral intelligence gathering — detect actions, changes, expressions, and patterns that indicate a company or person is actively moving toward a decision. This approach produces high-intent data because it answers a fundamentally different question: *"Is this company or person doing something right now that suggests they need what we offer?"*

The difference in conversion rates is not incremental. It is exponential. A filtered list converts at 1–2%. A signal-detected list converts at 15–30%.

This framework defines 12 universal signal categories. These categories do not change across industries. What changes is the specific manifestation of each signal depending on the client's context. The framework is designed to be the permanent backbone of your outbound automation — every new client, every new campaign runs through the same signal architecture.

---

## How to Use This Framework

### For Every New Client Engagement

1. Read through all 12 signal categories below.
2. For each category, answer the **Client Contextualization Prompt** — this translates the universal signal into the specific industry/offering context.
3. Score each signal category (1–5) based on how accessible and actionable it is for this particular client.
4. Build your campaign around the top 5–6 highest-scoring signals.
5. Layer multiple signals to create a composite intent score for each lead.

### Signal Layering Principle

A single signal is an indicator. Two overlapping signals are a pattern. Three or more overlapping signals are near-certain intent. Your automation should score leads based on how many distinct signals they trigger. A lead that triggers 4 out of 12 signals is exponentially more valuable than a lead that triggers only 1.

### Signal Freshness Principle

Signals decay. A job posting from yesterday is a strong signal. A job posting from 6 months ago is noise. Every signal in your automation must carry a timestamp, and your scoring model must apply decay — more recent signals receive higher weight. The recommended decay curve is:

- 0–7 days: full weight (1.0x)
- 8–21 days: high weight (0.8x)
- 22–45 days: moderate weight (0.5x)
- 46–90 days: low weight (0.2x)
- 90+ days: discard or archive

---

## Signal Category 01: Trigger Event Detection

### Core Principle

Every buying decision is preceded by a change event. Something in the company's internal or external environment shifted, creating a new need, a new urgency, or a new budget. These events are the single most reliable predictor of near-term purchasing behavior because they break the status quo. A company that has been operating the same way for two years has no reason to buy anything new. A company that just experienced a significant change has every reason.

### What Constitutes a Trigger Event

Trigger events fall into three sub-categories:

**Internal Triggers** — changes originating within the company:
- Leadership change (new CEO, CTO, CMO, VP, or department head)
- Funding received (seed, Series A/B/C, debt financing, grants)
- Product launch or pivot
- Office expansion, new location, or geographic entry
- Merger, acquisition, or restructuring
- Significant hiring surge (>20% headcount growth in a quarter)
- Technology migration or platform change
- Internal reorganization or new department creation

**External Triggers** — changes imposed on the company from outside:
- New regulation or compliance requirement affecting their industry
- Competitor's major move (funding, acquisition, product launch)
- Market disruption or new entrant in their space
- Economic shift affecting their sector (tariffs, supply chain events, policy changes)
- Industry standard update or certification requirement change

**Lifecycle Triggers** — predictable milestones in a company's journey:
- Crossing revenue thresholds (e.g., 1 CR, 10 CR, 100 CR)
- Crossing employee count thresholds (10, 50, 100, 500)
- Anniversary milestones (often prompt strategic reviews)
- Contract renewal periods with existing vendors
- End of fiscal year (budget allocation and reallocation)

### Client Contextualization Prompt

> *"When a company in [client's target industry] is about to need [client's service/product], what change or event typically happens right before? What breaks their status quo?"*

### Data Sources for Automation

| Source | What to Monitor | Extraction Method |
|--------|----------------|-------------------|
| LinkedIn Company Pages | Leadership changes, headcount growth, office updates | API / scraping company updates feed |
| Crunchbase / Tracxn | Funding rounds, acquisitions, investor changes | API with alert triggers |
| Google News / Industry Publications | Press releases, product launches, market entries | RSS feeds + keyword monitoring |
| MCA (India) / SEC (US) / Companies House (UK) | Director changes, capital changes, filings | Periodic scraping of registry databases |
| Job boards (LinkedIn, Indeed, Naukri) | Hiring surges, new role types | API / scraping with volume-change detection |
| Government Gazette / Regulatory Bodies | New regulations, policy changes, compliance deadlines | RSS feeds + keyword alerts |

### Automation Logic

```
FOR each company in watchlist:
    MONITOR all trigger event sources daily
    WHEN trigger event detected:
        CLASSIFY event type (internal / external / lifecycle)
        SCORE relevance to client offering (0–10)
        IF relevance score >= 7:
            ADD to high-intent pipeline
            ENRICH with contact data
            TAG with trigger event type and date
            INITIATE personalized outreach sequence referencing the trigger
```

### Example Across Industries

| Client Type | High-Value Trigger Event |
|-------------|------------------------|
| Marketing Agency | Company just hired first CMO or VP Marketing |
| IT Services | Company announced migration from legacy systems |
| HR Software | Company crossed 50 employees (compliance threshold) |
| Cybersecurity | Competitor in prospect's industry suffered a data breach |
| Legal Consultancy | New regulation announced affecting prospect's sector |
| Financial Advisory | Company received Series A funding |
| Recruitment Agency | Company opened a new office or entered a new market |
| SaaS Product | Prospect's current vendor announced a major price increase |

---

## Signal Category 02: Hiring Intent Analysis

### Core Principle

A job posting is a public declaration of strategic priority. When a company posts a job, it is telling the world exactly what problem it is trying to solve and what capability it is trying to build. This information is extraordinarily valuable because it reveals internal gaps — and gaps are where your client's offering fits.

The key insight is not just that they are hiring, but what they are hiring for. The role title, the job description, the seniority level, and even the specific skills mentioned all encode strategic intent.

### Three Levels of Hiring Signal Analysis

**Level 1: Role Title Mapping**
Map specific job titles to the problems your client solves. If your client is a marketing agency, a company hiring a "Growth Marketing Manager" is a weaker signal than a company hiring a "Head of Marketing" — the latter suggests they are building the function from scratch and may need agency support during the transition. Build a role-to-intent mapping table for each client.

**Level 2: Job Description Parsing**
Go deeper than titles. Parse the actual job description for keywords that indicate specific pain points. A JD that mentions "build from the ground up" signals a greenfield opportunity. A JD that mentions "optimize existing" signals a maturity-stage need. A JD that lists specific tools your client specializes in signals technology alignment.

**Level 3: Hiring Velocity & Pattern Analysis**
Track not just individual postings but patterns. A company that posted 3 engineering roles last month and now posted a DevOps role is scaling infrastructure. A company that posted 5 sales roles in 2 weeks is about to aggressively expand revenue. Velocity and pattern tell you the strategic trajectory, not just the immediate need.

### Client Contextualization Prompt

> *"If a company were about to buy [client's service/product], what role would they be hiring for right now? What keywords in a job description would indicate they have the exact problem our client solves?"*

### Data Sources for Automation

| Source | Signal Type | Extraction Method |
|--------|------------|-------------------|
| LinkedIn Jobs | Role titles, descriptions, seniority, posting date | API / scraping with keyword filters |
| Indeed / Glassdoor / Naukri | Same as above, broader market coverage | API / scraping |
| Company career pages | Direct postings, sometimes earlier than aggregators | Periodic scraping of target company career URLs |
| Google Jobs API | Aggregated across multiple platforms | API integration |

### Automation Logic

```
DEFINE role_intent_map FOR each client:
    {
        "Head of Marketing": { intent: "building_function", score: 9 },
        "Marketing Manager": { intent: "scaling_function", score: 7 },
        "Marketing Intern": { intent: "low_budget_exploration", score: 3 }
    }

DEFINE keyword_intent_signals:
    {
        "build from scratch": +3,
        "optimize existing": +2,
        "agency experience preferred": +4,
        "replace current": +3,
        "first hire": +5
    }

FOR each job posting in monitored sources:
    MATCH role title against role_intent_map
    PARSE description for keyword_intent_signals
    CALCULATE composite hiring_intent_score
    IF hiring_intent_score >= threshold:
        ADD company to high-intent pipeline
        TAG with role, parsed keywords, posting date
```

---

## Signal Category 03: Content Creation & Narrative Signals

### Core Principle

People and companies publicly narrate their journey, their challenges, and their priorities — often without realizing they are broadcasting buying intent. A CEO posting about "scaling challenges" is not just sharing a thought. They are telling the market that scaling is their current problem. A CTO writing about "technical debt" is signaling an infrastructure need. A founder sharing "lessons from our first 100 customers" is signaling growth-stage complexity.

This works universally because human beings in professional contexts use content as a tool for sense-making. When someone is wrestling with a problem, they write about it, talk about it on podcasts, and post about it on LinkedIn. Your automation should be listening.

### What to Detect

**Direct Pain Signals** — content that explicitly describes a challenge:
- Posts about struggling with growth, operations, hiring, technology, compliance, etc.
- Articles or blogs describing problems the company is facing
- Podcast appearances where leaders discuss challenges candidly
- Webinar presentations about "lessons learned" (which are always about problems encountered)

**Aspiration Signals** — content that describes a desired future state:
- Posts about goals, roadmaps, vision, and plans
- Content about admiring another company's approach (signals they want to replicate it)
- Discussions about best practices they are trying to adopt

**Milestone Signals** — content celebrating an achievement that precedes a new phase:
- "We just hit X customers" (now they need to scale support)
- "We just closed our funding round" (now they need to deploy capital)
- "We just launched in a new market" (now they need local operations)
- "We just crossed X employees" (now they need better HR systems)

Every milestone opens a new set of needs. The celebration itself is the signal.

### Client Contextualization Prompt

> *"What would the ideal buyer of [client's service/product] be posting about on LinkedIn or Twitter right now? What problem would they be publicly reflecting on? What milestone would they have just announced?"*

### Data Sources for Automation

| Source | Signal Type | Extraction Method |
|--------|------------|-------------------|
| LinkedIn Posts / Articles | Pain, aspiration, milestone content | API / scraping with NLP keyword detection |
| Twitter / X | Short-form pain expressions, milestone announcements | API with keyword + sentiment tracking |
| Medium / Substack / Personal Blogs | Long-form reflections on challenges and strategy | RSS monitoring + NLP |
| YouTube / Podcast Platforms | Interview appearances discussing challenges | Transcript scraping + keyword analysis |
| Company Blogs / Newsrooms | Official milestone announcements, strategic direction | Periodic scraping |

### Automation Logic

```
DEFINE content_signal_keywords FOR each client:
    {
        pain_keywords: ["struggling with", "challenge", "bottleneck", "need help",
                        "looking for solutions", "anyone recommend", "frustrated with"],
        aspiration_keywords: ["planning to", "roadmap", "next phase", "scaling",
                              "building out", "investing in", "exploring"],
        milestone_keywords: ["just launched", "crossed", "hit", "milestone",
                             "raised", "expanded", "hired our", "partnered with"]
    }

FOR each post/article in monitored content sources:
    RUN NLP classification against signal keywords
    CLASSIFY as pain / aspiration / milestone
    SCORE based on keyword density and recency
    EXTRACT the specific topic/problem referenced
    IF score >= threshold:
        ADD author/company to high-intent pipeline
        TAG with signal type, topic, and content URL
        GENERATE personalized outreach referencing the specific content
```

---

## Signal Category 04: Engagement Behavior Mining

### Core Principle

Content creation requires effort and initiative. Engagement — liking, commenting, sharing, following — requires far less effort, which means far more people do it, and they do it more frequently and more honestly. A person may not write a post about their challenges, but they will engage with someone else's post about the same challenge.

Engagement is passive self-selection. When someone likes a post about "how to reduce cloud infrastructure costs," they are telling you that cloud cost is on their mind. When someone comments on a post about "best CRM tools for mid-market companies," they are telling you they are evaluating CRMs. The content they engage with reveals their current priorities.

### The Hub-and-Spoke Model

Do not try to monitor engagement across all of LinkedIn or Twitter. That is too broad. Instead, use a hub-and-spoke model:

**Identify the Hubs** — for every client's industry, there are 10–30 key voices (influencers, thought leaders, publications, analysts, community managers) whose content attracts the target audience. These are your hubs.

**Mine the Spokes** — for each hub, monitor who engages with their content. The engagers are the spokes. They are self-selecting into relevance by engaging with content that aligns with your client's offering.

**Score the Engagement** — not all engagement is equal:
- Comment with a question or personal experience: highest intent (score 10)
- Comment with a tag (bringing a colleague into the conversation): very high intent (score 9)
- Comment with agreement or insight: high intent (score 8)
- Share with added commentary: high intent (score 8)
- Share without commentary: moderate intent (score 5)
- Like / reaction: low-moderate intent (score 3)

### Client Contextualization Prompt

> *"Who are the 15–20 most influential voices in [client's target industry] that our ideal prospects follow and engage with? What topics do these voices cover that align with the problem our client solves?"*

### Data Sources for Automation

| Source | Signal Type | Extraction Method |
|--------|------------|-------------------|
| LinkedIn Post Engagement | Likes, comments, shares on hub content | Scraping engagement lists per post |
| Twitter / X Engagement | Replies, retweets, quote tweets on hub content | API with engagement tracking |
| YouTube Comments | Comments on industry-relevant videos | API / scraping |
| Reddit / Forum Engagement | Upvotes, comments on relevant threads | API / scraping |
| Newsletter Engagement (if accessible) | Open rates, click-through on industry newsletters | Partnership with newsletter operators |

### Automation Logic

```
DEFINE hubs FOR each client:
    [
        { name: "Influencer A", platform: "linkedin", profile_url: "..." },
        { name: "Influencer B", platform: "twitter", handle: "..." },
        { name: "Publication C", platform: "linkedin", page_url: "..." }
    ]

FOR each hub in hubs:
    MONITOR new posts daily
    FOR each new post:
        CHECK topic relevance to client offering
        IF relevant:
            SCRAPE all engagement (likes, comments, shares)
            FOR each engager:
                CLASSIFY engagement type
                ASSIGN engagement_intent_score
                CHECK if engager matches ICP (role, company size, industry)
                IF ICP match AND engagement_intent_score >= threshold:
                    ADD to high-intent pipeline
                    TAG with hub reference, content topic, engagement type
                    STORE the specific post URL for outreach personalization
```

---

## Signal Category 05: Technology & Tool Adoption Signals

### Core Principle

The tools a company uses are a direct reflection of its operational priorities, maturity level, and strategic direction. A change in tools — adopting new software, migrating platforms, or abandoning a vendor — signals a strategic shift that almost always creates adjacent needs.

This works universally because every company in every industry relies on a technology stack, and that stack evolves as the company evolves. Tracking what tools a company adopts, switches to, or abandons gives you a real-time view of their strategic trajectory.

### Three Types of Tool Signals

**Adoption Signals** — company starts using a new tool:
- Indicates a new strategic initiative (e.g., adopting HubSpot means investing in inbound marketing)
- Creates adjacent needs (e.g., company that adopted Salesforce now needs Salesforce consultants, integration specialists, or training)
- Reveals budget allocation (they just spent money on this category, meaning this category is a priority)

**Migration Signals** — company switches from one tool to another:
- Indicates dissatisfaction with previous solution (potential opening for complementary services)
- Creates a window of vulnerability and need (migration projects always generate adjacent requirements)
- Signals a reassessment of the entire category (if they are rethinking CRM, they might rethink the whole sales stack)

**Abandonment Signals** — company stops using a tool:
- Indicates a strategic deprioritization or a budget cut
- Could signal a shift to in-house (they may need consultants to build internal capability)
- Could signal a shift to a competitor tool (they may need migration support)

### Client Contextualization Prompt

> *"What tools or technologies do companies typically adopt just before or just after they need [client's service/product]? What tool migrations indicate the type of strategic shift that creates demand for what our client offers?"*

### Data Sources for Automation

| Source | What It Reveals | Extraction Method |
|--------|----------------|-------------------|
| BuiltWith | Website technology stack and historical changes | API |
| Slintel / 6sense / Bombora | Technology adoption and intent data | API (paid) |
| SimilarTech | Technology usage and adoption trends | API |
| G2 / Capterra Reviews | Tool adoption, satisfaction, switching behavior | Scraping new reviews |
| Job Descriptions | Tools mentioned in requirements reveal current stack | NLP parsing of job postings |
| LinkedIn Company Updates | Announcements of new tool partnerships or integrations | Scraping |
| GitHub / Stack Overflow | Open source tool adoption, technology discussions | API |

### Automation Logic

```
DEFINE tool_intent_map FOR each client:
    {
        "HubSpot adoption": { signal: "investing_in_inbound", relevance: 8 },
        "Salesforce migration": { signal: "scaling_sales_ops", relevance: 9 },
        "Slack adoption": { signal: "modernizing_communication", relevance: 5 },
        "Jira adoption": { signal: "formalizing_dev_process", relevance: 7 }
    }

FOR each target company:
    MONITOR technology stack changes (monthly scan via BuiltWith/Slintel)
    WHEN change detected:
        CLASSIFY change type (adoption / migration / abandonment)
        MATCH against tool_intent_map
        SCORE relevance to client offering
        IF relevance >= threshold:
            ADD to high-intent pipeline
            TAG with tool change details and strategic implication
```

---

## Signal Category 06: Community & Event Participation

### Core Principle

Attendance and membership are acts of self-selection. When a person joins a community, registers for an event, attends a webinar, or participates in a cohort program, they are publicly declaring an interest area. Unlike passive content consumption (which is private), participation is observable and intentional.

This is universal because every industry has its ecosystem of events, communities, associations, and peer groups. These ecosystems are where practitioners go to learn, network, and solve problems — making them concentrated pools of intent.

### Types of Participation Signals

**Event Registration / Attendance**
- Conferences, trade shows, summits, and expos (both in-person and virtual)
- Webinars and workshops (especially topic-specific ones)
- Pitch competitions, demo days, and hackathons
- Certification programs and training courses

**Community Membership & Activity**
- Slack / Discord communities for specific industries or tools
- LinkedIn Groups with active discussions
- Reddit communities (subreddits) for niche topics
- Industry-specific forums and Q&A platforms
- Mastermind groups and peer advisory circles

**Association & Organization Membership**
- Industry associations (NASSCOM, CII, FICCI, TiE, etc.)
- Professional bodies (ICAI, Bar Council, IEEE, etc.)
- Startup ecosystems (incubators, accelerators, coworking memberships)

### Client Contextualization Prompt

> *"What events, communities, and associations do our ideal prospects participate in when they are actively dealing with the problem our client solves? Where do they go to learn and connect around this specific topic?"*

### Data Sources for Automation

| Source | Signal Type | Extraction Method |
|--------|------------|-------------------|
| Eventbrite / Luma / Meetup | Event registrations and attendance | Scraping attendee lists (where public) |
| LinkedIn Events | Event RSVPs, attendee lists | Scraping |
| Webinar Platforms (Zoom, GoToWebinar) | Registration lists (via partnerships) | Integration with client's webinar tools |
| Slack / Discord Communities | Active members, message content | Bot-based monitoring (ethical, disclosed) |
| Industry Associations | Member directories | Scraping / partnership access |
| Accelerator / Incubator Websites | Cohort participant lists, alumni directories | Scraping |
| Conference Websites | Speaker lists, sponsor lists, attendee directories | Scraping |

### Automation Logic

```
DEFINE target_communities FOR each client:
    [
        { name: "SaaS Growth Community", platform: "slack", relevance: 9 },
        { name: "India SaaS Summit", platform: "event", relevance: 10 },
        { name: "TiE Entrepreneurs Forum", platform: "association", relevance: 7 }
    ]

FOR each community/event in target_communities:
    EXTRACT participant/member lists (where accessible and ethical)
    FOR each participant:
        CHECK if participant matches ICP
        SCORE based on:
            - Recency of participation (attended last week > last year)
            - Depth of participation (speaker > attendee > registrant)
            - Topic alignment (specific track/session attended)
        IF ICP match AND participation_score >= threshold:
            ADD to high-intent pipeline
            TAG with community/event, participation type, date
```

---

## Signal Category 07: News, PR & Media Signals

### Core Principle

When a company appears in the news, it is almost always because something changed. A press release, a media mention, a feature article, a podcast appearance — these are all artifacts of change. And as established in Signal 01, change creates need.

News signals are particularly powerful because they are public, timestamped, and often contain specific details about the company's direction. A news article saying "XYZ Corp plans to expand into Southeast Asia" tells you exactly what their near-term need will be — localization, compliance, local hiring, market research, and more.

### Types of News Signals

**Self-Generated News** (press releases, company blog posts):
- Company controls the narrative; content is strategic and intentional
- Reveals what the company wants the market to know
- Examples: product launches, partnerships, funding announcements, expansion plans

**Earned Media** (journalist articles, analyst reports):
- Third-party validation and context
- Often contains details the company didn't explicitly publicize
- Examples: industry trend pieces that feature the company, analyst assessments

**Reactive News** (crisis, controversy, market events):
- Company is responding to external pressure
- Creates urgent, often unplanned needs
- Examples: data breaches, regulatory fines, supply chain disruptions, PR crises

### Client Contextualization Prompt

> *"What type of news story about a company would indicate they are about to need [client's service/product]? What phrases in a headline or article body would signal relevance?"*

### Data Sources for Automation

| Source | Coverage | Extraction Method |
|--------|----------|-------------------|
| Google Alerts / Google News | Broad, customizable keyword monitoring | Free, API available |
| Industry Publications (YourStory, Inc42, TechCrunch, etc.) | Startup and tech focused | RSS + scraping |
| Press Release Wires (PR Newswire, Business Wire) | Official company announcements | API / RSS |
| Company Newsrooms | Direct from source | Periodic scraping of target company news pages |
| Podcast Directories | Founder/leader appearances discussing strategy | Transcript search services |
| Social Listening Tools (Mention, Brand24) | Real-time monitoring across platforms | API (paid) |

### Automation Logic

```
DEFINE news_keywords FOR each client:
    {
        high_intent: ["plans to expand", "raising funds", "launching new",
                       "partnering with", "migrating to", "hiring for"],
        moderate_intent: ["revenue growth", "new office", "award received",
                          "industry recognition"],
        context_keywords: [industry-specific terms matching client's domain]
    }

FOR each news item from monitored sources:
    MATCH against news_keywords
    EXTRACT company name, event type, date, and specific details
    SCORE based on:
        - Keyword match strength (high_intent > moderate_intent)
        - Recency (today > last week > last month)
        - Source credibility (tier 1 publication > blog > forum)
    IF score >= threshold:
        ADD company to high-intent pipeline
        TAG with news source, event type, key details, publication date
        GENERATE outreach angle referencing the specific news
```

---

## Signal Category 08: Pain Expression & Vendor Dissatisfaction

### Core Principle

This is arguably the highest-intent signal in the entire framework. When someone publicly expresses dissatisfaction with their current solution, explicitly asks for alternatives, or describes a problem they cannot solve, they are essentially raising their hand and saying "I am ready to switch" or "I need help."

The reason this signal is so powerful is that it captures prospects at the exact moment of maximum openness to change. A company that is happy with its current vendor will ignore your outreach no matter how clever it is. A company that just gave its vendor a 2-star review will read your message with genuine interest.

### Where Pain Gets Expressed

**Review Platforms** — structured, searchable, and highly intentional:
- G2, Capterra, TrustRadius, Trustpilot (software and services)
- Google Reviews, Justdial, Sulekha (local services in India)
- Glassdoor (employer brand, which reflects internal operational health)
- Industry-specific review platforms

**Social Media** — unstructured, spontaneous, and authentic:
- LinkedIn posts or comments expressing frustration
- Twitter threads asking for recommendations
- Reddit posts in industry subreddits asking "what do you use for X?"
- Facebook group discussions about tool comparisons

**Forums & Q&A Platforms** — problem-focused, high-intent:
- Quora questions about alternatives to specific tools
- Stack Overflow discussions about tool limitations
- Industry-specific forums where practitioners discuss operational challenges

**Support & Complaint Channels** — extreme dissatisfaction:
- Public support tickets or complaint threads
- Better Business Bureau complaints
- Consumer complaint forums

### Client Contextualization Prompt

> *"Where do our ideal prospects go to complain about the problem our client solves? What would they search for or post about if they were unhappy with their current solution? What competitor or alternative would they be comparing against?"*

### Data Sources for Automation

| Source | Signal Strength | Extraction Method |
|--------|----------------|-------------------|
| G2 / Capterra / TrustRadius | Very High — structured reviews with ratings | API / scraping new reviews weekly |
| Reddit (relevant subreddits) | High — unfiltered problem discussions | API with keyword monitoring |
| Twitter / X | High — real-time frustration expressions | API with sentiment + keyword filters |
| LinkedIn Comments | High — professional context, often decision-makers | Scraping comments on relevant posts |
| Quora | Moderate-High — explicit question about alternatives | API / scraping by topic |
| Google Reviews | Moderate — more relevant for local/service businesses | API |
| Support Forums | Moderate — signals deep dissatisfaction | Scraping vendor community forums |

### Automation Logic

```
DEFINE pain_signals FOR each client:
    {
        direct_pain: ["frustrated with", "looking for alternative", "anyone recommend",
                       "switching from", "disappointed with", "not working for us"],
        competitor_dissatisfaction: ["[competitor A] is", "[competitor B] lacks",
                                     "problems with [competitor C]"],
        need_expression: ["how do you handle", "best tool for", "need a solution for",
                          "struggling to find"]
    }

FOR each monitored platform:
    SCAN for pain_signal keywords daily
    FOR each match:
        EXTRACT author identity, company, role (where available)
        CLASSIFY pain type (dissatisfaction / search / need)
        SCORE based on:
            - Explicitness of pain ("looking for alternative" > vague complaint)
            - Author's decision-making authority (VP > analyst)
            - Recency
        IF score >= threshold:
            ADD to high-intent pipeline with HIGHEST PRIORITY
            TAG with pain type, specific complaint, source URL
            ROUTE to fastest outreach channel (immediate response, not queued campaign)
```

### Critical Note on Timing

Pain signals are the most time-sensitive signals in this framework. A person who posted "looking for an alternative to X" three days ago may have already found one. Your automation must minimize the time between signal detection and outreach. Target response time: under 24 hours.

---

## Signal Category 09: Regulatory & Institutional Pressure

### Core Principle

External mandates — new laws, compliance requirements, industry standards, government policies — create non-discretionary demand. Unlike other signals where the prospect might choose to act, regulatory pressure means they must act. This makes it one of the most reliable predictors of purchasing behavior because the timeline is externally imposed and non-negotiable.

When GDPR was announced, every company handling EU data needed compliance solutions. When India's GST was implemented, every business needed accounting system updates. When SEBI changed LODR norms, every listed company needed compliance consulting. The regulation itself creates the market.

### Types of Regulatory Signals

**New Regulations** — a new law or rule is announced:
- Creates immediate demand for compliance solutions
- Has a defined implementation deadline (which creates urgency)
- Affects an identifiable set of companies (which creates a targetable list)

**Regulation Updates** — an existing rule is amended:
- Requires companies to update their current compliance
- Often catches companies off guard (they thought they were compliant)
- Creates demand for audit and remediation services

**Industry Standard Changes** — non-legal but influential:
- ISO standards updates
- Industry body recommendations
- Best practice framework revisions (e.g., NIST, COBIT)

**Government Schemes & Incentives** — positive regulatory pressure:
- New subsidy programs (companies need help applying)
- Tax incentive changes (companies need advisory)
- Government digitization mandates (companies need technology)

### Client Contextualization Prompt

> *"What regulations, compliance requirements, or industry standards affect [client's target industry]? Are there any upcoming deadlines, new rules, or policy changes that would force companies to seek the type of solution our client provides?"*

### Data Sources for Automation

| Source | Coverage | Extraction Method |
|--------|----------|-------------------|
| Government Gazettes | Official regulatory announcements | RSS / scraping official portals |
| Regulatory Body Websites | SEBI, RBI, TRAI, MCA, FSSAI, etc. | Periodic scraping for new circulars |
| Industry Association Updates | NASSCOM, CII, FICCI advisories | RSS / email subscription monitoring |
| Legal News Platforms | Bar & Bench, LiveLaw, Mondaq, Lexology | RSS + keyword monitoring |
| International Standards Bodies | ISO, IEEE, NIST updates | RSS / periodic checks |
| Government Scheme Portals | New schemes, deadline announcements | Scraping portals like MyScheme, StartupIndia |

### Automation Logic

```
DEFINE regulatory_watchlist FOR each client:
    [
        { body: "SEBI", relevance: "high", keywords: ["LODR", "circular", "amendment"] },
        { body: "MCA", relevance: "high", keywords: ["Companies Act", "compliance", "filing"] },
        { body: "RBI", relevance: "medium", keywords: ["guidelines", "norms", "directive"] }
    ]

FOR each regulatory body in watchlist:
    MONITOR for new announcements daily
    WHEN new regulation/update detected:
        EXTRACT: regulation name, affected entities, compliance deadline, key requirements
        MAP to client offering (which aspect of compliance does client address?)
        IDENTIFY affected companies (by industry, size, geography, structure)
        GENERATE target list of companies that must comply
        FOR each affected company:
            ADD to high-intent pipeline
            TAG with regulation reference, deadline, specific compliance gap
            SET outreach urgency based on deadline proximity
```

---

## Signal Category 10: Financial & Structural Filing Signals

### Core Principle

Corporate filings with government registries are legally mandated disclosures that reveal strategic intent with near-certainty. Unlike social media posts (which can be performative) or news articles (which can be speculative), a legal filing represents an action that has already been taken. When a company increases its authorized share capital, it has already decided to raise funds. When it files for a new subsidiary, it has already decided to expand. When it changes directors, the leadership shift has already happened.

This is the most underleveraged signal category because most outbound teams do not think to look at government registries. The data is public, free (or nearly free), and highly reliable — but it requires structured extraction.

### Types of Filing Signals

**Capital Structure Changes:**
- Increase in authorized share capital (fundraising preparation)
- Allotment of new shares (investment received)
- Share transfer filings (ownership changes)
- Debt instrument filings (loan or debenture issuance)

**Entity Structure Changes:**
- New subsidiary registration (expansion)
- Branch office registration (geographic expansion)
- LLP to Pvt Ltd conversion (scaling and formalization)
- Merger / demerger filings (restructuring)

**Leadership Changes:**
- Director appointment or resignation (new strategic direction)
- KMP (Key Managerial Personnel) changes
- Auditor changes (may indicate compliance issues or strategic shift)

**Compliance & Status Changes:**
- Annual return filings (company is active and compliant)
- Strike-off proceedings (company may be in trouble)
- DPIIT recognition (startup formalizing for benefits)
- MSME registration (company formalizing for government schemes)

### Client Contextualization Prompt

> *"What corporate filings or registry changes would indicate that a company is moving in a direction where they would need [client's service/product]? What structural or financial actions precede the purchase decision?"*

### Data Sources for Automation

| Source | Coverage | Extraction Method |
|--------|----------|-------------------|
| MCA (Ministry of Corporate Affairs, India) | All Indian company filings | Scraping MCA portal, Tofler, Zauba Corp |
| SEC EDGAR (US) | All US public company filings | API |
| Companies House (UK) | All UK company filings | API |
| ROC (Registrar of Companies) State Offices | Regional filings in India | Periodic checks |
| DPIIT Portal | Startup recognition data | Scraping |
| Tofler / Zauba Corp / VCCEdge | Aggregated Indian company data | API / scraping |

### Automation Logic

```
DEFINE filing_signals FOR each client:
    {
        "authorized_capital_increase": { intent: "fundraising", relevance: 9 },
        "new_director_appointment": { intent: "leadership_change", relevance: 7 },
        "new_subsidiary": { intent: "expansion", relevance: 8 },
        "auditor_change": { intent: "compliance_restructuring", relevance: 6 },
        "dpiit_recognition": { intent: "startup_formalization", relevance: 7 }
    }

FOR each filing in monitored registries:
    CLASSIFY filing type
    MATCH against filing_signals map
    EXTRACT company details, filing date, specific changes
    SCORE based on:
        - Signal relevance to client offering
        - Filing recency
        - Company's ICP match (size, industry, geography)
    IF score >= threshold:
        ADD to high-intent pipeline
        TAG with filing type, date, specific details
        GENERATE outreach angle referencing the strategic implication (not the filing itself)
```

---

## Signal Category 11: Timing, Seasonality & Budget Cycle Signals

### Core Principle

Even when a company has the need and the intent, the timing of your outreach determines whether it lands. Every industry, every company, and every role operates on cycles — budget cycles, planning cycles, seasonal demand cycles, and decision-making rhythms. Understanding these cycles and aligning your outreach to them is the difference between "interesting but not now" and "perfect timing, let's talk."

This is not a data signal in the traditional sense — it is a contextual overlay that amplifies or dampens every other signal. A trigger event detected in November (when budgets are being planned) is more actionable than the same trigger in March (when budgets are already allocated).

### Types of Timing Signals

**Budget Cycles:**
- Most companies plan budgets in Q4 (Oct–Dec) for the next fiscal year
- Government entities follow April–March fiscal years in India
- Budget approval windows are when new vendor conversations happen
- Mid-year budget reviews (June–July) create a second window for discretionary spending

**Seasonal Demand Cycles:**
- E-commerce companies ramp up spending before Diwali, Black Friday, and year-end holidays
- Education companies buy before academic sessions (June–July in India)
- Construction and real estate peak in October–March (post-monsoon in India)
- Healthcare and pharma follow regulatory filing and audit cycles
- Tax advisory demand peaks in January–March in India

**Decision-Making Rhythms:**
- Monday–Wednesday outreach gets higher response rates than Thursday–Friday
- Beginning of month outreach performs better than end of month (less deadline pressure)
- Post-holiday periods (first week of January, post-Diwali) see high strategic initiative activity
- Quarter beginnings see higher openness to new vendors than quarter ends

**Role-Specific Timing:**
- CFOs are busiest during quarter-end closes (avoid outreach)
- CMOs are most receptive during planning phases (Q4, beginning of Q2)
- CTOs evaluate new tools during sprint retrospectives and quarterly planning
- HR leaders plan budgets in November–December for January hiring

### Client Contextualization Prompt

> *"What is the annual decision-making rhythm of [client's target industry]? When do budgets get planned, approved, and reviewed? When is the buyer persona (role) most receptive to new conversations? Are there seasonal peaks in demand for this type of service?"*

### Automation Logic

```
DEFINE timing_profile FOR each client:
    {
        industry_peak_months: [10, 11, 12],
        budget_planning_months: [10, 11],
        budget_approval_months: [1, 2],
        avoid_months: [3],  // fiscal year-end crunch
        best_days: ["monday", "tuesday", "wednesday"],
        best_times: ["10:00-12:00", "14:00-16:00"],
        role_specific: {
            "CFO": { avoid: ["month_end", "quarter_end"] },
            "CMO": { peak: [10, 11, 1, 2] },
            "CTO": { peak: ["sprint_start", "quarter_start"] }
        }
    }

FOR each lead in high-intent pipeline:
    BEFORE scheduling outreach:
        CHECK current date against timing_profile
        CHECK lead's role against role_specific timing
        CALCULATE timing_score (0–10)
        IF timing_score >= 7:
            SCHEDULE outreach immediately
        ELSE IF timing_score >= 4:
            SCHEDULE outreach with adjusted messaging (acknowledge timing)
        ELSE:
            HOLD lead and schedule for next optimal window
            SET reminder to re-verify intent signals before outreach
```

---

## Signal Category 12: Network Proximity & Warm Path Mapping

### Core Principle

This is the delivery optimization layer. Signals 01–11 tell you who to target and when. Signal 12 tells you how to approach them for maximum response rate.

The fundamental truth of outbound is that humans respond to familiarity and relevance. A cold email from a stranger converts at 1–2%. An email that references a shared connection, a shared experience, or a shared context converts at 10–20%. The content of the message matters, but the perceived relationship between sender and receiver matters more.

Network proximity mapping is the process of finding the shortest relational path between your client (the sender) and the prospect (the receiver), and then using that path to make the outreach feel warm rather than cold.

### Levels of Network Proximity

**Level 1: Direct Connection (Warmest)**
- Prospect is a 1st-degree connection of your client or someone at the client's company
- Approach: personal message referencing the connection, or request for a direct introduction

**Level 2: Mutual Connection**
- Prospect shares a mutual connection with your client
- Approach: mention the mutual connection (with permission), or request a warm introduction through them

**Level 3: Shared Community**
- Prospect is in the same LinkedIn group, Slack community, alumni network, industry association, or event attendee list
- Approach: reference the shared community as common ground

**Level 4: Shared Context**
- Prospect engaged with the same content, attended the same event (but no direct connection), or commented on the same post
- Approach: reference the shared context as a conversation starter

**Level 5: Shared Attribute**
- Prospect shares a demographic or professional attribute: same alma mater, same previous employer, same city, same professional certification
- Approach: reference the shared attribute for relatability

**Level 6: No Proximity (Coldest)**
- No identifiable relational path exists
- Approach: lead with maximum value and relevance; reference the specific signal that triggered the outreach

### Client Contextualization Prompt

> *"What networks, communities, alumni groups, and professional circles does our client's team participate in? Who in our client's organization has the broadest professional network in the target industry? What shared contexts can we manufacture (events, content, communities) to create proximity before outreach?"*

### Automation Logic

```
FOR each lead in high-intent pipeline:
    EXTRACT lead's LinkedIn profile data:
        - 1st degree connections
        - Mutual connections with client team
        - Groups and communities
        - Education history
        - Previous employers
        - Recent content engagement
        - Event attendance

    CALCULATE proximity_score:
        direct_connection: 10
        mutual_connection: 8
        shared_community: 6
        shared_context: 5
        shared_attribute: 3
        no_proximity: 1

    SELECT highest proximity path
    GENERATE outreach template using proximity context:
        IF proximity >= 8:
            USE warm introduction request template
        ELSE IF proximity >= 5:
            USE shared context reference template
        ELSE IF proximity >= 3:
            USE shared attribute relatability template
        ELSE:
            USE pure value-and-signal-reference template

    COMBINE with signal data:
        INCLUDE the specific trigger/intent signal in the message
        PERSONALIZE based on content they posted or engaged with
        REFERENCE the timing context if relevant
```

---

## Composite Lead Scoring Model

### Bringing All 12 Signals Together

Each lead in your pipeline should receive a composite score based on how many signals they trigger and the strength of each signal. This score determines outreach priority, channel selection, and message intensity.

### Scoring Formula

```
composite_score = Σ (signal_score × signal_weight × freshness_multiplier)

WHERE:
    signal_score = 0–10 (strength of individual signal)
    signal_weight = relative importance for this specific client (0.5–2.0)
    freshness_multiplier = time decay factor (0.2–1.0)
```

### Score-Based Action Tiers

| Composite Score | Classification | Action |
|----------------|---------------|--------|
| 80–100 | Ultra High Intent | Immediate personalized outreach, phone + email + LinkedIn, senior team member sends |
| 60–79 | High Intent | Priority outreach within 24 hours, multi-channel sequence |
| 40–59 | Moderate Intent | Standard outreach sequence within 48 hours |
| 20–39 | Low-Moderate Intent | Add to nurture sequence, monitor for additional signals |
| 0–19 | Low Intent | Archive, re-evaluate monthly |

### Signal Overlap Bonuses

When multiple signal categories fire for the same lead, apply overlap bonuses:

| Signals Triggered | Bonus Multiplier |
|-------------------|-----------------|
| 1 signal | 1.0x (no bonus) |
| 2 signals | 1.3x |
| 3 signals | 1.7x |
| 4 signals | 2.2x |
| 5+ signals | 3.0x |

A lead that triggers a hiring signal (category 02), a content creation signal (category 03), and a news signal (category 07) simultaneously is not three times more likely to convert — they are exponentially more likely.

---

## Operationalization Checklist

### When a New Client Comes In

1. **Define ICP** — who exactly is the ideal buyer? (role, seniority, company size, industry, geography)
2. **Run Client Contextualization Prompts** — go through all 12 signal categories and answer the contextualization question for this specific client
3. **Score Signal Categories** — rate each category 1–5 on accessibility and relevance for this client
4. **Select Top 6 Signals** — focus automation efforts on the 6 highest-scoring categories
5. **Map Data Sources** — for each selected signal, identify and configure the specific data sources to monitor
6. **Build Signal Detection Automations** — set up scrapers, API integrations, alerts, and monitoring workflows
7. **Configure Scoring Model** — set signal weights based on client context, define score thresholds for action tiers
8. **Design Outreach Sequences** — create message templates that reference each signal type, personalization fields, and proximity paths
9. **Launch & Monitor** — run the first campaign cycle, measure signal-to-conversion rates per category
10. **Iterate** — after 2 weeks, adjust signal weights based on which categories produced the highest conversion rates

### Monthly Review Cadence

- Which signal categories produced the most leads?
- Which signal categories produced the highest conversion rate?
- Are there new data sources we should integrate?
- Are signal weights calibrated correctly?
- Is the freshness decay curve appropriate, or do signals in this industry have longer or shorter shelf life?
- Are there new signal categories emerging from campaign learnings?

---

## Ethical & Compliance Guardrails

### Data Privacy

- All data collected must be from publicly available sources or obtained with appropriate consent
- Comply with applicable data protection regulations (IT Act in India, GDPR for EU prospects, CCPA for US/California prospects)
- Do not scrape or store data behind login walls or paywalls without authorization
- Maintain opt-out mechanisms for all outreach recipients

### Platform Compliance

- Respect LinkedIn's Terms of Service regarding scraping and automation limits
- Use official APIs where available instead of unauthorized scraping
- Stay within rate limits for all automated data collection
- Do not create fake profiles or misrepresent identity for data gathering

### Outreach Ethics

- Never misrepresent the reason for outreach
- Do not fabricate shared connections or false context
- If referencing someone's content or activity, do so genuinely and respectfully
- Provide clear opt-out options in every communication
- Respect "not interested" responses immediately — no aggressive follow-ups

---

*This framework is a living document. As your team applies it across clients and industries, new signal patterns will emerge. Document them, categorize them, and integrate them into the framework. The goal is not a static checklist but an evolving intelligence system that gets sharper with every campaign.*
