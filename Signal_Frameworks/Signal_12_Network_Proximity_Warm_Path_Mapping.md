# Signal Category 12: Network Proximity & Warm Path Mapping
## Complete Framework, Skill Guide & Tool-Builder Reference

---

> **SYSTEM CONNECTIONS — HOW THIS FILE FITS**
> - **Activated by:** Always runs LAST — after all other Signal Runs complete; not part of the priority ranking in client.md Section 6; automatically appended to every campaign
> - **Configured by:** client.md Section 7 (Outreach Channel → determines which proximity path format is actionable; Sender LinkedIn Profile URL feeds proximity calculation engine), Section 10 (Personalization Anchors → "Case Studies" and "Acknowledgment Points" feed proximity-based message templates)
> - **Executed by:** Working Framework Signal Run LAST → for every lead produced by all prior runs, fetches LinkedIn profile data via Proxycurl, calculates proximity score (1–6 degrees), maps the warmest path from client team to prospect; references this file's ProximityCalculator for scoring logic
> - **Output use:** Proximity Level and Proximity Path columns go into the Output Sheet → determines which outreach angle and message template the human selects for each lead
> - **Special property:** Does not score intent — scores accessibility; transforms a cold outreach into a warm one by surfacing the shortest human chain between sender and prospect
> - **Full system map:** See `/Outbound/SYSTEM_ARCHITECTURE.md`

---

## 1. WHAT THIS SIGNAL IS AND WHY IT EXISTS

### The Delivery Optimization Layer

Signals 01–11 tell you who needs what, and when. Signal 12 tells you HOW to approach them to maximize the probability that your outreach actually gets a response.

The fundamental truth of outbound is this: the most perfectly timed, most precisely personalized email in the world will still convert at less than 10% if it comes from a complete stranger with no context or connection.

But change just one variable — introduce shared context, a mutual connection, or a common community — and the same message, to the same person, at the same time, converts at 20–40%.

Humans respond to familiarity. Trust is built through recognition. The more recognizable you are — as someone in their network, in their community, with shared experiences — the more trust you start the conversation with.

Network proximity mapping is the process of systematically finding and leveraging the warmest possible path from your client to each prospect.

### Why This is a Signal, Not Just a Tactic

Signal 12 is called a signal because the proximity itself reveals something about the prospect's network and context. A prospect who is a 1st-degree connection of your client's CEO is not just easier to reach — they are also likely more aligned with your client's world, more familiar with your client's space, and more likely to have already heard of your client in some form.

Proximity is correlated with relevance. The warmer the path, the more likely the prospect is in your client's world.

---

## 2. COMPLETE PROXIMITY TAXONOMY

### Level 1: Direct Connection (Warmest — Score: 10)

**Definition**: The prospect is a 1st-degree LinkedIn connection of someone at your client's company, or has a direct phone/email relationship.

**Approach Options**:
1. **Direct message from the connected person**: Person-to-person, leveraging the direct relationship. Highest response rate of any outbound approach.
2. **"I know you're connected to [colleague]" reference**: Mention the connection in your message to establish context.
3. **Phone call with direct intro**: If the relationship is close enough, a warm call or WhatsApp message.

**Response Rate Expectation**: 40–70% (depending on strength of actual relationship)

**Implementation**:
```
For each lead, check:
- Is any team member at client's company connected to this person?
  - Check via LinkedIn: Company Page → "People" → "Alumni" → cross-reference with lead
  - Check via Apollo/Hunter: mutual connection indicators
- If yes: identify the strongest connection (CEO > sales rep > random employee)
- Draft intro request for strongest connected person to make the warm introduction
```

