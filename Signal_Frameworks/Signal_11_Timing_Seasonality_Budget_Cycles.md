# Signal Category 11: Timing, Seasonality & Budget Cycle Signals
## Complete Framework, Skill Guide & Tool-Builder Reference

---

> **SYSTEM CONNECTIONS — HOW THIS FILE FITS**
> - **Activated by:** Always active — not a standalone signal run, applied as a timing multiplier overlay on all other signal scores during the Working Framework compilation phase
> - **Configured by:** client.md Section 3 (Buyer Persona → role determines timing windows), Section 4 (Target Company Profile → industry determines seasonal patterns; "Fiscal Year End" field drives budget cycle calculation), Section 9 (Volume & Metrics → campaign timeline determines which budget window we are currently in)
> - **Executed by:** Working Framework compilation phase → reads client.md timing profile, calculates `timing_score` for each lead, applies as multiplier to composite score; high-intent leads scoring >70 bypass the hold queue regardless of timing score
> - **Special property:** Does not generate leads on its own — amplifies or suppresses scores from all other signal runs; the only signal that can override a hold and force immediate outreach
> - **Full system map:** See `/Outbound/SYSTEM_ARCHITECTURE.md`

---

## 1. WHAT THIS SIGNAL IS AND WHY IT EXISTS

### Why Timing is a Signal in Its Own Right

Signals 01–10 tell you WHO to target. Signal 11 tells you WHEN to approach them. The difference in conversion rates between "right signal, wrong time" and "right signal, right time" can be 3–5x.

This is not intuition or guesswork — it is structural. Every company, every role, and every industry has predictable cycles: budget cycles, planning cycles, decision cycles, and seasonal demand patterns. These cycles create windows of maximum receptiveness and windows of minimum receptiveness. Outbound automation that ignores these windows is leaving significant conversion potential on the table.

### The Contextual Overlay Model

Signal 11 is different from all other signals because it is not an independent trigger — it is a modifier. It amplifies or dampens the action-worthiness of every other signal.

**Framework**: `Action Value = Signal Score × Timing Multiplier`

A trigger event with a score of 70 detected in the ideal timing window (1.3x multiplier) = 91 composite score.
The same trigger event detected at the wrong timing window (0.5x multiplier) = 35 composite score.

Same company. Same signal. Dramatically different action priority.

---

## 2. COMPLETE TIMING SIGNAL TAXONOMY

### 2.1 Budget Cycles — The Master Cycle for All B2B Outreach

Understanding when companies plan and approve budgets is the foundation of timing strategy.

#### Indian Company Budget Cycle

**Fiscal Year**: April 1 – March 31

| Month | Budget Phase | Outreach Implication |
|-------|-------------|---------------------|
| October | Early budget planning | Best month to introduce new vendors |
| November | Budget drafting | Proposals should be submitted; new vendors must be in the conversation now |
| December | Budget finalization | Final decisions; harder to get new budget; push for next year's approval |
| January–February | Budget approved and active | New vendor engagements begin; ideal time for quick-win projects |
| March | Year-end rush + use-it-or-lose-it | Small budget items get approved hastily; large projects on hold until April |
| April–May | New fiscal year starts | New budgets live; high receptiveness to new initiatives |
| June–July | Mid-year review | Second budget window; performance vs. plan triggers new spending |
| August–September | Budget adjustment | Adjustments for overperformance or underperformance |

