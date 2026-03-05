# Signal Category 02: Hiring Intent Analysis
## Complete Framework, Skill Guide & Tool-Builder Reference

---

> **SYSTEM CONNECTIONS — HOW THIS FILE FITS**
> - **Activated by:** Process Framework Q6 (Signal Priority Map) when ranked in top 5–6
> - **Configured by:** client.md Section 2 (Offering → which roles indicate readiness to buy), Section 3 (Buyer Persona → the title being hired signals a need for what this buyer does), Section 4 (Target Company Profile → employee range, industry, geo = LinkedIn Jobs filters), Section 6 Signal Run N (role-to-intent map, JD keywords, greenfield scoring)
> - **Executed by:** Working Framework Signal Run N → searches LinkedIn Jobs + Naukri with parameters from client.md S6/RunN; references this file's NLP Processing Pipeline for JD parsing logic
> - **Feeds into:** Working Framework data compilation → composite score uses client.md Section 12 weight for this signal
> - **Full system map:** See `/Outbound/SYSTEM_ARCHITECTURE.md`

---

## 1. WHAT THIS SIGNAL IS AND WHY IT EXISTS

### The Core Insight: A Job Posting is a Strategic Declaration

When a company posts a job, it is not just saying "we need a person." It is saying "this is a problem we have decided to invest in solving." The decision to open a role involves budget approval, leadership alignment, and strategic prioritization. By the time a job appears publicly, someone senior has already said: "This matters enough to spend money on."

This makes job postings one of the most reliable public signals of strategic intent available. Unlike social media posts (which can be casual) or news articles (which can be speculative), a job posting represents committed organizational action.

### Why Hiring Intent Beats Simple Demographic Filtering

Traditional outbound: "Show me all B2B SaaS companies in India with 50–200 employees in the fintech space."

Signal-based outbound using hiring intent: "Show me all B2B SaaS companies in India that just posted a 'Head of Marketing' role AND mentioned 'product-led growth' in the job description AND this is their first marketing hire."

The second query is infinitely more valuable because it identifies a specific state — a company building a marketing function from scratch — rather than just a category. And building from scratch means: no existing vendor relationships, maximum openness to new solutions, and a decision-maker who is actively defining their stack.

### The Three Insights Hiring Signals Reveal

