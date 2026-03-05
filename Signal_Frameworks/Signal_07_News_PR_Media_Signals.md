# Signal Category 07: News, PR & Media Signals
## Complete Framework, Skill Guide & Tool-Builder Reference

---

> **SYSTEM CONNECTIONS — HOW THIS FILE FITS**
> - **Activated by:** Process Framework Q6 (Signal Priority Map) when ranked in top 5–6
> - **Configured by:** client.md Section 2 (Offering → what type of news indicates a company needs this), Section 4 (Target Company Profile → geography determines publication list; industries determine news alert keywords), Section 6 Signal Run N (high_intent_keywords, publication RSS list, company watchlist for targeted monitoring)
> - **Executed by:** Working Framework Signal Run N → fetches Google News RSS + industry publication RSS feeds; matches articles against keywords from client.md S6/RunN; extracts company + event details; references this file's RSS Feed Aggregation System
> - **Output use:** Article URL + headline excerpt go into Output Sheet "Signal Details" → Used as outreach opener ("I saw the TechCrunch piece on your Series B...")
> - **Full system map:** See `/Outbound/SYSTEM_ARCHITECTURE.md`

---

## 1. WHAT THIS SIGNAL IS AND WHY IT EXISTS

### Why News is a Reliable Intent Signal

A company appearing in the news is almost always the result of a change. Press releases announce decisions. Media articles document events. News is, by definition, about what is new — what changed.

And change, as established in Signal 01 (Trigger Events), is the precursor to buying decisions. The difference between Signal 01 and Signal 07 is the source: Signal 01 catches changes from operational data sources (filings, funding databases, hiring platforms). Signal 07 catches changes from media sources — which often have richer detail, cleaner narrative, and the added benefit of providing a natural, non-invasive outreach hook.

Saying "I saw your announcement in TechCrunch" is a powerful opening. It positions you as informed, plugged into their industry, and not random. It signals that you did your homework. The news article is the bridge from cold to warm.

### The Three News Signal Types and Their Different Uses

| Signal Type | Definition | Intent Implication | Outreach Strategy |
|------------|-----------|-------------------|------------------|
| Self-generated news | Press releases, company blogs, official announcements | Company is in control; message is strategic | Reference the specific announcement with context about implications |
| Earned media | Third-party journalist feature, analyst report | Validation moment; company is growing/relevant | Lead with congratulations + add a perspective they might not have considered |
| Reactive news | Crisis, controversy, response to external event | Urgency; company is in defensive mode | Lead with empathy and immediate value, not a sales pitch |

---

## 2. COMPLETE NEWS SIGNAL TAXONOMY

### 2.1 Self-Generated News — Press Releases and Official Announcements

These are the most information-rich signals because the company chose exactly what to say. Every word in a press release is deliberate.

#### Funding Announcements

