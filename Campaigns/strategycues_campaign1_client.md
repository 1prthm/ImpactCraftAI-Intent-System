# Campaign Configuration — StrategyCues Campaign 1

## Section 1: Core Offering
- **Campaign ID**: strategycues_campaign1
- **Company Name**: StrategyCues
- **Product/Service Being Campaigned**: Revenue Management Consulting Services for Short-Term Rental operators
- **Problem Solved (Buyer's Language)**: Properties not hitting their revenue potential — low OTA visibility, inconsistent occupancy, and pricing that leaves money on the table
- **Cost of Inaction**: Every empty night is lost revenue that never comes back; competitors with proper revenue management are outranking you on OTAs and capturing your bookings

---

## Section 2: System Architecture — Seeds vs Pipeline

This campaign uses a two-tier prospecting system. Seeds and Pipeline serve different purposes and are scored differently.

### Seeds (Seed Database)
- **Who they are**: Competitors, industry influencers, thought leaders, and operators in the STR/revenue management space — people whose AUDIENCE is our target
- **Examples**: PriceLabs employees, Beyond Pricing team, STR revenue consultants, vacation rental industry influencers, property tech founders
- **Purpose**: We don't sell to seeds. We mine their LinkedIn engagement (post reactions, comments, activity) to find our actual prospects
- **Scoring**: Seed Relevance Score — measures how useful this seed is as a source of prospects
  - Industry Relevance (30%): Does their profile match STR/revenue management/hospitality?
  - Content Relevance (30%): Are their posts about the industry?
  - Content Volume (10%): How actively do they post?
  - Influence (30%): Do they create educational/thought-leadership content that attracts property operators?
- **Tiers**: High (70+), Moderate (40+), Low (20+), Irrelevant (<20)
- **Enrichment**: "Similar Profiles" adds more seeds; "Intent Pipeline" mines their engagers for prospects

### Pipeline (Pipeline Database)
- **Who they are**: The ACTUAL target audience — people who own, manage, or operate holiday homes, vacation rentals, STR properties, serviced apartments
- **Examples**: Property managers, holiday home owners, Airbnb hosts, vacation rental portfolio operators, STR operations managers
- **Purpose**: These are the people StrategyCues wants to reach — they need revenue management help
- **Scoring**: ICP Match + Intent Score — measures how well they fit the ideal customer profile AND how strong their buying signals are
- **Critical filter**: Must have property/STR industry relevance in their profile (title, headline, company, or summary). A "Founder" of a SaaS company does NOT qualify. A "Founder" of a holiday home business DOES.
- **Disqualified**: Tech/SaaS founders, competitor employees, people not in property/STR industry

---

## Section 3: Pipeline — Ideal Customer Profile (ICP)

### Who we're looking for
People who directly manage or own rental properties. Their profile must show connection to the property/STR industry.

- **Primary Title(s)**: Property Manager, General Manager, Owner, Host, Operations Manager, Portfolio Manager
- **Secondary Title(s)**: Revenue Manager, Director of Operations, Head of Revenue, Managing Director, COO, Founder, CEO
- **Seniority Level**: Any (a property manager with 5 villas is as valuable as a CEO of a rental company)
- **Department/Function**: Operations, Revenue, Property Management, Hospitality
- **Core Frustration**: Properties are not performing to potential — low OTA rankings, inconsistent occupancy rates, revenue optimization feels like guesswork

### Property/Industry Relevance Keywords (REQUIRED for pipeline entry)
Profile must contain at least one of these signals in title, headline, company name, or summary:
- Property types: property, properties, holiday home, vacation rental, short-term rental, serviced apartment, aparthotel, villa, cottage, chalet, holiday letting
- Platforms: Airbnb, VRBO, Booking.com, hospitality, accommodation, lodging
- Operations: property management, property manager, property portfolio, host, hosting, superhost, co-host
- Revenue: occupancy, revenue management, dynamic pricing, OTA, channel manager, guest experience, rental income, rental property, rental business
- Industry: real estate, travel, tourism, leisure

### Disqualification — NOT pipeline material
- Tech/SaaS/Proptech founders (these are seeds, not prospects)
- Software platform employees
- Venture capital / investors
- Marketing agencies / consulting firms (unless they manage properties)
- Competitor employees (PriceLabs, Beyond, Wheelhouse)

---

## Section 4: Target Company Profile
- **Target Industries**: Holiday Homes, Short-Term Rentals, Vacation Rentals, Serviced Apartments, Holiday Lettings, Aparthotels
- **Employee Range**: 1-500
- **Geography — Primary**: Europe, UK, Spain, Portugal, France, Italy, Greece, Croatia, Netherlands, Germany, Austria, Switzerland
- **Excluded Industries**: Real Estate Brokerage (pure), Long-Term Rentals, Hotels (chain), SaaS/Software, Proptech platforms
- **Excluded Geographies**: Asia, Africa, South America

## Section 5: Disqualification Filters
- **Role Exclusions**: Intern, Trainee, Student, Assistant, Coordinator
- **Minimum Employee Count**: 1
- **Existing Client List**: zzzing, unlockstays, stayluxx
- **Blacklist**:

## Section 6: Competitor Landscape

These are SEED sources — their audiences contain our prospects.

- Direct Competitors:
- PriceLabs
- Beyond (formerly Beyond Pricing)
- Wheelhouse
- Indirect Competitors:
- In-house revenue managers
- Do Nothing (manual pricing)

Employees and founders of these companies should be added as SEEDS, never to the pipeline.

## Section 7: Emotional Pain Points
- **Emotional Pain Points**
- low visibility on OTAs
- occupancy not where it should be
- revenue not fully optimized
- properties not reaching their potential
- struggling with dynamic pricing
- frustrated with revenue management tools
- losing bookings to better-optimized competitors
- seasonal revenue drops
- pricing feels like guesswork
- managing multiple properties across platforms is overwhelming
- no clear pricing strategy for peak vs off-peak
- guests are booking competitors instead

## Section 8: Buyer's Language
- **Buyer's Language**
- occupancy rate
- revenue per available night
- OTA ranking
- dynamic pricing
- revenue optimization
- property performance
- booking conversion
- ADR (average daily rate)
- RevPAR
- channel management
- yield management
- short-term rental
- holiday home
- vacation rental
- nightly rate
- listing optimization
- guest reviews
- cleaning turnover
- property portfolio

## Section 9: Personalization Anchors
- **Acknowledgment Points**
- Managing a portfolio of short-term rentals is complex — getting pricing and distribution right across OTAs is one of the biggest levers for growth
- Property operators juggle so many platforms and pricing decisions; having a data-driven approach changes everything
- **Case Studies Available**
- Helped zzzing optimize revenue across their portfolio with data-driven pricing strategies
- Worked with unlockstays to improve OTA visibility and occupancy rates
- Partnered with stayluxx to unlock full revenue potential of their properties

## Section 10: Signal Weights

### Pipeline Intent Signals (used for scoring pipeline leads)

| Signal | Description | Weight | Notes |
|--------|------------|--------|-------|
| S04 | Engagement Behavior | 1.0 | Base signal — how they engaged with seed content |
| S03 | Content Narrative | 1.5 | They posted about STR/revenue topics |
| S08 | Pain Expression | 2.5 | Expressed frustration with pricing/revenue/tools |

### Seed Relevance Dimensions (used for scoring seeds)

| Dimension | Weight | What it measures |
|-----------|--------|-----------------|
| Industry Relevance | 3x | Profile keywords match STR/revenue management |
| Content Relevance | 3x | Posts discuss industry topics |
| Content Volume | 1x | Posting frequency |
| Influence | 3x | Educational/thought-leadership content quality |

## Section 11: Outreach Configuration
- **Outreach Tone**: Consultative, peer-level, industry-specific — speak like someone who lives and breathes STR revenue
- **Outreach Channels**: Email, LinkedIn
- **CTA (Call to Action)**: Book a meeting

## Section 12: Personalized Messaging

### Message Template
The system generates personalized outreach messages for each qualified lead. Messages are built from campaign-level configuration combined with per-lead context (name, company, geography, engagement data).

### Required Fields
- **Intent Line**: "Operators who stay plugged into this kind of thinking are usually the ones already ahead of their pricing curve"
- **Statistic/Insight**: "30 to 35% revenue gets lost in blind spots most operators never catch"
- **Portfolio Noun**: "portfolios"
- **Company Line Template**: "If useful, I can show {company} where these usually hide."
- **No Company Fallback**: "If useful, I can show you where these usually hide."
- **CTA**: "Open to a quick breakdown?"

### Seed Topic Overrides

| Seed Name | Content Topic |
|-----------|--------------|
| Kyle Driskell | short term rental performance |
| Amiad Soto | vacation rental growth strategies |
| Steve Schwab | scaling vacation rental portfolios |
| Vered Raviv Schwarz | hospitality technology and operations |
| Mark Simpson | direct bookings and guest retention |
| Heather Bayer | vacation rental management and growth |
| S. Philip Kennard | rental operations and guest experience |
| Eric Mason | short term rental strategy |
| Simon Lehmann | hospitality industry trends |
| Tyann Marcink Hammond | guest experience in vacation rentals |
| Richard Vaughton | holiday rental performance |
| Damian Sheridan | STR market data and trends |
| Manuel Lozano | vacation rental community and growth |
| Gil Chan | luxury short term rental operations |
| Boris Pavlov | vacation rental revenue strategies |
| Oriol Plana | STR market insights |
| Neely Khan | short term rental operations |
| Ashkhen Gevondyan | travel platforms and booking innovation |

### Message Rules
- Always starts with "Hey {firstName},"
- References the seed's first name and content topic
- Includes two geography regions relevant to the lead (e.g., US/UK, EU/UK, AU/UK)
- Company name is cleaned (strips PTY LTD, LLC, Inc, Ltd, GmbH, Private Limited, etc.)
- Company must be the target-relevant company (hospitality, STR, etc.), not an unrelated position
- No em dashes, no dashes, no emojis
- Keep it simple, crisp, and intentful

### Message Format
```
Hey {firstName},

Saw you engaging with {seedFirstName}'s content around {topic}. Operators who stay plugged into this kind of thinking are usually the ones already ahead of their pricing curve.

Across the {geoPair} portfolios we support, we keep seeing the same pattern: 30 to 35% revenue gets lost in blind spots most operators never catch.

{companyLine or noCompanyLine}

Open to a quick breakdown?
```