1. **The Gap**: What the company currently lacks (the role they are hiring for = the capability they don't yet have)
2. **The Priority**: What the company is investing in right now (the function being built = the strategic priority)
3. **The Budget**: That money has been allocated to this problem (a hired person costs 50–100% more than your service; if they can afford the hire, they can afford your offering)

---

## 2. COMPLETE SIGNAL TAXONOMY

### Level 1: Role Title Mapping — What Each Title Signals

Every role title encodes intent. The art is understanding what organizational state each title represents.

#### C-Suite and VP Level Hires (Highest Signal Strength)

| Role Title | What It Signals | Who to Reach Out To | Window |
|-----------|----------------|-------------------|--------|
| Chief Marketing Officer | Building marketing function from scratch or replacing/restructuring existing | CEO (pre-hire), incoming CMO (post-hire) | 90 days |
| VP of Sales | Building or rebuilding sales motion | CEO, incoming VP Sales | 60 days |
| Chief Technology Officer | Tech strategy overhaul, likely modernization | CEO, incoming CTO | 90 days |
| VP of People/HR | Formalizing HR function, likely rapid growth | CEO, incoming VPHR | 60 days |
| Chief Product Officer | Product-led expansion, new product lines | CEO, incoming CPO | 60 days |
| Chief Revenue Officer | Full revenue stack rebuild | CEO | 90 days |
| VP of Engineering | Engineering scale-up, likely post-funding | CTO, CEO | 60 days |
| CFO / VP Finance | Professionalizing finance, pre-fundraising or pre-IPO | CEO | 90 days |
| Chief Compliance Officer | Regulatory pressure, enterprise customer requirements | CEO, Legal | 90 days |

#### Director Level Hires (High Signal Strength)

| Role Title | What It Signals |
|-----------|----------------|
| Director of Growth | Transitioning from founder-led growth to systematic acquisition |
| Director of Customer Success | Scaling a customer base that now requires structured success function |
| Director of Data / Analytics | Moving from intuition to data-driven decision-making |
| Director of DevOps | Scaling engineering infrastructure, likely post-product-market fit |
| Director of Content / SEO | Building organic acquisition; currently lacking content function |
| Director of Partnerships | Building channel/distribution strategy |
| Head of Security / CISO | Increasing security requirements (enterprise deals, compliance) |

#### Manager and IC Level Hires (Contextual Signal Strength)

These roles are weaker signals in isolation but become stronger when:
- They are the first hire in a function ("first SDR," "first data analyst")
- They appear in clusters indicating a function being built
- The job description contains specific tool or methodology keywords

| Signal Pattern | What It Reveals |
|---------------|----------------|
| First SDR role posted | Company moving from inbound/referral to outbound sales |
| Multiple AE roles posted simultaneously | Major sales expansion; already have leads, need closers |
| "Founding Engineer" or "First {X}" | Zero-to-one build; entirely new function, no existing vendor |
| 3+ data analyst roles | Building analytics infrastructure from scratch |
| Multiple customer support roles | Customer base scaling; support infrastructure needed |

---

### Level 2: Job Description Parsing — What the Words Reveal

The job title tells you the what. The job description tells you the why, the how, and the current state.

#### Build vs. Optimize Signal

| JD Language | State it Reveals | Intent Level |
|-----------|----------------|-------------|
| "build from the ground up" | Greenfield; no existing solutions | Highest — they need everything |
| "establish our first [function]" | Function creation; zero incumbent vendors | Highest |
| "scale our existing [function]" | Growth-stage; current solutions strain under growth | High |
| "optimize and improve" | Maturity-stage; current solutions exist but aren't working well | Moderate |
| "manage and maintain" | Steady-state; not actively evaluating new solutions | Low |
| "transform" or "overhaul" | Dissatisfaction with current state; vendor displacement opportunity | High |

#### Tool and Technology Keywords

Job descriptions reveal current tech stack (what they use) and target tech stack (what they want).

**Currently Using** (stated as requirements):
- "Experience with Salesforce" → they use Salesforce; pitch Salesforce-adjacent tools
- "Proficiency in HubSpot" → they use HubSpot; pitch HubSpot integrations or alternatives
- "Experience in AWS/GCP/Azure" → cloud provider; pitch cloud-native tools

**Gap Keywords** (stated as goals, not current state):
- "Build our data pipeline from scratch" → no existing data infrastructure
- "Implement our first CRM" → no CRM; perfect timing for CRM pitch
- "Establish reporting and analytics" → currently making decisions without data
- "Automate our [process]" → manual process; software/service automation opportunity

**Struggle Keywords** (stated as problems to solve):
- "Solve our [X] challenge" → they know the problem; they need a solution
- "Work in a fast-paced, often chaotic environment" → org is disorganized; ops consulting signal
- "Deal with legacy systems" → tech debt; modernization opportunity
- "Handle high volume with limited resources" → understaffed function; outsourcing or efficiency tool signal

#### "Agency Experience Preferred" — The Golden Keyword

When a company requires or prefers that candidates have agency/vendor-side experience, it means:
- They are planning to build an in-house capability that previously lived with an agency/vendor
- They want to bring expertise in-house
- The transition period (while they recruit and onboard) is your window

**Industries where this pattern is common**:
- Marketing: "Agency experience preferred" = replacing or supplementing an agency with in-house team
- Engineering: "Consulting/services background" = building capability that was outsourced
- Finance: "Big 4 experience preferred" = formalizing finance function that was informal

---

### Level 3: Hiring Velocity and Pattern Analysis

Individual postings are interesting. Patterns reveal the strategic trajectory.

#### Velocity Signals

| Pattern | Meaning |
|---------|---------|
| 3+ new roles posted in 7 days | Hiring surge; scaling urgency |
| Same role posted multiple times | High attrition or high rejection rate; company struggling to hire |
| Role reposted after 30+ days | Couldn't fill the role; may have been rejected by candidates (company health signal) |
| 10+ roles posted simultaneously | Post-funding hiring push; immediate budget deployment |
| Roles posted across multiple functions simultaneously | Major organizational restructuring or expansion |

#### Sequence Signals

Hiring sequence reveals build order, which reveals strategic priorities and the window for adjacent services.

**Classic SaaS Build Sequence**:
```
Engineer (build product) → Designer (polish) → Marketing (acquire) → Sales (close) → CS (retain)
```

If a SaaS company is currently hiring Marketing and hasn't posted Sales roles yet, they are 60–90 days from a sales hiring push. If you sell to sales orgs, your window is now.

**Classic Agency Build Sequence**:
```
Client success → Delivery (role-specific) → Business development → Operations
```

**Classic E-commerce Build Sequence**:
```
Tech (website/platform) → Marketing (acquisition) → Logistics/ops → Customer support
```

#### Function Absence Signal

If a company has 50 employees and no recent postings for a key function, either:
a) They are outsourcing that function (they are a current or potential vendor client), or
b) They are about to build it in-house (they will soon stop outsourcing)

