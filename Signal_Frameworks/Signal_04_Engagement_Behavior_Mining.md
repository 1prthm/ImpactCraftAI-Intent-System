# Signal Category 04: Engagement Behavior Mining
## Complete Framework, Skill Guide & Tool-Builder Reference

---

> **SYSTEM CONNECTIONS — HOW THIS FILE FITS**
> - **Activated by:** Process Framework Q6 (Signal Priority Map) when ranked in top 5–6
> - **Configured by:** client.md Section 3 (Buyer Persona → ICP criteria for filtering engagers), Section 6 Signal Run N (hub_accounts list — the key voices the buyer follows; this list is built by answering "who does this buyer follow?" from Q3)
> - **Executed by:** Working Framework Signal Run N → visits hub account profiles, reads recent posts, scrapes engagement lists; filters engagers against ICP from client.md S3; references this file's Hub-and-Spoke Model for architecture
> - **Output use:** Engager's comment text + post URL go into Output Sheet "Personalization Notes" → Human references the specific comment in outreach ("I saw your comment on X's post about Y")
> - **Full system map:** See `/Outbound/SYSTEM_ARCHITECTURE.md`

---

## 1. WHAT THIS SIGNAL IS AND WHY IT EXISTS

### The Behavioral Truth Behind Engagement

There is a fundamental asymmetry between content creation and engagement. Creating content — writing a post, publishing an article — requires deliberate effort, time, and willingness to be publicly visible. Most professionals don't do it. But engaging — liking, commenting, sharing — requires almost nothing. A like takes one second. A comment takes thirty. This minimal friction means engagement is far more common, far more frequent, and in many ways, far more honest.

When someone likes a post about "the hidden costs of scaling a sales team," they are not performing for an audience. They are not building a personal brand. They are registering a private reaction to public content. That reaction reveals their current mental preoccupation far more authentically than most conscious communications.

Engagement behavior mining is the systematic process of capturing these micro-reactions at scale and using them as intent signals.

### The Hub-and-Spoke Model — The Core Architecture

The raw challenge of engagement mining is that there are billions of social media posts and billions of engagements every day. You cannot monitor everything. The hub-and-spoke model solves this.

**The principle**: Don't try to find your prospects in the noise. Find where your prospects already gather, and monitor who shows up there.

**Hubs**: The 10–30 key content creators, publications, communities, and thought leaders in your target space. These are the "magnets" that attract your target audience.

**Spokes**: The people who engage with hub content. These spokes are self-selecting into relevance. A person who comments on a post about "RevOps best practices" has told you something concrete about their current priorities.

**Why This Works at Scale**: A single prominent LinkedIn post about a topic relevant to your client can receive 50–500 comments and 500–5,000 likes. Each of those engagers is a qualified candidate. Monitoring 20 hub accounts gives you access to 10,000–100,000 potential signal events per month.

---

## 2. COMPLETE ENGAGEMENT SIGNAL TAXONOMY

### Engagement Type Hierarchy (By Intent Signal Strength)

#### Tier 1: Direct Question Comments (Score: 10)
**Example**: "Does anyone have experience with X?" or "What tool do you use for Y?"
**Why it's Highest Intent**: The person is actively soliciting a solution. They have a problem, they know it, and they are asking a trusted community for guidance. This is pre-purchase research behavior.
**Response Strategy**: Respond to the comment in-thread AND follow up with a direct message referencing the comment and the specific question.

#### Tier 2: Personal Experience Comments (Score: 9)
**Example**: "We're dealing with exactly this. We tried [X] and it didn't work. Struggling to find something that does."
**Why it's Very High Intent**: The person is sharing a personal struggle that validates the topic is real for them. They are going beyond a passive reaction to add context from their own experience.
**Response Strategy**: Respond with empathy and a specific, non-generic insight. Direct message follows.

#### Tier 3: Colleague-Tagging Comments (Score: 9)
**Example**: "@sarah this is exactly what we were discussing in our last team meeting"
**Why it's Very High Intent**: The person is bringing a colleague into a conversation about this topic. This reveals: (a) the topic is relevant enough to share internally, and (b) there is a colleague who is also relevant. Two leads from one engagement.
**Response Strategy**: Reach out to both the commenter AND the tagged colleague (who is also demonstrably interested in this topic).