**What's available in a funding press release**:
- Amount raised
- Lead investor (and therefore the company's network/pedigree)
- Use of proceeds (explicit strategic direction: "to expand sales team," "to enter new markets," "to build the product")
- Company's articulated vision and current traction metrics
- Quote from CEO/founder (reveals personality, priorities, and language they use)
- Quote from investor (reveals how investors see the company = what they'll be held accountable to)

**What to extract for outreach**:
1. The "use of proceeds" statement — directly tells you what they will spend money on
2. The metrics mentioned — tells you what they track and value
3. The CEO quote — gives you their language to reflect back in outreach
4. The investor's thesis — tells you what growth narrative they're committed to

**Example extraction**:
```
Press Release: "XYZ Corp raises $8M Series A to accelerate enterprise sales and expand to Southeast Asia"
Investor quote: "XYZ has demonstrated incredible product-market fit in India. This funding will help them systematize their go-to-market and capture the SEA opportunity."

Extracted signals:
- Use of proceeds: enterprise sales acceleration, SEA expansion
- Adjacent needs: enterprise sales process, SEA market entry, GTM consulting
- CEO language: (from their quote) "this funding validates our thesis that [specific approach]"
- Investor thesis: "systematize go-to-market" = explicit investment mandate in GTM
```

#### Product Launch Announcements

**What to extract**:
- Target market for the new product (tells you who's in scope)
- Current pain the product addresses (tells you what problems are on their mind)
- Technology stack mentioned (overlap with Signal 05)
- Partnership announcements embedded in the launch (new relationships = new requirements)

#### Partnership Announcements

**Why partnerships are underappreciated signals**:
- A new partnership creates integration requirements
- Both parties in the partnership now have expanded responsibilities
- Channel partnerships = new sales motion = new sales ops needs
- Technology integrations = technical integration requirements
- Co-marketing partnerships = marketing ops requirements

**What to extract from partnership news**:
- Which company is the "junior" partner (they are more likely to need help)
- What the partnership requires them to do that they may not be set up for
- Whether this is a new type of partnership for them (indicates new capabilities needed)

#### Expansion Announcements

**Types of expansion news**:
- New city/country office
- New market segment (SMB → Enterprise, or vice versa)
- New product line or service offering
- New distribution channel

**Adjacent needs by expansion type**:
| Expansion Type | Adjacent Need |
|---------------|---------------|
| New geographic office | Local compliance, local HR, local marketing, IT infrastructure |
| SMB → Enterprise | Enterprise sales process, security compliance, customer success |
| New product line | Additional go-to-market, new technical capabilities |
| New distribution channel | Channel management tools, partner onboarding |

---

### 2.2 Earned Media — Journalist Features and Analyst Reports

Earned media reveals things that self-generated news doesn't: third-party assessment, comparative context, and sometimes details the company didn't choose to share.

#### Feature Articles in Industry Publications

When TechCrunch, YourStory, Inc42, or The Ken features a company, it signals:
1. The company is at a stage of growth that makes it newsworthy
2. They are visible enough to attract media attention
3. They are likely in an active growth phase where buying decisions happen

**What to extract from feature articles**:
- The journalist's characterization of the company's growth trajectory
- Challenges mentioned (often journalists ask about "what keeps you up at night")
- Competitive context (who are their direct competitors named? This tells you the landscape)
- Metrics that contextualize their stage
- Leadership quotes about strategic priorities

#### Analyst Reports

When Gartner, Forrester, IDC, or sector-specific analysts mention a company, it signals enterprise-readiness and institutional market awareness.

**Why analyst mentions create buying opportunities**:
- Analyst coverage drives enterprise procurement consideration
- Being in a Gartner Magic Quadrant = enterprise salespeople now have permission to pitch you
- If a company is newly added to an analyst report = they are in enterprise market-entry mode

#### Award and Recognition News

While awards by themselves are weak signals, specific awards indicate specific achievements:

| Award Type | Signal |
|-----------|--------|
| "Best Place to Work" award | They prioritize culture; employer branding is an asset |
| "Fastest Growing Company" award | Scale creates operational needs |
| "Innovation in [category]" award | They are investing in technology |
| "Compliance/Ethics" award | Compliance is a differentiator for them |
| Deloitte Fast 50 / Economic Times rankings | Significant scale milestone; institutional recognition |

---

### 2.3 Reactive News — Crisis, Controversy, and Response

Reactive news signals urgent, unplanned needs. These are the most time-sensitive signals in this category.

**Types of Reactive News Signals**:

#### Data Breach / Security Incident
- Immediately triggers: security audit need, PR crisis management, legal/compliance consulting, customer communication management
- **Approach**: Empathy first. Acknowledgment of the difficulty. Offer specific, immediate help. No opportunism.

#### Regulatory Fine or Compliance Failure
- Triggers: compliance consulting, legal advisory, process overhaul
- **Approach**: "We help companies ensure this doesn't happen again" — future-focused, not blame-based

#### Leadership Scandal or PR Crisis
- Triggers: PR/communications consulting, crisis management, employer brand repair
- **Approach**: Very careful tone. Lead with "I hope your team is navigating this well" — not a pitch.

#### Supply Chain or Operational Disruption
- Triggers: operations consulting, alternative vendor identification, resilience planning
- **Approach**: "We work with companies on operational resilience — might be useful to compare notes"

**CRITICAL NOTE on Reactive News**: These signals require extreme tact. The company is in a difficult moment. Any outreach that seems opportunistic will create a strong negative reaction. The tone must be human, empathetic, and value-first. Never lead with a product pitch in a crisis context.

---

## 3. DATA SOURCES — COMPLETE REFERENCE

### 3.1 Google News and Google Alerts

**Google Alerts Setup** (Free):
- Create alerts for: company names, executive names, industry keywords + "India" + current year
- Delivery: email (parse via IMAP/Gmail API) or RSS feed
- Coverage: Google's full news index — comprehensive

**Google News API**:
- Unofficial: Parse Google News RSS directly — `https://news.google.com/rss/search?q={query}`
- Via SerpApi: `GET /search?engine=google_news&q={query}` — structured JSON, $50/month

**Query Templates**:
```
# Funding news
"{company_name}" AND (raised OR "series" OR "funding" OR invested)

# Expansion news
"{company_name}" AND (expanded OR "new office" OR launched OR "new market")

# Leadership changes
"{company_name}" AND (appointed OR "joins as" OR "new CEO" OR "new CMO")

# Industry-wide triggers (for finding new prospects)
"{industry_keyword}" AND (compliance OR regulation OR "new standard") site:economictimes.com OR site:yourstory.com
```

### 3.2 Industry-Specific Publications (India)

| Publication | Coverage | RSS / API |
|------------|---------|----------|
| YourStory | Indian startups, funding, launches | RSS available |
| Inc42 | Indian tech startups | RSS available |
| The Ken | Deep-dive Indian business journalism | RSS (subscriber) |
| Economic Times Startup | India's largest business newspaper startups section | RSS available |
| Mint Lounge (startup coverage) | Indian business | RSS available |
| VCCircle | Indian startup funding and M&A | RSS available |
| TechCrunch (India coverage) | Global; covers Indian unicorns and beyond | RSS available |
| Entrackr | Indian tech funding, company news | RSS available |

### 3.3 Global Tech Publications

| Publication | Coverage | RSS / API |
|------------|---------|----------|
| TechCrunch | Global startups | RSS available |
| VentureBeat | Tech and business | RSS available |
| Business Insider | Business and tech broadly | RSS available |
| Bloomberg Technology | Enterprise and fintech | API (expensive) / RSS |
| The Information | Deep tech journalism (paid) | Limited RSS |
| Protocol / Rest of World | Tech in emerging markets | RSS available |

### 3.4 Press Release Wires

Press releases from companies are often distributed through wires before media picks them up. Monitoring wires gives you a 2–48 hour advantage over waiting for journalist coverage.

| Wire Service | Coverage | Access |
|------------|---------|--------|
| PR Newswire | Global | Free RSS + search |
| Business Wire | Global | Free RSS + search |
| Globe Newswire | Global | Free RSS + search |
| PRWeb | SMB-focused | Free |
| BusinessStandard PR | India | Free monitoring |

**Wire Monitoring Endpoint**:
```
PR Newswire RSS: https://www.prnewswire.com/rss/news-releases-list.rss
Business Wire RSS: https://www.businesswire.com/rss/home/?rss=G22&_LID=index
Filter by: industry keywords, location (India), company size signals (funding amount > threshold)
```

### 3.5 Podcast Monitoring

Podcast appearances often contain the richest signal data — founders are asked probing questions and reveal challenges candidly.

**Tools**:
- Listen Notes API: `GET /api/v2/search?q={keyword}&type=episode` — searches 2M+ podcast episodes
- Podchaser API: Similar coverage
- Spotify Podcast API: Limited, no search by transcript
- Kgrid.io: Transcript search across major podcasts

**What to search for**:
- Company names in episode titles or descriptions
- Executive names
- Keywords that indicate pain ("struggling with," "the challenge is")
- Specific tools or platforms mentioned

---

## 4. HOW TO MONITOR NEWS

### Daily Monitoring Approach

For each client campaign, monitor two types of sources daily:

**Watchlist companies** — search Google News by company name combined with keywords: raised, funding, acquired, launched, expanded, appointed, hired, partnership. Check within the last 24–48 hours.

**Industry discovery** — search Google News or publication RSS feeds using industry keywords to find new companies showing relevant trigger events. This is how new prospects surface from news rather than from a predefined list.

**What to extract from each article:**
- Company name and what changed
- The specific signal type (funding / expansion / leadership / product)
- The strategic implication (what they will likely need next)
- A direct quote or specific detail from the article to use in outreach opening

### RSS Sources to Check

Open these publications' RSS feeds or search their sites directly:
- India: YourStory, Inc42, Entrackr, VCCircle, Economic Times Startups
- Global: TechCrunch, VentureBeat
- Press wires: PR Newswire, Business Wire (for official company announcements before media picks them up)

**Classify each item as:** self-generated (press release/announcement), earned media (journalist feature), or reactive (crisis/controversy) — each requires different outreach tone.

---

## 5. OUTREACH TEMPLATES

### Template 01: Funding Announcement (Earned Media)

**Context**: Company announced Series B in TechCrunch

**Subject**: "Congrats on the Series B — one thing usually follows"

```
Hi {first_name},

Saw the TechCrunch piece on {company}'s Series B. Congratulations — {amount} is a strong round and the investor lineup is impressive.

I noticed the announcement mentioned {specific_use_of_proceeds, e.g., "scaling the enterprise sales team"}. That's exactly the phase where [specific service] becomes the difference between a smooth scaling process and a painful one.

We've worked with {company_1} and {company_2} post-{round} on exactly this. Happy to share a few patterns from those experiences if useful.

{sender_name}
```

---

### Template 02: Expansion Announcement

**Context**: Company announced expansion to Southeast Asia

**Subject**: "Congrats on the SEA expansion — a few things worth knowing"

```
Hi {first_name},

Read about {company}'s move into Southeast Asia. That's a big and exciting milestone.

The operational and compliance landscape in SEA is different from India in ways that aren't always obvious until they bite you — [specific example relevant to client's offering].

We've helped {N} Indian companies navigate their first international expansion. Happy to share what we've seen, no obligation.

{sender_name}
```

---

### Template 03: Leadership Feature (CEO/Founder Profiled in Media)

**Context**: CEO profiled in Inc42 talking about growth plans

**Subject**: "Read your Inc42 profile — a thought on {specific_point}"

```
Hi {first_name},

I read your feature in Inc42. Your point about {specific_quote_or_topic} caught my attention — it's something we see consistently in companies at your stage.

[Brief, specific, non-obvious perspective on that point].

We work with [type of company] on [related service]. Not sure if it's relevant to what you're building, but the connection seemed worth mentioning.

{sender_name}
```

---

### Template 04: Crisis/Reactive News (Very Careful Tone)

**Context**: Company had a data incident or regulatory issue

**Subject**: "Re: the recent news at {company}"

```
Hi {first_name},

I saw the news about {company} recently. These situations are difficult — both externally and for the internal team.

I'm not reaching out to pitch anything. We work with companies on [relevant service] and have helped teams navigate similar situations. If it would be useful to talk to someone who's been in these situations before, I'm available.

No agenda other than that.

{sender_name}
```

---

## 6. EDGE CASES AND PITFALLS

### Pitfall 01: News About Different Companies With Same Name

**Problem**: Company name matches in article but it's a different entity.

**Solution**: Always cross-reference the company mentioned with an identifier (domain, city, industry) before processing. Use NER (named entity recognition) to extract company name + location + industry for disambiguation.

### Pitfall 02: Old News Recirculated

**Problem**: Articles are sometimes republished, shared, or referenced months/years later. The news event may be old even if the article URL is new.

**Solution**: Extract the event date from the article body, not just the publication date. An article published today may reference funding that was announced months ago.

### Pitfall 03: Rumors vs. Confirmed News

**Problem**: Some publications publish speculation or "sources say" articles that don't represent confirmed company decisions.

**Solution**: Apply a source credibility filter. Weight confirmed facts from official company statements higher than "sources say" journalism. Add an "unconfirmed" flag to speculative news items and reduce their score by 50%.

### Pitfall 04: High Volume of Irrelevant News for Common Company Names

**Problem**: Monitoring for "Zomato" or "Reliance" will produce hundreds of articles, most irrelevant.

**Solution**: Add specificity to queries. Instead of just the company name, use `"{company_name}" AND ("{relevant_keyword_1}" OR "{relevant_keyword_2}")`. For large companies, focus on specific product lines or geographic markets.

---

## 7. METRICS AND KPIs

| Metric | Target |
|--------|--------|
| News items processed daily | 50–200 |
| Items passing relevance filter | 15–25% |
| Articles triggering pipeline entries | 5–15 per day |
| Response rate to news-based outreach | 18–28% |
| Detection-to-outreach time | <24 hours for high-priority news |
| Source diversity (% from multiple publications) | Monitor to ensure breadth |

---

*Living reference for Signal 07. Update keyword libraries and source lists as publications and media landscape evolves.*