This is the "preemptive pitch" window: before they decide to build in-house, pitch why outsourcing is better at their stage.

---

## 3. CLIENT CONTEXTUALIZATION BY INDUSTRY

### How to Build a Role-to-Intent Map for Any Client

**Step 1**: List all the roles that would indicate a company needs the client's offering.
**Step 2**: For each role, write the sentence that connects that role to the offering.
**Step 3**: Identify the specific JD keywords that elevate the signal strength.
**Step 4**: Set the base intent score for each role-keyword combination.

### Examples Across Industries

#### For a B2B Outbound Agency (like this framework's context)

| Role Being Hired | Connection to Offering | Intent Score |
|-----------------|----------------------|-------------|
| VP of Sales | New VP will evaluate entire sales pipeline and process | 9 |
| Head of Business Development | They are building outbound capability; may prefer agency | 8 |
| SDR (first one) | Company moving to outbound; likely needs process help | 8 |
| Growth Marketing Manager | Growth-stage company building systematic acquisition | 7 |
| Revenue Operations Manager | Formalizing revenue stack; needs pipeline data | 6 |

**Killer JD keywords**: "build our outbound motion," "establish pipeline from scratch," "first sales hire," "0-to-1 sales process," "no existing CRM"

---

#### For a DevOps / Cloud Engineering Services Firm

| Role Being Hired | Connection to Offering | Intent Score |
|-----------------|----------------------|-------------|
| Head of Infrastructure | Building or overhauling infra; outsourcing window | 9 |
| DevOps Engineer (first) | Currently no DevOps; all infra is manual/ad-hoc | 9 |
| Cloud Architect | Moving to cloud; needs architecture guidance | 8 |
| SRE (first) | Moving to reliability engineering; complex infra | 8 |
| Platform Engineering Lead | Building internal developer platform | 7 |

**Killer JD keywords**: "build our cloud infrastructure from scratch," "migrate from on-premise," "no existing DevOps process," "scale to enterprise," "kubernetes experience"

---

#### For a Data Analytics / BI Consultancy

| Role Being Hired | Connection to Offering | Intent Score |
|-----------------|----------------------|-------------|
| Head of Data / Analytics | Building analytics function from zero | 10 |
| Data Engineer (first) | No existing data pipeline | 9 |
| Analytics Engineer | Transitioning from ad-hoc to systematic data | 8 |
| Business Intelligence Analyst | Need reporting infrastructure | 7 |
| Data Scientist (first) | Moving to ML; needs data foundation first | 7 |

**Killer JD keywords**: "build our data warehouse from scratch," "implement our first BI tool," "we currently use spreadsheets," "establish data-driven culture," "no existing analytics infrastructure"

---

#### For an HR Software Platform

| Role Being Hired | Connection to Offering | Intent Score |
|-----------------|----------------------|-------------|
| Head of People / HR Director | Building HR function; needs tools | 10 |
| HR Business Partner (first) | HRBP suggests scaling company; needs HR software | 8 |
| Payroll Specialist | Moving from manual payroll to software | 9 |
| Recruiter (multiple) | Scaling hiring; needs ATS | 8 |
| Compensation & Benefits Specialist | Formalizing comp structure; needs HRMS | 7 |

**Killer JD keywords**: "set up our HR function," "implement payroll software," "build our people operations," "scale from 50 to 200 employees," "establish performance management"