**The Two Budget Windows (India)**:
- **Primary**: October–November (plant yourself for next year's budget)
- **Secondary**: June–July (mid-year review often releases additional budget)

---

#### US/Global Company Budget Cycle

**Fiscal Year**: Usually January 1 – December 31 (varies by company; some use fiscal years ending in September, June, etc.)

| Month | Budget Phase |
|-------|-------------|
| September–October | Q4 budget planning |
| November | Budget proposal and approval |
| December | Final approvals; new initiatives paused for year-end |
| January | New budget live; high receptiveness |
| February–March | Q1 deployment of new initiatives |
| June | Mid-year review |

**Check Fiscal Year**: For US public companies, fiscal year is disclosed in 10-K. For others, LinkedIn posts about "planning for next year" in Q3/Q4 reveal their cycle.

---

### 2.2 Seasonal Demand Cycles — Industry-Specific Windows

Every industry has seasonal patterns that affect when they buy. Understanding these patterns allows you to time outreach to peak receptiveness.

#### E-commerce and Retail

| Period | Activity | Signal Implication |
|--------|---------|-------------------|
| August–September | Pre-Diwali/holiday prep | Heavy investment in marketing, logistics, tech |
| October–November | Diwali, Black Friday, Cyber Monday peak | In execution mode; don't sell, let them work |
| December | Year-end wrap + Christmas season | In execution mode |
| January–February | Post-peak analysis + planning | Best time to sell tools/services for next year |
| March–April | Budget planning for next festive season | Early conversation about next cycle |

**Key Insight**: Reach out to e-commerce companies in January–February (post-Diwali analysis) and March–April (planning next season), not August–November (when they're in operational chaos).

---

#### Education and EdTech

| Period | Activity | Signal |
|--------|---------|--------|
| March–April | Academic year-end planning | Decision-making for next year's investments |
| May–June | Academic year begins (India) | New cohort = new operational needs active |
| July–August | Peak student enrollment | Operational chaos; don't sell |
| November–December | Placement season | Specific recruitment/placement needs |
| January–February | Board exams, competitive exams | Specific preparation-related services peak |

---

#### Healthcare and Pharma

| Period | Activity | Signal |
|--------|---------|--------|
| Q1 (Jan–Mar) | Regulatory filing season | Compliance needs are highest |
| April–June | Budget year starts; new compliance calendar | New compliance initiatives launch |
| August–October | Clinical trial planning | Research and development services |
| November–December | Year-end compliance and audit | Compliance services needed urgently |

---

#### Financial Services (India)

| Period | Activity | Signal |
|--------|---------|--------|
| January–March | Tax advisory season | Tax compliance, advisory, planning |
| March 31 | Fiscal year-end | Complete chaos; don't reach out to finance teams |
| April–May | New fiscal year starts; fresh budget | High receptiveness after year-end stress |
| September | Half-year review for banks/NBFCs | Performance assessment; new budget adjustments |

---

#### SaaS and Technology Companies

| Period | Activity | Signal |
|--------|---------|--------|
| Q4 (Oct–Dec) | Annual planning; OKR setting | Product roadmap discussions happening |
| January | Q1 kick-off; new initiatives launch | Highest receptiveness to new tool adoption |
| March–April | Q1 retrospective | What worked vs. didn't → vendor evaluation |
| June–July | Mid-year review | Rebalancing priorities; second budget window |

---

#### Construction and Real Estate

| Period | Activity | Signal |
|--------|---------|--------|
| October–March | Peak construction season (post-monsoon India) | Active projects; operational services in demand |
| April–June | Monsoon slowdown preparation | Planning for next construction season |
| July–September | Monsoon season | Slower activity; planning focus |

---

### 2.3 Decision-Making Rhythms — Role-Specific Timing

Different roles have different cognitive rhythms and pressure cycles. Outreach sent at the wrong moment in their cycle gets deleted or ignored.

#### CEO/Founder
- **High receptiveness**: Monday–Wednesday; beginning of quarter; post-funding; after board meetings
- **Low receptiveness**: Month-end close; board meeting week (not after, during); acquisition close period; immediately post-crisis
- **Best timing**: First 2 weeks of a new quarter; Monday/Tuesday 9–11 AM

#### CFO / VP Finance
- **High receptiveness**: New fiscal year start; post-fundraise; mid-year budget review
- **Low receptiveness**: Quarter-end close (last 2 weeks of every quarter); tax filing season; audit period
- **Critical avoid**: March 25–April 5 (India year-end), December 25–January 5, any quarter-end close week

#### CMO / VP Marketing
- **High receptiveness**: Q4 planning (September–November); post-product launch (1–2 weeks after launch); beginning of new campaign quarter
- **Low receptiveness**: Launch day/week; conference week when they're presenting; quarter-end performance review stress
- **Best timing**: First week of a new quarter; planning season

#### CTO / VP Engineering
- **High receptiveness**: Sprint retrospective windows (typically end of 2-week sprint); quarterly planning; post-major-incident (when retrospectives happen)
- **Low receptiveness**: During a production incident; sprint crunch (last 3 days before deadline); major release week
- **Best timing**: Start of a sprint cycle; beginning of quarter

#### Head of HR / VP People
- **High receptiveness**: January–February (annual review cycle aftermath; planning for the year); Q4 (planning next year's people strategy)
- **Low receptiveness**: Annual review period (November–December for most companies); onboarding surge periods; major hiring campaigns in full swing
- **Best timing**: January–February; May–June (mid-year review)

#### Head of Sales / VP Sales
- **High receptiveness**: Beginning of quarter (fresh start, fresh motivation); post-quota-miss (urgency to fix the process)
- **Low receptiveness**: End of quarter (deal closing mode; do not interrupt); end of year; SKO (Sales Kick-Off) week
- **Critical avoid**: Last 2 weeks of every quarter — sales leaders are in "close mode" and will not engage with anything non-revenue-generating

---

### 2.4 Day-of-Week and Time-of-Day Patterns

While these are generalizations, the data is consistent across multiple large-scale email studies:

#### Best Days to Send

| Day | Response Rate (Relative) | Notes |
|-----|------------------------|-------|
| Tuesday | Highest | Full week ahead; Monday backlog cleared |
| Wednesday | Very High | Mid-week momentum |
| Monday | High | Can be buried in weekend email catch-up; send after 10 AM |
| Thursday | Moderate | Wind-down of week starting |
| Friday | Low | Weekend mindset; poor for decision-related emails |
| Saturday/Sunday | Very Low | Unless prospect is in startup mode and works weekends |

#### Best Times to Send (Indian Timezone, IST)

| Time Window | Response Rate | Notes |
|------------|--------------|-------|
| 9:00–11:00 AM | Highest | Morning fresh start; inbox checked |
| 12:00–1:00 PM | High | Pre-lunch break |
| 2:00–4:00 PM | Moderate-High | Post-lunch refocus |
| 4:00–5:00 PM | Moderate | End-of-day wind-down; sometimes proactive |
| 5:30–7:00 PM | Low-Moderate | After hours for founders/senior leaders |
| Before 8 AM or after 7 PM | Low | Except for specific senior roles who work odd hours |

#### The LinkedIn vs. Email Timing Difference

- **LinkedIn messages**: Best engagement Tuesday–Thursday, 8–10 AM and 12–1 PM
- **Email**: Same general pattern; slightly more tolerance for end-of-day (6–7 PM) for decision-makers who batch their email

---

## 3. TIMING SCORE — HOW TO CALCULATE

### Timing Score Quick Reference

For each lead, assess three factors and weight them to produce a composite timing score (0–10):

**1. Budget cycle score (40% weight)**
- Budget planning window (4–5 months before fiscal year-end): 9
- New fiscal year active (first 2 months after year-end): 8
- Normal mid-year period: 6
- Year-end crunch (last 2 months of fiscal year): 3

**2. Industry seasonality score (30% weight)**
- Use the industry seasonal tables in Section 2.2; note whether current month is a peak buying, active execution, or quiet/planning period for this specific industry

**3. Role timing score (30% weight)**
- Tuesday or Wednesday: 9
- Monday or Thursday: 7.5
- Friday: 5
- Hard avoids: Sales leader at quarter-end = 2; Finance leader at fiscal year-end = 1

**Composite score interpretation**:
- 7–10: Send now
- 4–6: Send with timing acknowledgment ("I know this might be a busy period…")
- Below 4: Hold for next optimal window (but never hold ultra-high intent signals > 70)

---

## 4. TIMING-AWARE OUTREACH SCHEDULING

### The Hold Queue System

When timing is poor, leads should go into a hold queue rather than being discarded or rushed. The hold queue is simply a set of leads flagged as "ready but waiting" — tracked in the campaign output sheet with a "Hold Until" date noted.

**Hold queue process**:
1. Lead detected with good signal score but poor timing score (composite timing < 4)
2. Note the lead in the output sheet with status: "Hold — send on [next optimal window date]"
3. At the start of each week, review the hold queue — check which held leads have now entered their optimal window
4. Before releasing a held lead, verify the signal is still fresh (if original event was >45 days ago, re-evaluate freshness)
5. If signal has decayed significantly and the timing window is still far away (>30 days), archive the lead rather than continue holding
6. Release leads that are both in-window and still fresh into active outreach

---

## 5. THE TIMING ACKNOWLEDGMENT TEMPLATE

When timing is suboptimal but the signal is too good to hold, use timing-aware messaging:

### Template: Reaching Out During Known Busy Period

**Context**: VP Sales at quarter-end (should be avoided but signal is ultra-high intent)

**Subject**: "Quick note for after Q-end"

```
Hi {first_name},

I know the next two weeks are likely all about closing deals — not a great time for vendor conversations.

I'm flagging this now so it's in your inbox for the week after [quarter-end date]: {specific signal and opportunity reference}.

Happy to connect in the first week of {next_quarter_start_month} when the dust settles.

{sender_name}
```

**Why This Works**: Acknowledges their timing reality (they feel understood). Gives them the information now but releases the ask to a later time. Creates a "forward-scheduled" conversation.

---

### Template: Reaching Out During Perfect Timing Window

**Context**: CMO in October (peak planning season), received Series A 30 days ago

**Subject**: "Planning Q for {company}'s next 12 months"

```
Hi {first_name},

October is when the best marketing decisions for next year get made — so this timing feels right for this conversation.

Given {company}'s Series A and what's typically next for companies at your stage, [specific marketing function] is usually the first investment that delivers outsized returns in year 1 post-funding.

I've seen this specific pattern play out at {company_1} and {company_2}. Happy to share what their first-year marketing investments looked like and what generated the most pipeline.

{sender_name}
```

---

## 6. INDUSTRY-SPECIFIC TIMING CALENDARS

### Calendar Template (Fill for Each Client Engagement)

```
Industry: [Client's Target Industry]
Company's Fiscal Year: [April-March / Jan-Dec / Other]

Peak Buying Windows:
├── Primary: [Month] – [Month] (Reason: __)
└── Secondary: [Month] – [Month] (Reason: __)

Hard Avoid Periods:
├── [Month/Week]: Reason: [fiscal year-end / audit / peak ops season]
└── [Month/Week]: Reason: [conference season / board meetings / hiring freeze]

Role-Specific Windows:
├── CEO: Best in [months/periods]; Avoid [months/periods]
├── CFO: Best in [months/periods]; Avoid [months/periods]
├── CMO: Best in [months/periods]; Avoid [months/periods]
└── CTO: Best in [months/periods]; Avoid [months/periods]

Special Events to Track:
├── [Industry Conference]: [Month] — send outreach 3 weeks before
├── [Regulatory Deadline]: [Month] — send outreach 60 days before
└── [Peak Season]: [Month-Month] — prepare and send outreach before season begins
```

---

## 7. EDGE CASES AND PITFALLS

### Pitfall 01: Over-Engineering Timing at the Expense of Signal Freshness

**Problem**: You detect a ultra-high pain signal (Score: 90) in the last week of a quarter. You hold it for 2 weeks. The person finds a competitor.

**Solution**: Timing is a modifier, not an override. For ultra-high intent signals (Score >= 80), always send within 24 hours regardless of timing considerations. The cost of delay exceeds the cost of bad timing.

**Rule**: Only apply the hold queue for signals with composite scores 40–70. High-intent signals (>70) always get immediate outreach.

### Pitfall 02: Assuming Universal Timing Rules

**Problem**: General timing rules (Tuesday 10 AM is best) don't account for individual variation. A founder who works 6 AM–midnight may respond best at 7 AM. A CFO in a startup may work weekends.

**Solution**: Track individual response patterns over time. After 3+ interactions with a person, use their personal response history to schedule future outreach. Override general rules with individual data.

### Pitfall 03: Timing vs. Time Zone

**Problem**: Sending an email at "optimal Tuesday 10 AM" but to an IST contact when you scheduled it in PST means it arrives at 11:30 PM IST.

**Solution**: Always schedule outreach in the recipient's local timezone. Store timezone with every contact record. Default to company HQ timezone if individual timezone is unknown.

---

## 8. METRICS AND KPIs

| Metric | Target |
|--------|--------|
| % of outreach sent in optimal timing window | >70% |
| % of high-intent leads held (timing) | <20% (most should go immediately) |
| Response rate with timing score >= 7 | 20–35% |
| Response rate with timing score <= 4 | 5–10% |
| Timing-improved response rate vs. control | +30–50% vs. randomly timed outreach |

---

*Living reference for Signal 11. Update industry calendars for each new client and after major market events that shift timing patterns.*