#### Tier 4: Opinion/Insight Comments (Score: 8)
**Example**: "This matches what we've seen. The key thing that's worked for us is [X]."
**Why it's High Intent**: The person has direct experience with the topic and is sharing their view. This reveals domain expertise AND active engagement with the problem space.
**Response Strategy**: Build on their comment. Ask a thoughtful follow-up. This creates a warm exchange before you move to direct message.

#### Tier 5: Share with Commentary (Score: 8)
**Example**: Sharing a post and writing "Every founder at our stage should read this. We're living this right now."
**Why it's High Intent**: They chose to amplify this content to their network AND added personal context. The "we're living this right now" is a direct pain signal wrapped in an engagement action.
**Response Strategy**: Message references both the share AND the specific context they added.

#### Tier 6: Share Without Commentary (Score: 5)
**Example**: Sharing a post with no added text.
**Why it's Moderate Intent**: They found the content worth sharing, but without commentary we have less certainty about their personal connection to the topic.
**Response Strategy**: Still valid for outreach; message references the share but focuses more on the topic relevance than personal resonance.

#### Tier 7: Reaction / Like (Score: 3)
**Example**: Liking or reacting to a relevant post.
**Why it's Low-Moderate Intent**: The lowest-effort engagement; but still a signal of relevance. When combined with other signals (ICP match, company trigger events), it becomes more meaningful.
**Response Strategy**: Don't use likes as a standalone signal for direct outreach. Use as a supporting signal when combined with others.

---

### Engagement Specificity — What the Comment Topic Reveals

The engagement type tells you the signal strength. The content of the comment tells you the specific topic, which helps you:
1. Know which aspect of your offering to lead with
2. Reference the specific insight or problem in your outreach

**Engagement Topic Extraction**:
For each comment, extract:
- The primary topic (what function/problem area is this about?)
- The specific problem mentioned (if any)
- The solution they are looking for (if any)
- The tools or vendors mentioned (if any)
- Any quantitative context (size, scale, timeframe)

---

## 3. BUILDING THE HUB NETWORK

### How to Identify Hubs for Any Client

**Method 01: Work Backward from Your Ideal Prospects**
- Interview 5–10 current clients or ideal prospects
- Ask: "Who are the 5 people on LinkedIn you most follow in this space? What publications do you read? What communities are you in?"
- Their answers cluster around the same 10–20 names. These are your hubs.

**Method 02: Search-Based Discovery**
- LinkedIn: Search for posts with relevant hashtags, sort by "most relevant"
- The profiles that appear consistently in the top posts for your target keywords are hubs
- Identify accounts with 5,000+ followers in your space that post at least weekly

**Method 03: Content Performance Analysis**
- Find posts that received 100+ comments on topics relevant to your client
- The authors of those posts are hubs
- The content of those comments are engagement signals waiting to be mined

**Method 04: Industry Publication and Community Mapping**
- Every industry has 3–10 dominant publications/newsletters
- The editors and most prolific contributors of those publications are hubs
- The readers of those publications are spokes — but you can only detect them when they engage publicly

### Hub Scoring Framework

Not all hubs are equal. Score hubs on:

| Factor | Score | Rationale |
|--------|-------|-----------|
| Audience relevance (what % of followers match ICP) | 0–5 | High-relevance hub = every engager is a potential lead |
| Post frequency (how often do they create content?) | 0–3 | More frequent = more engagement events to mine |
| Engagement quality (comments vs. just likes) | 0–3 | High comment volume = more high-intent signals |
| Topic alignment (how closely aligned with client offering?) | 0–5 | Alignment determines relevance of engagers |
| Audience size (total followers) | 0–2 | Larger audience = more engagers |
| Account accessibility (can we scrape their engagement?) | 0–2 | Some accounts restrict visibility |

**Hub Minimum Threshold**: Total hub score >= 12 to be included in monitoring list

### Hub Examples by Industry