---

#### For a Legal / Compliance Consultancy

| Role Being Hired | Connection to Offering | Intent Score |
|-----------------|----------------------|-------------|
| General Counsel / Legal Head | Bringing legal in-house; will audit existing external advisors | 9 |
| Compliance Manager (first) | Building compliance function; needs frameworks | 9 |
| Contract Manager | Scaling deal volume; needs contract process | 8 |
| Data Protection Officer | GDPR/DPDP compliance being formalized | 9 |
| Company Secretary | MCA compliance function being built | 8 |

**Killer JD keywords**: "build our compliance program," "GDPR/DPDP," "first legal hire," "establish policies and procedures," "create from scratch"

---

## 4. DATA SOURCES — COMPLETE REFERENCE

### 4.1 LinkedIn Jobs

**Coverage**: Global, best for mid-to-senior roles, most complete in English-language markets
**Free Tier**: Limited scraping, no official jobs API for data extraction
**LinkedIn Sales Navigator**: Can filter companies by hiring activity
**Scraping Method**: Playwright/Puppeteer + rotating proxies; target company job pages

**Endpoint pattern**:
```
https://www.linkedin.com/jobs/search/?keywords={role}&f_C={company_id}&f_TPR=r604800
```
(r604800 = past week; r2592000 = past month)

**Key fields to collect:** job title, company name, posting date, location, seniority level, full description text, applicant count.

### 4.2 Indeed

**Coverage**: Broader than LinkedIn for volume; less seniority signal
**API**: Indeed Publisher API (free, limited). Better to use RSS feeds.
**RSS**: `https://www.indeed.com/rss?q={title}&l={location}&fromage=7`
**India**: `https://www.indeed.co.in/rss?q={title}&l={location}`

### 4.3 Naukri.com (India)

**Coverage**: Best for Indian mid-market hiring signals; most Indian companies post here
**No official API**: Requires scraping
**Scraping approach**: Playwright headless browser + captcha solving service (2captcha or Anti-captcha)
**Proxy requirements**: Indian IP proxies for stable access

**Key URL pattern**:
```
https://www.naukri.com/{role-keywords}-jobs-in-{location}?src=jobsearchDesk&qp={encoded_params}
```

### 4.4 Company Career Pages (Direct)

**Why This Matters**: Companies often post roles on their own website before they appear on aggregators. This gives you a 24–72 hour advantage.

**Implementation**:
1. Build a list of target company career page URLs (e.g., `company.com/careers`, `company.com/jobs`)
2. Store last-seen HTML hash for each page
3. Daily: fetch each page, compare hash to stored hash
4. If changed: parse the page for new/removed postings
5. Alert and process new postings

**Tool**: Changedetection.io (open source, self-hostable) or custom Playwright scraper

### 4.5 Google Jobs

**What it is**: Google aggregates jobs from multiple sources including company career pages
**API**: No direct API for extraction; use SerpApi Google Jobs endpoint
**Cost**: SerpApi — $50/month for 5,000 searches
**Endpoint**: `GET https://serpapi.com/search?engine=google_jobs&q={role}+{company}&gl=in`

### 4.6 Wellfound (formerly AngelList Talent) — Startup-Specific

**Coverage**: Best for early-stage startups (seed to Series B)
**Why valuable**: Startups often post here first; very fresh hiring signals for startup ecosystem
**Access**: Scraping; no official API for third-party data extraction

### 4.7 Glassdoor

**Why valuable**: Glassdoor job postings often include more detail than LinkedIn; also reveals company culture issues (which can be a pain signal — Signal 08 overlap)
**API**: Glassdoor Job Listings API (limited free tier)

---

## 5. READING A JOB DESCRIPTION — WHAT TO LOOK FOR

When you open a job description, extract these 8 dimensions by reading the text:

1. **Role title** — normalized (VP Marketing = VP of Marketing)
2. **Function** — what department/capability is this (marketing, engineering, sales, HR, data, etc.)
3. **Build state** — is this role about building something new or maintaining something existing?
4. **Current tools** — what tools does the JD say they already use (stated as requirements)
5. **Target tools** — what tools do they want to implement (stated as goals)
6. **Intent keywords** — the specific language that signals greenfield vs. scale vs. replace
7. **Seniority** — leadership hire (VP/Director/Head) vs. individual contributor
8. **Urgency** — "immediate start," "ASAP," "contract-to-hire" signals active need