**Warm Introduction Request Template** (from client's team member to mutual connection):
```
Hey {mutual_connection_name},

Quick ask — do you know {prospect_name} at {company}? We're looking to connect with them about [brief, genuine reason].

If you know them well enough to make a quick intro, would really appreciate it. Happy to reciprocate.

[Client's name]
```

---

### Level 2: Mutual Connection (Very Warm — Score: 8)

**Definition**: There exists a mutual connection — someone who knows both your client (or their team) and the prospect.

**Approach Options**:
1. **Warm introduction request**: Ask the mutual connection to make the introduction
2. **Name-drop with permission**: "I was chatting with [mutual connection], and they mentioned you'd be worth connecting with"
3. **Without permission** (lower trust): "I notice we're both connected to [mutual connection]"

**The Introduction Request Process**:
1. Identify the mutual connection
2. Assess: how strong is their relationship with the prospect? (Strong = direct ask for intro; Weak = use for context only)
3. Reach out to mutual connection first, explain the ask
4. If they agree: they make the introduction, or give you permission to use their name
5. Only then reach out to the prospect referencing the mutual connection

**Important Rule**: Never use someone's name in outreach without their explicit or implicit permission. "I noticed you and [person] are both connected" is using public information. "Per [person]'s recommendation" requires that person's explicit okay.

---

### Level 3: Shared Community (Warm — Score: 6)

**Definition**: The prospect and your client (or their team) are members of the same community, group, or organization — LinkedIn Group, Slack community, industry association, alumni network, accelerator cohort, etc.

**Why This Creates Warmth**: Shared community creates implicit familiarity. You are both part of the same "in-group." This breaks down the stranger barrier.

**Approach**:
- Reference the specific community: "I'm also in the [community name]..."
- Lead with a genuine observation from within the community context
- Don't just name-drop; show you're actually engaged in the community

**Implementation**:
```
Cross-reference:
- Client's LinkedIn group memberships vs. prospect's group memberships
- Client team's Slack/Discord communities vs. known prospect communities
- Alumni networks (shared previous employers, universities)
- Industry associations (both members of NASSCOM, CII, etc.)
- Accelerator alumni (both YC/Surge/TiE alumni)
```

**Shared Community Template**:
```
Hi {first_name},

I'm also a member of {community_name} — saw your {recent_activity_in_community}.

We work with companies like {company} on {relevant_topic}. Given what you shared in {community} about {specific_topic}, thought it might be worth connecting.

{sender_name}
```

---

### Level 4: Shared Context (Warm — Score: 5)

**Definition**: The prospect and your client (or their team) have engaged with the same content, attended the same event (without direct connection), or have been in the same conversation — even without knowing each other.

**Examples of Shared Context**:
- Both commented on the same LinkedIn post
- Both attended the same conference (but didn't meet)
- Both engaged with the same thought leader's content
- The prospect engaged with content your client created or shared

**Approach**:
- Reference the specific shared context
- Be genuine — "I saw your comment on [specific post] and noticed we both engaged with [topic]"
- Move quickly to the relevant connection between that context and your offering

**Manufactured Shared Context** (legitimate): Your client can create shared context proactively:
- Your client's team engages with the prospect's content first (creating shared context)
- Your client shares relevant content that the prospect then engages with
- Your client hosts an event that the prospect attends
- Your client publishes a study/report that the prospect downloads

This pre-outreach relationship building creates genuine shared context before the cold outreach even happens.

---

### Level 5: Shared Attribute (Warm — Score: 3)

**Definition**: The prospect shares a demographic or professional attribute with someone at your client's company — same university, same previous employer, same certification, same city, same professional background.

**Examples**:
- Both IIT alumni
- Both ex-McKinsey
- Both NASSCOM members in Bangalore
- Both Chartered Accountants practicing in Delhi
- Both have worked in the same industry vertical

**Approach**:
- The shared attribute opens a door but doesn't carry the conversation
- Use it as an initial connection point, then quickly pivot to value
- Don't over-lean on weak attributes; a distant alumni connection doesn't justify a long message

**Shared Attribute Template**:
```
Hi {first_name},

I noticed we're both {shared_attribute} — small world.

I work with {type_of_company} on {offering}. Noticed {company} recently {trigger_signal} and thought there might be a relevant conversation here.

Worth a quick connect?

{sender_name}
```

---

### Level 6: No Proximity (Cold — Score: 1)

**Definition**: No identifiable relational path exists. Complete stranger outreach.

**Approach**:
- Maximum personalization based on signal data is the only substitute for warmth
- Lead with the most specific, relevant signal you have
- The signal IS the context that creates relevance
- Be direct about why you're reaching out; don't pretend to have a connection you don't

**Cold Outreach Template with Signal as Context**:
```
Hi {first_name},

I came across {company} when monitoring [specific signal context] — specifically [the exact thing you noticed].

I work with companies at your stage on [offering]. The pattern I see in what {company} is doing suggests [specific relevant insight].

I know this is a cold outreach, so I'll be brief: [one-sentence value proposition].

Worth 15 minutes?

{sender_name}
```

---

## 3. WARM PATH DISCOVERY — AUTOMATED SYSTEM

### Phase 1: Profile Data Enrichment

Before calculating proximity, collect the following for both the client team members and the prospect. This data comes from LinkedIn profile browsing and enrichment tools like Proxycurl.

**Data to collect for each person**:
- LinkedIn URL and mutual connection list
- LinkedIn group memberships
- Education history (institutions, years)
- Work history (companies, roles, tenure)
- Certifications and professional memberships
- City/geography
- Community memberships (Slack groups, Discord servers, associations)
- Events attended (conferences, webinars)
- Recent content topics and engagement activity

### Phase 2: Proximity Check — What to Look For

For each lead, work through the proximity levels from warmest to coldest and stop at the first match:

1. **Level 1 check** — Is any client team member directly connected (1st degree) on LinkedIn to the prospect? If yes, route for direct warm intro.
2. **Level 2 check** — Does LinkedIn show mutual connections between the client team and the prospect? Identify the strongest mutual (by relationship quality, not just existence).
3. **Level 3 check** — Do the client team and prospect share any LinkedIn groups, Slack communities, industry associations, or accelerator alumni networks?
4. **Level 4 check** — Has the prospect engaged with content the client team created or shared? Have both parties engaged with the same thought leader or post?
5. **Level 5 check** — Do they share the same university, a previous employer, or professional certification? (Only use if genuinely niche — "both worked at Google" is too broad.)
6. **Level 6** — No proximity identified. Cold outreach; lead with maximum signal specificity.

---

## 4. MANUFACTURED PROXIMITY — CREATING WARMTH BEFORE OUTREACH

The most sophisticated application of Signal 12 is not just finding existing proximity — it is creating proximity before you reach out.

### The Pre-Outreach Warm-Up Sequence

**Step 1: Follow the prospect on LinkedIn** (3–7 days before outreach)
- They get a notification that someone from a company followed them
- Creates initial awareness without direct contact

**Step 2: Engage with their content** (2–5 days before outreach)
- Like or comment thoughtfully on their recent posts
- Creates shared context AND makes your name/face familiar
- The comment should add genuine value, not "Great post!"

**Step 3: Share or reference their content** (optional, if they create content)
- Share their article with a brief commentary in your feed
- They often get notified; creates reciprocal awareness

**Step 4: Outreach** (now the message arrives in context)
- "I've been following your posts on [topic] — your perspective on [specific thing] was interesting"
- The previous engagement makes this feel like continuation of a real interaction, not a cold message

**The Manufactured Proximity Window**: 7–14 days from first engagement to outreach. Too short = they don't remember you. Too long = the context fades.

---

### The Event Proximity Manufacturing Play

Your client hosts a webinar, workshop, or event on a topic relevant to their prospects. The event itself creates shared context for every attendee.

**Process**:
1. Client hosts event on a relevant topic
2. Ideal prospects are invited (directly or via promotion)
3. Attendees are noted — they now share a specific, recent experience
4. Post-event outreach: "Hope you got value from the [event] last week..."
5. This is warm outreach, not cold — they know your client, they attended, you're following up

**Event-Based Warm Outreach Template**:
```
Hi {first_name},

Thank you for attending {event_name} last week.

You mentioned [specific comment they made, if applicable] — that's exactly the challenge we work on.

Based on what we covered in the session, {company} seems like it's at the stage where [specific insight]. Happy to explore what that looks like specifically for your context.

{sender_name}
```

---

## 5. INTEGRATION WITH OTHER SIGNALS — HOW PROXIMITY MULTIPLIES SIGNAL VALUE

### The Signal × Proximity Multiplication Model

```
Final Approach Value = Signal Strength × Proximity Score × Timing Score
```

**Example Calculations**:

| Scenario | Signal Score | Proximity Level | Timing | Final Value |
|---------|-------------|----------------|--------|------------|
| Ultra-high pain signal, direct connection, perfect timing | 90 | L1 (10) | 1.2x | 1,080 |
| Ultra-high pain signal, no proximity, perfect timing | 90 | L6 (1) | 1.2x | 108 |
| Moderate signal, mutual connection, good timing | 60 | L2 (8) | 1.0x | 480 |
| Moderate signal, no proximity, average timing | 60 | L6 (1) | 0.7x | 42 |

The proximity multiplier has more impact on final approach value than any single signal modifier.

### Signal-Proximity Message Design Matrix

| Signal Type | Proximity Level | Message Structure |
|------------|----------------|-----------------|
| High-intent pain + Direct connection | L1 | Ask direct connection to introduce; lead with their specific pain |
| Trigger event + Mutual connection | L2 | Name the mutual connection first; connect to trigger second |
| Content signal + Shared community | L3 | Reference the community; connect to their specific content |
| Filing signal + No proximity | L6 | Reference the specific filing implication; lead with insight, not the filing itself |
| Pain signal + No proximity | L6 | Acknowledge the pain you observed; offer specific help fast |

---

## 6. LINKEDIN PROXIMITY RESEARCH — STEP-BY-STEP

### Manual Proximity Check (for High-Value Prospects)

1. **Go to prospect's LinkedIn profile**
2. **Check "Mutual connections"** — LinkedIn shows shared 1st-degree connections
3. **Check "Shared experiences"** — LinkedIn shows shared schools, companies, groups
4. **Look at their "Activity"** — Recent posts and engagements reveal shared context opportunities
5. **Check "Groups"** — Their group memberships reveal community overlap possibilities
6. **Review their "Experience"** — Previous companies for shared employer signals

### Automated Proximity Lookup (via Proxycurl)

For high-value prospects where a manual LinkedIn check isn't sufficient, use Proxycurl (nubela.co/proxycurl) to fetch full LinkedIn profile data via API. The profile response includes: education, work history, groups, certifications, activities, and volunteer work — all the fields needed for the proximity checks in Phase 2 above.

Use the LinkedIn profile URL as the lookup key. Extract education, experiences, and groups from the response to run against the client team profiles.

---

## 7. THE WARM PATH LIBRARY — BUILDING REUSABLE PROXIMITY ASSETS

Over time, your client accumulates proximity assets. Document and maintain them:

### Network Asset Types

**1. Direct Network** — People the client team knows personally
- Maintain a CRM with all 1st-degree contacts, organized by industry and seniority
- Update when team members make new connections at events
- Flag which connections can make introductions vs. just be name-dropped

**2. Community Memberships** — Active communities the client participates in
- Track all communities client team members are active in
- Rate each by: audience relevance, engagement level, reputation within community
- Client team should be active contributors, not just lurkers

**3. Content Proximity** — Prospects who engage with client's content
- Every person who comments on or shares your client's content is now at L4 proximity
- Track these and use for outreach ("I noticed you engaged with our post about X...")

**4. Event Proximity** — Prospects who attend client's events
- Every webinar attendee becomes an L4 warm lead
- Track with event registration data

**5. Alumni Networks** — Shared educational and career backgrounds
- IIT, IIM, ISB alumni databases
- Ex-company communities (ex-Goldman, ex-McKinsey, etc.)

---

## 8. OUTREACH QUALITY BY PROXIMITY LEVEL

### Complete Template Set

#### Level 1: Direct Connection (Client Sends It)

```
Hi {first_name},

Long time! Hope you're well.

I know this comes out of left field, but I wanted to reach out about something that might be relevant to what {company} is working on.

We've been building [offering] and based on what I know about your space, there might be a genuine fit — specifically around [signal-specific connection].

Would you be open to a 20-minute call to see if there's something worth exploring?

[Client's name]
```

---

#### Level 2: Mutual Connection (After Getting Permission)

```
Hi {first_name},

{mutual_name} suggested I reach out — they thought what we're building might be relevant to {company}.

We work with [company type] on [offering]. Given {company}'s recent [signal — funding/expansion/hiring], the timing seemed right for an introduction.

Happy to share more if useful.

{sender_name} (via {mutual_name}'s intro)
```

---

#### Level 3: Shared Community

```
Hi {first_name},

I'm also in {community_name} — saw your {recent post/question/comment} there.

I work with companies like {company} on {offering}. Your question about {topic} in the community is exactly the kind of problem we've been helping teams with.

Happy to share what we've seen if useful.

{sender_name}
```

---

#### Level 4: Shared Context (Engaged with Same Content)

```
Hi {first_name},

I noticed we both engaged with {hub_person}'s post about {topic} recently.

It's a real problem — and it's one we work on specifically. Based on {company}'s recent {signal}, I think the conversation could be quite relevant.

Worth 15 minutes?

{sender_name}
```

---

#### Level 5: Shared Attribute

```
Hi {first_name},

I came across {company} and noticed we share a {shared_attribute} background — small world.

More relevantly: given {company}'s {signal}, I think what we do at [client] is worth a quick conversation.

{one sentence value proposition}

{sender_name}
```

---

#### Level 6: No Proximity (Maximum Signal Reference)

```
Hi {first_name},

I don't have a warm intro here — just a genuine reason to reach out.

I noticed {specific signal: the exact thing you detected} about {company}. Based on that, I think {company} might be at a stage where {specific insight about their need}.

We've helped {comparable company} navigate exactly this.

I know cold outreach is noise most of the time. But this felt specific enough to be worth the message.

15 minutes?

{sender_name}
```

---

## 9. EDGE CASES AND PITFALLS

### Pitfall 01: Using a Weak Shared Attribute as if It Were a Strong Connection

**Problem**: "I see we're both LinkedIn users" is technically a shared attribute, but using it as a warmth lever is embarrassing.

**Solution**: Only use shared attributes that have genuine professional specificity — same niche university, same competitive industry, same rare professional certification. "Both IIT Bombay alumni" is meaningful. "Both live in Bangalore" is weak.

### Pitfall 02: Using a Mutual Connection Who Doesn't Actually Know the Prospect Well

**Problem**: "Per [person]'s recommendation" when that person barely knows the prospect creates an awkward situation and damages your mutual contact's reputation.

**Solution**: Always verify the strength of the mutual connection before using it. Ask the mutual: "How well do you know [prospect]? Close enough to intro?" Don't assume.

### Pitfall 03: Pre-Outreach Engagement That Feels Creepy

**Problem**: If you like 15 consecutive posts from someone over 3 days and then cold message them, they will notice the pattern and it reads as surveillance.

**Solution**: Limit pre-outreach engagement to 1–2 genuine interactions. Space them naturally. Your goal is to appear as a genuine community member who happens to have seen their content, not as someone who was stalking their profile.

---

## 10. METRICS AND KPIs

| Metric | Target |
|--------|--------|
| % of pipeline entries with mapped proximity path | >80% |
| Breakdown by proximity level | L1–L2: 10–15%; L3–L4: 25–35%; L5: 10%; L6: 40–50% |
| Response rate L1 vs. L6 | L1: 40–70%; L6: 8–15% |
| Network asset growth per month | +50 new community members; +100 content proximity assets |
| Warm introductions facilitated per month | 10–30 (for active clients) |

---

## 11. BUILDING THE PROXIMITY MACHINE — LONG-TERM STRATEGY

The highest-leverage long-term investment for any client is building proximity assets proactively:

**Year 1 Goals**:
- Client team active in 5–10 key communities (real participation, not lurking)
- Client hosting 1 webinar/month to build event proximity pool
- Client producing content weekly to build content proximity (Signal 03 overlap)
- Client speaking at 3–5 relevant events per year

**Year 2 Outcomes**:
- Network database includes 500+ warm proximity connections
- 30–40% of outreach starts at Level 3+ instead of Level 6
- Brand recognition in target community means "cold" outreach reads as warm

The long-term goal is to make all outreach warm. The company that has built genuine proximity assets in its target market doesn't need a cold outreach machine — it needs a warm outreach system.

---

*Living reference for Signal 12. Update proximity assets database quarterly. The network is a compounding asset — the earlier you invest, the more it pays.*