#### For B2B SaaS / Revenue / Sales Topics
| Hub Name / Type | Why They Are a Hub |
|----------------|-------------------|
| Lenny Rachitsky (Lenny's Newsletter) | 750K subscribers; B2B product and growth; highly engaged audience |
| SaaStr community and content | SaaS-specific content; audience = SaaS founders and operators |
| Jason Lemkin (@jasonlk) | SaaS growth authority; high-engagement comments section |
| Sahil Bloom | Business growth content; engaged professional audience |
| Rand Fishkin | SEO/marketing but speaks to B2B acquisition broadly |
| Matt Lerner (SYSTM) | Growth marketing for startups; specific and engaged audience |

#### For Indian Startup / B2B Topics
| Hub Name / Type | Why They Are a Hub |
|----------------|-------------------|
| iSPIRT community | India software product ecosystem; B2B software leaders |
| Inc42 LinkedIn page | Indian startup news; founders and investors engaged |
| YourStory page | Similar to Inc42; startup ecosystem content |
| NASSCOM LinkedIn | Indian tech industry; enterprise buyers and decision-makers |
| Nikhil Kamath | Indian entrepreneur community; high engagement |
| Siddharth Pai / other VC voices | Investment + startup content; founders follow |

#### For HR / People Operations Topics
| Hub Type | Why They Are a Hub |
|----------|-------------------|
| People Matters publication | Indian HR professionals; CHROs and HRDs follow |
| Josh Bersin | Global HR analyst; HRDs and CHROs follow globally |
| Workplace Mental Health communities | HR-adjacent; HR leaders engaged |
| SHRM LinkedIn page | HR professionals; global + India chapters |
| LinkedIn Talent Solutions page | HR and TA professionals are the audience |

---

## 4. ENGAGEMENT MINING ARCHITECTURE

### Data Collection Strategy

The core challenge: you can see who liked or commented on a public LinkedIn post, but extracting that data at scale requires either API access (limited) or scraping (possible but throttled).

#### LinkedIn Engagement Mining

**Method A: Manual List-Building (Small Scale)**
For 5–10 high-value hub posts per week, manually collect engagers:
- View the post
- Click on "X reactions"
- Scroll through and note decision-makers
- Click on comments and note commenters
- This produces 20–50 leads/week per post manually

**Method B: Phantombuster Automation**
Phantombuster has a "LinkedIn Post Engagers" scraper:
- Input: URL of a LinkedIn post
- Output: CSV of profiles who liked/commented, with their titles and companies
- Rate: ~100–500 profiles per run
- Cost: ~$70/month for reasonable volume

**Method C: Custom Playwright Scraper**
Build a custom scraper:
- Input: List of hub profiles + post monitoring schedule
- Process: Fetch profile posts, identify new posts on relevant topics, extract engagement lists
- Output: Database of engagers with their LinkedIn profiles, titles, companies, and engagement type

**Method D: LinkedIn API + Sales Navigator Insights**
LinkedIn Sales Navigator's "Who viewed your page" and "People who engaged with your content" are accessible if hubs allow it. Primarily useful for your client's own content, not monitoring others.

#### Twitter/X Engagement Mining

Search for replies to hub accounts' tweets. Navigate to a high-engagement tweet from a hub, click on the replies, and collect commenters whose profile descriptions match the ICP. Note their username, check their bio for company/role, and cross-reference on LinkedIn.

#### Reddit and Community Forum Mining

Search relevant subreddits (r/startups, r/entrepreneur, r/SaaS, etc.) for posts about your client's topic area. Read the comments on high-engagement posts. When a commenter references their company or role, cross-reference on LinkedIn to verify ICP match. Reddit identities often match LinkedIn identities when you search by name + company they mention.

---

## 5. HOW ENGAGEMENT MINING RUNS

### The Process

For each hub account in the client's hub list:
1. Visit their LinkedIn profile and check recent posts (last 7 days)
2. For each post on a relevant topic: open it and read the comments
3. For each commenter: check if their profile matches the ICP (title, company size, industry)
4. If ICP match: note their name, company, comment text, and the post URL
5. Score the engagement type using the tier table in Section 2
6. Record: engager name, company, LinkedIn URL, engagement type, comment excerpt, post topic, post URL

**Outreach angle to note for each:**
- If they asked a question → "They asked: [question] on [hub]'s post about [topic]"
- If they shared personal experience → "They mentioned [specific thing] in comments on [topic] post"
- If they tagged a colleague → reach out to both, noting "they tagged [colleague] re: [topic]"
- If they shared with commentary → "They shared [hub]'s post on [topic] saying: [their words]"

---

## 6. SCORING MODEL

### Engagement Scoring Matrix

| Engagement Type | Base Score | Modifier Conditions |
|----------------|-----------|-------------------|
| Comment with direct question | 10 | Additional +0 (already max) |
| Comment with personal experience | 9 | +1 if mentions specific pain |
| Tag a colleague in comment | 9 | +1 per additional tagged person |
| Share with detailed personal commentary | 8 | +1 if commentary describes specific pain |
| Thoughtful agreement/insight comment | 7 | +1 if decision-maker level |
| Short agreement comment ("So true!" "This!") | 5 | No modifiers |
| Share without commentary | 5 | +1 if from senior decision-maker |
| Like/reaction | 3 | +2 if combined with other signal from same company |

### ICP Modifier for Engagers

| Engager Profile Factor | Score Impact |
|-----------------------|-------------|
| C-suite or VP level | +3 |
| Director level | +2 |
| Manager level | +1 |
| IC level | 0 |
| Company size perfectly matches ICP | +2 |
| Industry exactly matches ICP | +2 |
| Geography matches ICP | +1 |

### Freshness Decay for Engagement

| Engagement Age | Multiplier |
|---------------|-----------|
| 0–24 hours | 1.0x |
| 1–3 days | 0.9x |
| 4–7 days | 0.7x |
| 8–14 days | 0.5x |
| 15–30 days | 0.3x |
| 30+ days | Discard |

---

## 7. OUTREACH TEMPLATES BY ENGAGEMENT TYPE

### Template 01: They Asked a Direct Question in a Comment

**Context**: They commented "Does anyone know the best way to track outbound pipeline metrics?" on a post about sales operations.

**Subject**: "Your question on {hub_name}'s post"

```
Hi {first_name},

I saw your question on {hub_name}'s post about tracking outbound pipeline metrics.

The answer depends a lot on your current stack, but the most common mistake at your stage is trying to track too many metrics before you have pipeline volume. The 3 that matter most early are: [specific 3 metrics with brief rationale].

Would it be useful to spend 15 minutes talking through what makes sense for where {company} is right now?

{sender_name}
```

**Why It Works**: Directly answers the question they asked publicly. Provides genuine value before asking for anything. The specificity shows you understood their question.

---

### Template 02: They Shared a Personal Experience in a Comment

**Context**: They commented "We're dealing with exactly this. Tried Outreach.io for 6 months and it didn't work for us. Now manually prospecting again."

**Subject**: "Re: your comment on outbound tools"

```
Hi {first_name},

I saw your comment about the Outreach experience — the "didn't work for us" pattern is actually very common and almost always comes down to process, not the tool.

What usually happens: Outreach and similar platforms work well when there's a defined sequence, validated messaging, and clean data going in. Without those, any tool underperforms.

Happy to share what we've seen work for companies at {company}'s stage when rebuilding after a tool didn't land. No pitch — just might be useful context.

{sender_name}
```

---

### Template 03: They Tagged a Colleague

**Context**: They commented "@Michael_Johnson this is the exact problem we keep running into in our weekly syncs"

**Outreach to both the original commenter AND the tagged colleague**:

**To the commenter**:
```
Hi {first_name},

I saw you tagged {colleague_name} in the comments on {hub_name}'s post about [topic] — mentioned it's coming up in your weekly syncs.

The fact that it's a recurring discussion usually means there's a systemic gap, not just a one-time issue. Happy to share what we've seen work for this.

{sender_name}
```

**To the colleague** (tagged person):
```
Hi {colleague_name},

I noticed {commenter_name} tagged you in a discussion about [topic] on {hub_name}'s post — figured if it's showing up in your team conversations, it might be worth exploring together.

Would a quick call to share what we've seen work be useful?

{sender_name}
```

---

### Template 04: They Shared the Post with Personal Commentary

**Context**: They shared a post about building outbound from scratch with the comment: "Every founder building a sales team for the first time needs to read this. Going through this exact thing."

**Subject**: "Your share of {hub_name}'s post"

```
Hi {first_name},

I saw you shared {hub_name}'s post about building a first sales team — and noted you're going through this exact thing.

The "first time building a sales team" stage is one of the most consequential periods for a company. The architecture you set up now — process, tooling, hiring profile — determines how the next 2 years go.

We've helped {N} founders navigate this. Not with a one-size-fits-all approach — every company's first sales motion looks different. Happy to share what we've seen.

{sender_name}
```

---

## 8. ADVANCED PATTERNS — CROSS-PLATFORM ENGAGEMENT ANALYSIS

### The Cross-Platform Identity Pattern

A single person who engages with the same topic across multiple platforms represents exponentially higher intent than a single-platform engager.

**Detection**: When the same person (matched by name, company, or profile URL) engages with related content on both LinkedIn AND Twitter AND Reddit within the same 30-day window — the topic is clearly dominating their professional attention.

**Action**: Elevate this person to the highest priority tier. The multi-platform engagement is the clearest possible signal that this problem is front-of-mind.

### The Comment Thread Analysis Pattern

Comment sections on high-engagement posts are often mini-communities of people with shared pain. Analyzing a full comment thread reveals:
1. All the people experiencing the same pain
2. The solutions they've tried (and which didn't work)
3. The specific nuances of the pain in this space
4. Natural conversation starters for each engager