**Build state keywords to look for:**
- **Build/Greenfield:** "build from scratch," "establish," "create from zero," "first hire," "founding," "set up," "define," "own and develop," "ground up," "zero to one," "no existing"
- **Scale:** "scale," "grow," "expand," "optimize," "accelerate," "take to next level"
- **Maintain/Steady:** "manage and maintain," "support," "run day-to-day," "oversee"
- **Transform:** "overhaul," "transform," "replace," "rebuild"

**Agency preference check:** look for phrases like "agency experience preferred/required," "consulting background," "client-facing experience" — this signals the company is considering bringing something in-house or supplementing an agency.

---

## 6. COMPLETE AUTOMATION ARCHITECTURE

### System Design

```
[Job Board Crawlers]
    ├── LinkedIn Jobs Scraper (daily, per target company)
    ├── Indeed RSS Monitor (daily, keyword-based)
    ├── Naukri Scraper (India, daily)
    ├── Company Career Page Watcher (daily, hash comparison)
    └── Wellfound Startup Jobs Scraper (daily)
            |
            v
[Deduplication Layer]
    - Check job_id + company_id against existing database
    - Prevent duplicate processing
            |
            v
[NLP Processing Layer]
    - Parse job description
    - Extract: title, function, build_state, tools, keywords
    - Calculate greenfield_score
    - Check agency_preference
            |
            v
[Company Enrichment Layer]
    - Fetch company profile from Apollo/Clearbit/Proxycurl
    - Get: industry, employee count, funding stage, location
    - Calculate ICP match score
            |
            v
[Intent Scoring Engine]
    - Base score (role title)
    - NLP modifier (greenfield keywords, agency preference)
    - ICP match modifier
    - Freshness multiplier
    - Hiring velocity bonus (if multiple roles from same company)
            |
            v
[Contact Discovery]
    - Identify decision-maker to approach (based on role context)
    - Find contact via Apollo/Hunter
    - Verify on LinkedIn
            |
            v
[Pipeline Addition]
    - Add to CRM with all tags and scores
    - Generate personalized outreach angle
    - Route to appropriate outreach sequence
```

### Hiring Velocity Assessment

When reviewing a company's job postings, note the pattern:
- **5+ new roles in 7 days** → Hiring surge (1.5x score boost)
- **Leadership hire + IC hires in same function** → Leader-led function build (1.4x)
- **Roles across 3+ functions simultaneously** → Broad expansion (1.2x)
- **3–4 roles in 7 days** → Active growth (1.3x)

---

## 7. SCORING MODEL — DETAILED MATRIX

### Base Score by Role Category

| Role Category | Base Score | Condition |
|--------------|-----------|-----------|
| C-Suite (CEO, CTO, CMO, CFO, CRO) | 9 | First hire of this type at company |
| C-Suite replacement/succession | 7 | Existing function; new leader evaluating vendors |
| VP / Head of [function] — first hire | 9 | Building function from scratch |
| VP / Head of [function] — scaling | 7 | Function exists; capacity increase |
| Director — first hire in function | 8 | Function formalization stage |
| Director — team expansion | 6 | Growth within existing function |
| Senior Manager — greenfield | 7 | Function building at mid-level |
| Manager — first hire | 6 | Operational function being created |
| IC roles (engineer, analyst, specialist) — cluster of 3+ | 7 | Volume hiring = function build |
| IC roles — single posting | 3 | Standard backfill or minor expansion |

### Keyword Modifiers (Additive to Base Score)

| Keyword / Pattern | Score Modifier |
|------------------|---------------|
| "build from scratch" / "from the ground up" | +3 |
| "first [role] hire" / "founding team" | +4 |
| "no existing [function]" / "currently we use spreadsheets" | +3 |
| "agency experience preferred" | +4 (if agency client) / +2 (other clients) |
| "replace current [tool/process]" | +3 |
| "looking for someone to own this entirely" | +2 |
| "immediate start" / "ASAP" | +2 (urgency modifier) |
| "zero to one" | +3 |
| Lists your client's exact tool/competitor | +2 (tool fit) |
| "rapid growth" / "scaling fast" | +1 |

### Velocity Bonuses (Applied at Company Level)

| Pattern | Multiplier |
|---------|-----------|
| 5+ roles posted in 7 days | 1.5x |
| 3–4 roles posted in 7 days | 1.3x |
| Roles across 3+ functions simultaneously | 1.2x |
| Leadership hire + IC hires in same function | 1.4x |

---

## 8. OUTREACH TEMPLATES BY HIRING SIGNAL TYPE

### Template 01: First CMO / Head of Marketing Hire

**Subject**: "Noticed {company}'s first marketing hire — one thing worth knowing"

```
Hi {first_name},

I saw {company} is building out their marketing function for the first time.

At this stage, the biggest decision is usually whether to go full in-house, agency, or hybrid — and most companies make this decision reactively rather than strategically.

We've helped {N} companies at exactly {company}'s stage (post-{stage}, building marketing from zero) figure out the right model. The answer isn't the same for everyone.

Worth a 20-minute call to think it through?

{sender_name}
```

---

### Template 02: "Build from Scratch" JD Keyword Detected

**Subject**: "Re: your {role} search — one pattern we've seen"

```
Hi {first_name},

I came across your listing for a {role} at {company} — specifically the part about building [specific function] from the ground up.

That's one of our favorite challenges to work on. We've helped {similar_company_1} and {similar_company_2} do exactly this — both post-{round}, similar size to where {company} is now.

Happy to share a few patterns that saved them significant time and cost if you're still figuring out the structure.

No pitch — just might be useful context.

{sender_name}
```

---

### Template 03: "Agency Experience Preferred" JD Detected

**Subject**: "{company} looking for agency experience — we might be able to shortcut this"

```
Hi {first_name},

I noticed your {role} posting mentions preferring someone with agency experience.

That usually means you're looking to bring a specific capability in-house that's currently being delivered externally — or you want someone who's seen how it's done at scale.

We work with companies at exactly this transition point. Rather than waiting to hire and onboard, some companies find it more efficient to run the function with us for 90 days while they hire — faster proof of concept, easier handoff.

Worth a conversation?

{sender_name}
```

---

### Template 04: Hiring Surge Detected (Multiple Roles in One Week)

**Subject**: "{company} is scaling fast — [specific function] usually breaks first"

```
Hi {first_name},

I noticed {company} has posted {N} new roles in the past week. That level of growth is exciting and usually means a specific type of infrastructure challenge is coming.

Based on the mix of roles you're hiring — [engineering + sales + ops] — the [specific function, e.g., RevOps] typically becomes the bottleneck around your next {N} hires.

We've helped {company_1} and {company_2} get ahead of this before it became a crisis. Happy to share what broke for them and what didn't.

{sender_name}
```

---

### Template 05: First SDR / BDR Hire (Outbound Sales Signal)

**Subject**: "{company} building outbound — a few things worth knowing"

```
Hi {first_name},

I saw {company} is hiring its first SDR. That's a pivotal move — going from referral/inbound to systematic outbound is one of the hardest transitions at your stage.

The average first SDR takes 3–4 months to ramp, and most early outbound efforts underperform because the process, tooling, and messaging weren't defined before the hire.

We've helped {N} companies compress that ramp from 4 months to 6 weeks by getting the infrastructure right before the hire comes in.

Would it be useful to talk through what we've seen work?

{sender_name}
```

---

## 9. EDGE CASES AND PITFALLS

### Pitfall 01: Ghost Jobs

**Problem**: Many companies post jobs they never intend to fill — for employer branding, talent pipeline building, or investor signaling. A ghost job is a false signal.

**Detection**:
- Job posted >60 days with no change in applicant count = possible ghost
- Same role reposted every 30 days for 6+ months = either very hard to fill or ghost
- Company has no other recent hires in their employee count data = possible ghost

**Solution**: Cross-validate with LinkedIn employee count growth. If the company hasn't grown in headcount despite 10 job postings over 3 months, likely ghost jobs.

### Pitfall 02: Job Boards with Stale Data