**Process**:
1. Find a post with 50+ comments on a relevant topic
2. Extract ALL comments
3. Cluster commenters by the type of pain they expressed
4. For each cluster, craft a template that addresses that specific pain variant
5. Reach out to all commenters in the cluster with that specific template

### The Repeat Engager Pattern

If a person engages with multiple hub posts on the same topic over 30+ days, they have a persistent and unresolved pain. Track this manually by noting in the Output Sheet if you've seen this person engage before. Two or more engagements on the same topic = elevate to highest priority tier.

---

## 9. ETHICAL FRAMEWORK FOR ENGAGEMENT MINING

### The Thin Line Between Signal Detection and Surveillance

Engagement mining must be done with careful attention to the ethical dimension. The boundary:

**Acceptable**: Seeing that someone commented publicly on a public post, then reaching out based on the topic they commented on.

**Unacceptable**: Using engagement data to reveal personal patterns that the person would not expect to be used for commercial outreach (e.g., tracking someone's weekend posts, personal reflections, etc.).

### Ethical Rules of Engagement Mining

1. **Only mine professional-context content** — not personal posts, not weekend posts, not family-related content
2. **Never reference surveillance** — "I've been monitoring your engagement patterns" is deeply off-putting. "I saw your comment on X's post" is natural.
3. **Engagement on public posts is public behavior** — people chose to engage publicly; referencing it is not a privacy violation. But be respectful.
4. **Don't mine closed communities** — if a Slack channel or community group requires membership and an agreement not to share data externally, don't mine it.
5. **Give value in return for attention** — if you reference their engagement, your message must add value to the topic they engaged with. Don't use their engagement as a Trojan horse for an unrelated pitch.

---

---

## 11. INTEGRATION WITH OTHER SIGNALS

### Engagement + Trigger Event (Signal 01)
A company that just received funding (Signal 01) AND whose employees are engaging with content about scaling teams, enterprise readiness, or operational maturity = funding is being mentally deployed. The engagements reveal what they're prioritizing.

### Engagement + Hiring Intent (Signal 02)
A company posting a "Head of Marketing" role (Signal 02) AND whose CEO is engaging with content about building marketing from scratch = confirmed intent. Two independent signals confirming the same need.

### Engagement + Pain Expression (Signal 08)
A person who both engaged with a hub post about vendor dissatisfaction (Signal 04) AND left a negative review on G2 for a competitor (Signal 08) has demonstrated the same pain in two different contexts. Maximum intent signal.

### Engagement → Content Creation Cycle
Track this pattern: a person engages with several posts on a topic, then writes their own post about that topic. The engagement was their research phase; the post is them processing it. The content signal (Signal 03) is the output of the engagement behavior you already tracked.

---

## 12. METRICS AND KPIs

| Metric | Target |
|--------|--------|
| Hub posts monitored per week | 20–50 |
| Engagers extracted per monitored post | 50–500 |
| Engagers passing ICP filter | 10–20% |
| High-intent engagers (score >= 7) | 20–30% of ICP-matched |
| Response rate to engagement-based outreach | 20–35% |
| Detection-to-outreach time | <24 hours for comment engagers |
| Unique companies generated per month | 50–300 (depending on monitoring scope) |

---

*Living reference for Signal 04. Update hub account lists quarterly. Add new platforms as audience behavior evolves.*