**Problem**: Indeed and other aggregators sometimes show job postings months after they were filled. Their data pipeline can have significant lags.

**Solution**: Always check the original source (LinkedIn or company career page) for posting freshness. Discard jobs older than 45 days unless there's a specific reason to process them.

### Pitfall 03: Misclassifying Replacement vs. New Hires

**Problem**: A company posting for "Head of Marketing" might be replacing an existing CMO, not building the function from scratch. Your outreach angle will be wrong if you assume greenfield when it's replacement.

**Solution**:
- Check current employee list on LinkedIn: does the company already have someone in this role?
- If yes = replacement/departure signal (different outreach angle: vendor evaluation is happening)
- If no = first hire signal (greenfield outreach angle)

### Pitfall 04: Reaching Out to the Person Being Replaced

**Problem**: When a company is hiring a Head of Marketing, you don't want to reach out to the current marketing head (who is being replaced) because they have no decision-making authority.

**Solution**: In replacement scenarios, reach out to the CEO or whoever is doing the interim work. In new-hire scenarios, reach out post-hire to the incoming leader.

### Pitfall 05: International Job Boards for India-Focused Clients

**Problem**: Many Indian companies post on LinkedIn in English, but their actual hiring is through Naukri, which has different data. You may miss signals if you only monitor LinkedIn.

**Solution**: For India-focused clients, mandatory monitoring of both LinkedIn AND Naukri. Consider also Shine.com and Apna for specific role types.

---

---

## 11. INTEGRATION WITH OTHER SIGNALS

### Hiring Intent + Trigger Event (Signal 01)
**Scenario**: Company received Series A (Signal 01) AND is now posting 10+ new roles (Signal 02).
**Insight**: The funding is being deployed into hiring — the company is in active build mode across all functions.
**Composite angle**: "Your Series A + your current hiring tells us you're building [X] — we can help you skip the 3-month ramp."

### Hiring Intent + Content Signals (Signal 03)
**Scenario**: Company is hiring a Head of Marketing AND the CEO is posting about marketing challenges on LinkedIn.
**Insight**: The leadership cares about this function AND is actively building it. Double confirmation.
**Composite angle**: "I saw {CEO}'s post about [marketing challenge] AND noticed you're hiring for Head of Marketing — we work on exactly this intersection."

### Hiring Intent + Pain Expression (Signal 08)
**Scenario**: Company posts for DevOps Engineer AND a developer at the company posted on Reddit about "our infrastructure is a mess."
**Insight**: The hire is reactive to an acknowledged internal problem. Maximum urgency.
**Composite angle**: "I noticed you're hiring a DevOps engineer — the Reddit post from your engineer about [specific infra problem] suggests there's some urgency here."

### Hiring Intent + Tech Stack Signal (Signal 05)
**Scenario**: Company's JD mentions "experience with Salesforce required" AND their BuiltWith profile shows they just started using Salesforce 2 months ago.
**Insight**: They recently adopted Salesforce and are now hiring to maximize it. They need training, customization, or integrations.
**Composite angle**: "I noticed {company} recently adopted Salesforce AND is now hiring someone to run it — the biggest mistake companies make at this stage is not setting up the right architecture before the first full-time hire."

---

## 12. METRICS AND KPIs

### Signal Performance Benchmarks

| Metric | Target |
|--------|--------|
| Jobs processed daily | All new postings for watchlist + ICP companies |
| Greenfield jobs as % of total | 15–25% (these are highest value) |
| Jobs passing scoring threshold | 20–30% of total processed |
| Response rate to hiring-signal outreach | 15–25% |
| Meeting conversion from hiring signal pipeline | 35–50% |
| Average days from posting to outreach | <48 hours |
| False positive rate (irrelevant jobs scored high) | <10% |

### Signal Quality Improvement Loop

**Weekly Review**:
- Which role titles generated the most replies?
- Which JD keywords correlated with meeting conversion?
- Are there new role titles to add to the intent map?

**Monthly Calibration**:
- Recalibrate base scores based on conversion data
- Update keyword dictionaries with new patterns observed
- Review client-specific role-to-intent maps for accuracy

---

*This is the living reference document for Signal 02. Update the role-intent maps after each client onboarding and each campaign cycle.*
