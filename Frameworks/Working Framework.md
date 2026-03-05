# Working Mechanism

## Complete Browser-Based Outbound Intelligence System

### Operated Locally via Claude Code + Playwright

---

## System Philosophy

This system does not use APIs. It does not require deployment to any server. It does not depend on third-party SaaS subscriptions for data extraction. It runs entirely on your local machine, using a real browser controlled by Claude Code through Playwright. Every action the system performs is something a human could do manually — the system simply does it faster, more systematically, and at a scale that would take a human team days to accomplish in hours.

The core loop is simple: Claude Code launches a browser, navigates to platforms where your target data lives, performs searches, reads pages, extracts information, and writes it into a structured output file. You review the output, score the leads, and run your campaign. No middlemen, no infrastructure, no monthly bills.

---

## System Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                    YOUR LOCAL MACHINE                     │
│                                                           │
│  ┌─────────────┐    ┌──────────────┐    ┌─────────────┐ │
│  │             │    │              │    │             │ │
│  │  Claude     │───▶│  Playwright  │───▶│  Chromium   │ │
│  │  Code       │    │  Engine      │    │  Browser    │ │
│  │             │◀───│              │◀───│             │ │
│  └─────────────┘    └──────────────┘    └─────────────┘ │
│        │                                      │          │
│        │              BROWSER HAS:            │          │
│        │         ┌─────────────────────┐      │          │
│        │         │  Saved Login Sessions│      │          │
│        │         │  ─ LinkedIn (alt)    │      │          │
│        │         │  ─ Google Account    │      │          │
│        │         │  ─ Sales Navigator   │      │          │
│        │         │  ─ Apollo / Lusha    │      │          │
│        │         │  ─ Crunchbase        │      │          │
│        │         │  ─ G2 / Capterra     │      │          │
│        │         │  ─ Tofler / Zauba    │      │          │
│        │         │  ─ Google Sheets     │      │          │
│        │         └─────────────────────┘      │          │
│        │                                      │          │
│        ▼                                      │          │
│  ┌─────────────────────────────────────────┐  │          │
│  │           OUTPUT LAYER                   │  │          │
│  │  ─ Google Sheets (via browser)           │  │          │
│  │  ─ Local CSV files                       │  │          │
│  │  ─ Local JSON files                      │  │          │
│  └─────────────────────────────────────────┘  │          │
│                                                           │
└─────────────────────────────────────────────────────────┘
```

**What each component does:**

**Claude Code** is the brain. It understands your instructions in natural language, generates the automation scripts, executes them, handles errors, and organizes the output. When you say "find me startups hiring CFOs in Bangalore with more than 50 employees," Claude Code translates that into a sequence of browser actions.

**Playwright** is the hands. It is a Node.js library that can control a Chromium browser programmatically. It can open tabs, type text, click buttons, scroll pages, wait for elements to load, take screenshots, read text from the page, and extract structured data. It does exactly what your hands would do on a keyboard and mouse, but through code.

**Chromium Browser** is the window to the internet. It is a real browser — the same engine that powers Google Chrome. It renders pages, maintains cookies and sessions, handles JavaScript, and behaves exactly like the browser you use every day. Platforms cannot easily distinguish it from a human user when configured properly.

---

## One-Time Setup Process

This setup happens once. After this, the system is ready to run any time you need it.

### Step 1: Environment Preparation

Your machine needs three things installed:

**Node.js** — the runtime that executes JavaScript outside a browser. Playwright runs on Node.js. You install it once from the official Node.js website. Verify it works by opening your terminal and typing `node --version`. If it shows a version number, you are ready.

**Playwright** — the browser automation library. Once Node.js is installed, you open your terminal and run `npm init -y` followed by `npx playwright install`. This downloads Playwright and a bundled Chromium browser. The entire process takes about 5 minutes. After this, Playwright can launch and control a browser from your machine.

**Claude Code** — your AI command center. This is already set up on your machine. Claude Code needs permission to execute shell commands (to run Playwright scripts) and read/write files (to save output data). Ensure these permissions are enabled in your Claude Code configuration.

### Step 2: Browser Profile Creation

This is the most critical step. You are creating a persistent browser profile that stays logged into all your platforms.

**How it works:**

You run a Playwright script that launches a Chromium browser with a specific user data directory — a folder on your machine where all cookies, sessions, and login states are stored. The first time you run this, the browser opens completely fresh — no logins, no cookies. You then manually log into every platform you need:

- LinkedIn (your alternative account — never your personal account)
- Google (the account connected to your Google Sheets and Gmail)
- Sales Navigator (if you have access through the alt LinkedIn account)
- Apollo.io (your account)
- Lusha (your account)
- Crunchbase (free or paid account)
- G2 (free account is sufficient)
- Capterra (free account)
- Tofler (for Indian company data)
- Zauba Corp (for MCA filings)
- Any other platforms your team uses

After logging into everything, you close the browser. The login sessions are now saved in the user data directory on your machine. The next time the system launches the browser using that same directory, every platform will already be logged in. No passwords needed, no authentication flows — just open and go.

**Session maintenance:** Login sessions expire over time. LinkedIn typically keeps you logged in for 1-2 weeks, Google for 2-4 weeks, other platforms vary. Once a week, you should run the browser manually (using the same profile), visit each platform briefly to refresh the session cookies. This takes 5 minutes and keeps everything alive.

### Step 3: Output Destination Setup

Before running any data collection, you need a place for the data to go.

**Option A — Google Sheets (recommended for team access):**
Create a master Google Sheet with pre-defined tabs and column headers. The system will open this sheet in the browser, navigate to the correct tab, and write data row by row. This works because Google Sheets is just a website — Playwright can interact with it like any other page.

**Option B — Local CSV (recommended for speed and reliability):**
The system writes data to a CSV file on your machine. No browser interaction needed for output — Claude Code directly writes to the file system. Faster and more reliable than Google Sheets, but requires you to manually upload or share the file afterward.

**Option C — Both:**
The system writes to a local CSV as the primary output (fast, reliable) and then opens Google Sheets at the end to paste the compiled data (for team access). This gives you a local backup and a shared version.

---

## How a Campaign Run Actually Works

This section walks through exactly what happens from the moment you decide to collect data for a new campaign to the moment the data is in your hands.

### Phase 1: Campaign Briefing

You open Claude Code and describe what you need in plain language. For example:

> "I need to find high-intent leads for a client who provides cloud migration services. The target is CTOs and VP Engineering at mid-size companies in India with 200-1000 employees. Focus on companies that are currently hiring DevOps engineers, posting about infrastructure challenges, or have recently received Series B or C funding. Output everything into a Google Sheet."

Claude Code takes this briefing and maps it to the signal framework. It identifies which signals to pursue, which platforms to visit, and what searches to run. It then generates the complete automation sequence.

### Phase 2: Signal Collection Sequence

Claude Code executes the following actions through the browser. Each action is a real browser operation — opening a tab, navigating to a URL, typing in a search box, clicking a button, scrolling, reading the page, and extracting data.

**The system processes signals sequentially, one platform at a time, to mimic human behavior and avoid detection.**

---

#### Signal Run 1: Hiring Intent (LinkedIn Jobs)

**What the browser does:**

1. Opens a new tab, navigates to LinkedIn Jobs search
2. Types the search query: "DevOps Engineer" in the job title field
3. Sets location filter to "India"
4. Sets company size filter to "201-500" and "501-1000"
5. Sets date posted filter to "Past Week" (freshness matters)
6. Waits for results to load (random delay of 3-6 seconds to appear human)
7. Reads the first page of results — for each job posting:
   - Extracts the company name
   - Extracts the job title
   - Extracts the posting date
   - Clicks into the job posting to read the full description
   - Scans the description for intent keywords: "build from scratch," "migrate," "scale infrastructure," "cloud-native," "replace legacy"
   - Records the keywords found
   - Navigates back to the search results
   - Waits a random 2-5 seconds before the next click
8. Scrolls down, loads the next page of results
9. Repeats for 3-5 pages (30-50 job postings)
10. Writes all extracted data to a temporary local file

**What the output looks like at this stage:**

```
Company: TechCorp India Pvt Ltd
Job Title: Senior DevOps Engineer
Posted: 3 days ago
Intent Keywords Found: "migrate from on-premise," "build CI/CD from scratch"
Job URL: https://linkedin.com/jobs/view/...
Signal Score: 9/10 (high intent keywords + recent posting)
```

**Human behavior safeguards during this step:**
- Random delays between 2-8 seconds between each action
- Occasional "distraction" actions (scrolling up briefly, hovering over unrelated elements)
- Maximum 30-40 profile/page views per session
- Session breaks every 15-20 minutes (browser stays open, no actions for 3-5 minutes)

---

#### Signal Run 2: Content & Engagement Signals (LinkedIn Feed)

**What the browser does:**

1. Opens a new tab, navigates to LinkedIn search
2. Switches to "Posts" search type
3. Searches for: "cloud migration challenges" or "infrastructure scaling" or "legacy system migration"
4. Filters by "Past Week"
5. For each relevant post found:
   - Reads the post content
   - Checks the author's profile (role, company, company size)
   - If the author matches ICP — records them as a content creation signal lead
   - Scrolls down to the engagement section
   - Clicks "See all reactions" or scrolls through comments
   - For each person who commented (not just liked):
     - Reads the comment text for intent signals
     - Clicks on the commenter's profile
     - Checks their role and company
     - If they match ICP — records them as an engagement signal lead
     - Navigates back to the post
     - Waits 3-7 seconds
6. Repeats for 10-15 relevant posts
7. Writes all extracted data to the temporary file

**What the output looks like:**

```
CONTENT CREATOR SIGNAL:
Name: Rajesh Kumar
Role: CTO at MidScale Technologies
Company Size: ~350 employees
Post Content Summary: Discussing challenges of migrating from monolithic to microservices
Post URL: https://linkedin.com/posts/...
Signal Type: Pain Expression (content creation)
Signal Score: 8/10

ENGAGEMENT SIGNAL:
Name: Priya Sharma
Role: VP Engineering at DataFlow Systems
Company Size: ~500 employees
Engagement Type: Comment — "We're facing the exact same challenge right now"
On Post By: [Cloud Infrastructure Influencer]
Signal Type: Pain Expression (engagement)
Signal Score: 10/10 (explicit pain statement from decision-maker)
```

---

#### Signal Run 3: Funding & News Signals (Crunchbase + Google)

**What the browser does on Crunchbase:**

1. Opens a new tab, navigates to Crunchbase search
2. Sets filters: Location = India, Funding Round = Series B or Series C, Date = Last 6 months, Employee Count = 200-1000
3. Reads the results list
4. For each matching company:
   - Clicks into the company profile
   - Extracts: company name, funding amount, funding date, investors, industry, employee count, description
   - Checks if the company's industry or description aligns with "likely to need cloud migration services"
   - Records matching companies
   - Navigates back to the list
   - Waits 3-5 seconds
5. Writes data to the temporary file

**What the browser does on Google:**

1. Opens a new tab, navigates to Google
2. Searches: "India startup Series B 2026 technology infrastructure"
3. Reads the search results snippets
4. For each relevant result:
   - Clicks into the article
   - Scans the article for company names, funding details, and mentions of technology strategy
   - Extracts relevant companies and context
   - Navigates back to Google results
   - Waits 2-4 seconds
5. Searches again with different keywords: "India mid-size company cloud migration announcement"
6. Repeats the extraction process
7. Writes data to the temporary file

---

#### Signal Run 4: Pain Expression Signals (G2 Reviews)

**What the browser does:**

1. Opens a new tab, navigates to G2
2. Searches for the category relevant to the client's competitors — e.g., "Cloud Infrastructure" or "Cloud Migration Tools"
3. Opens the category page showing competing products
4. For each major competitor product:
   - Clicks into the product page
   - Navigates to "Reviews" section
   - Filters reviews by "Most Recent" and rating "1-3 stars" (dissatisfied users)
   - For each negative review:
     - Reads the review text for pain signals ("doesn't scale," "poor support," "too expensive," "migration failed")
     - Checks the reviewer's profile — role, company size, industry
     - If reviewer matches ICP — records them as a pain expression lead
     - Waits 2-4 seconds between reviews
5. Writes data to the temporary file

**What the output looks like:**

```
PAIN EXPRESSION SIGNAL:
Reviewer: Anonymous (but company identifiable: MegaTech Solutions)
Role: IT Director
Company Size: ~400 employees
Review Platform: G2
Product Reviewed: [Competitor Tool X]
Rating: 2/5
Pain Keywords: "migration took 6 months longer than promised," "support was unresponsive"
Review Date: 2 weeks ago
Signal Score: 9/10 (explicit dissatisfaction with competitor, decision-maker role)
```

---

#### Signal Run 5: Trigger Event Signals (LinkedIn Company Pages + Tofler)

**What the browser does on LinkedIn:**

1. Opens a new tab for each company already identified in previous signal runs
2. Navigates to the company's LinkedIn page
3. Clicks on "People" tab — checks recent hiring volume and new joiners
4. Clicks on "Posts" tab — reads recent company posts for announcements (new office, product launch, leadership change)
5. Extracts any trigger events found
6. Waits 5-8 seconds between companies

**What the browser does on Tofler (for Indian companies):**

1. Opens a new tab, navigates to Tofler
2. Searches for each target company by name
3. Reads the company overview:
   - Recent director changes
   - Capital structure changes (authorized capital increase)
   - Recent filings
   - Financial summary (to verify revenue/turnover criteria)
4. Records any financial or structural change signals
5. Writes data to the temporary file

---

#### Signal Run 6: Network Proximity Mapping (LinkedIn)

**What the browser does:**

For each high-scoring lead identified in Signal Runs 1-5:

1. Opens the lead's LinkedIn profile
2. Checks "Mutual Connections" — records the count and names of top mutual connections
3. Checks "Education" — notes shared alma mater with anyone on your client's team
4. Checks "Experience" — notes shared previous employers
5. Checks "Groups" — notes shared LinkedIn groups
6. Checks "Activity" — reads their last 5-10 posts/engagements for personalization material
7. Assigns a proximity score based on the findings
8. Writes all proximity data to the temporary file

---

### Phase 3: Data Compilation & Output

After all signal runs are complete, Claude Code compiles the data from all temporary files into a single structured output.

**The compilation process:**

1. Claude Code reads all temporary data files generated during signal runs
2. De-duplicates entries — if the same company appeared in both hiring signals and funding signals, it merges them into a single record with multiple signal tags
3. Calculates the composite intent score for each lead using the scoring model from the Signal Framework:
   - Each signal type contributes its own score
   - Multiple signals for the same lead trigger overlap bonuses
   - Freshness multipliers are applied based on how recent each signal is
4. Sorts leads by composite score (highest first)
5. Classifies leads into tiers:
   - Ultra High Intent (score 80-100)
   - High Intent (score 60-79)
   - Moderate Intent (score 40-59)
   - Low-Moderate Intent (score 20-39)

**Writing to Google Sheets (if selected as output):**

1. Opens a new tab, navigates to the pre-created Google Sheet
2. Selects the correct tab (e.g., "Campaign — Cloud Migration — March 2026")
3. Writes column headers if not already present:
   - Lead Name | Role | Company | Company Size | Industry | Signal Types | Signal Details | Composite Score | Intent Tier | Proximity Score | Proximity Path | LinkedIn URL | Personalization Notes | Outreach Status
4. Writes each lead as a row, filling all columns
5. Applies conditional formatting — color codes rows by intent tier (red for ultra high, orange for high, yellow for moderate, grey for low)
6. Saves and closes the tab

**Writing to local CSV (if selected as output):**

1. Claude Code directly writes the compiled data to a CSV file on your local machine
2. File is saved in a designated output folder with a timestamped name:
   `campaign_cloud_migration_2026_03_05.csv`
3. This is faster and more reliable than Google Sheets — no browser interaction needed for this step

---

### Phase 4: Review & Campaign Execution

The data is now in your hands. This phase is manual and intentional — you review before you act.

1. Open the Google Sheet or CSV
2. Review the Ultra High Intent and High Intent leads first
3. For each top lead, read the "Signal Details" and "Personalization Notes" columns — these contain the specific context you will reference in your outreach message
4. Verify the data makes sense (occasionally the scraper may misread something — a 30-second sanity check per lead is worth it)
5. Move verified leads to your campaign tool (Instantly, Smartlead, Lemlist, or whatever you use)
6. Craft personalized outreach sequences using the signal and proximity data
7. Launch the campaign

---

## Platform-Specific Browser Behaviors

### LinkedIn — Detailed Interaction Model

LinkedIn is the most important and most sensitive platform in this system. Here is exactly how the browser interacts with it:

**Search Operations:**
- People search: navigate to `linkedin.com/search/results/people/`, apply filters via URL parameters or UI clicks
- Jobs search: navigate to `linkedin.com/jobs/search/`, apply filters
- Posts search: navigate to `linkedin.com/search/results/content/`, apply keyword + date filters
- Company search: navigate to `linkedin.com/search/results/companies/`, apply filters

**Profile Reading:**
- Navigate to profile URL
- Wait for full page load (3-5 seconds)
- Scroll slowly through the profile to load dynamic content
- Extract: name, headline, current role, company, location, education, recent activity
- Check mutual connections count
- Navigate away

**Post Engagement Scraping:**
- Navigate to a specific post URL
- Wait for reactions and comments to load
- Click "See all reactions" if available — scroll through the reaction list
- For comments: scroll through comment section, read each comment
- Extract commenter name, role, company, comment text

**Daily Limits to Respect (per alt account):**
- Profile views: maximum 80 per day (spread across the session with breaks)
- Search result pages: maximum 30 pages per day
- Post interactions (reading, not engaging): maximum 100 per day
- Connection requests: maximum 20 per day (if sending any)
- Messages: maximum 25 per day (if sending via LinkedIn)
- Total session time: maximum 2-3 hours with breaks every 20-30 minutes

**Detection Avoidance:**
- Every action has a random delay (minimum 2 seconds, maximum 10 seconds)
- Mouse movements are simulated (not teleporting from element to element)
- Scrolling happens at variable speeds, not instant jumps
- Occasional "idle" periods where the browser sits on a page doing nothing for 30-90 seconds
- The browser fingerprint matches a normal Chrome installation (user agent, screen resolution, timezone, language all set to match your machine's real settings)

### Google — Detailed Interaction Model

**Search Operations:**
- Navigate to `google.com`
- Type search query with realistic typing speed (not instant paste)
- Wait for results to load
- Read result snippets on the page
- Click into relevant results
- Read page content (Playwright can extract text from any loaded page)
- Navigate back to Google results using the back button (like a human would)
- Click into the next result

**Google Sheets Operations:**
- Navigate to the specific Sheet URL
- Wait for the sheet to fully load
- Click into a cell
- Type data (or use keyboard shortcuts to paste)
- Tab to the next cell
- Repeat for each data field
- Google Sheets auto-saves, so no manual save action needed

**Gmail Operations (if needed for campaign tool logins or notifications):**
- Navigate to `mail.google.com`
- The browser is already logged in via the saved profile
- Read emails, click links, verify accounts if any platform sends verification codes
- This is useful during initial setup when platforms require email verification

### Crunchbase — Detailed Interaction Model

**Search Operations:**
- Navigate to `crunchbase.com/discover/organization.companies`
- Apply filters through the UI: location, funding stage, employee count, industry, founded date
- Wait for results to load
- Read the results table
- Click into each matching company
- Extract: company name, description, founded date, employee count, total funding, last funding round, investors, industry tags, headquarters, website
- Navigate back to results
- Move to next page if more results exist

**Rate Considerations:**
- Crunchbase free tier has limited page views (about 10 company profiles per day without login, more with a free account)
- With a paid account, limits are higher but still exist
- Space out requests: 5-10 second delays between company profile views
- If you hit a paywall or rate limit, the system detects the block message and stops gracefully

### G2 / Capterra — Detailed Interaction Model

**Review Scraping:**
- Navigate to the product category or specific product page
- Navigate to the reviews section
- Sort by "Most Recent" or filter by star rating
- For each review:
  - Read the review title, body, pros, cons, rating
  - Check the reviewer's disclosed information (role, company size, industry)
  - Extract pain keywords from the "Cons" section
- Navigate to next review page if available

**Rate Considerations:**
- G2 may require a free account to view full reviews
- Capterra is generally more open
- Delays of 3-5 seconds between review reads
- Maximum 50-80 reviews per session

### Tofler / Zauba Corp — Detailed Interaction Model

**Company Filing Lookups:**
- Navigate to `tofler.in` or `zaubacorp.com`
- Search for company by name
- Read the company overview page:
  - Directors list and appointment dates
  - Authorized share capital and changes
  - Recent filings (forms filed with MCA)
  - Financial summary (if available)
- For director changes: note the date of change and the new director's name
- For capital changes: note the old and new authorized capital amounts and the date of change
- Extract all relevant data

**Rate Considerations:**
- Tofler has limited free lookups (about 5-10 per day)
- Zauba Corp is more generous but occasionally rate-limits
- Space lookups 5-10 seconds apart
- For heavy company research days, alternate between both platforms

---

## Error Handling & Recovery

The system is designed to handle failures gracefully. Websites are unpredictable — pages fail to load, elements move, CAPTCHAs appear, sessions expire. Here is how each failure type is handled:

### Page Load Failure

If a page does not load within 30 seconds, the system:
1. Takes a screenshot for debugging
2. Retries the page load once after a 10-second wait
3. If it fails again, skips this specific action and moves to the next
4. Logs the failure with the URL and timestamp for manual follow-up

### Element Not Found

If the system expects a button, search box, or data element and cannot find it (usually because the platform updated its UI):
1. Takes a screenshot of the current page state
2. Logs the missing element with context
3. Skips this specific extraction step
4. Continues with the rest of the sequence
5. At the end of the run, reports all missing elements so you can update the selectors

### CAPTCHA Encountered

If a platform presents a CAPTCHA:
1. The system pauses all automation on that platform
2. Alerts you (via a console message or a notification) that manual CAPTCHA solving is needed
3. You solve the CAPTCHA manually in the open browser window
4. You signal Claude Code to resume (or it detects the CAPTCHA is gone and resumes automatically)
5. The system reduces its speed for that platform for the rest of the session

### Session Expired

If a platform redirects to a login page:
1. The system pauses actions on that platform
2. Alerts you that re-login is needed
3. You manually log in through the browser window
4. The system resumes from where it left off
5. The new session cookies are saved to the browser profile automatically

### Rate Limit Hit

If a platform shows a "too many requests" or "slow down" message:
1. The system pauses all actions on that platform for 15 minutes
2. After the pause, it resumes at 50% of the previous speed
3. If rate-limited again, it stops that platform entirely for the current session
4. Logs the rate limit event for future speed calibration

---

## Data Security & Account Protection

### Alt Account Strategy

**Never use your personal LinkedIn account for automation.** Create a dedicated alternative account with the following characteristics:
- A real-sounding name (not obviously fake)
- A complete profile (photo, headline, work history, connections)
- Gradually built up over 2-4 weeks before heavy automation use (add 5-10 connections per day, post occasionally, engage normally)
- Connected to a separate email address
- Not connected to your personal phone number
- Has at least 200-300 connections before you start automated browsing (accounts with too few connections get flagged faster)

**Why this matters:** If LinkedIn bans the alt account for automation, you lose nothing of personal value. Your real profile, your connections, your reputation — all untouched. The alt account is a tool, and tools are replaceable.

### Data Storage Security

All collected data lives on your local machine. There are no cloud servers, no third-party databases, no data leaving your machine unless you explicitly share it.

- Output files (CSV, JSON) are stored in a dedicated folder on your machine
- Browser profile data (cookies, sessions) is stored in a local folder
- No data is transmitted to any external service by the automation itself
- If you use Google Sheets for output, that data lives in your Google account — ensure the sheet's sharing settings are restricted to your team only

### Browser Profile Protection

The browser profile folder contains active login sessions to all your platforms. Treat it like a password vault:
- Do not share the profile folder with anyone outside your immediate team
- Do not upload it to cloud storage
- If the machine is shared, restrict folder access permissions to your user account only
- If you suspect any account compromise, log into the browser profile manually and change passwords on all platforms

---

## Session Workflow Summary

Here is the complete sequence of a typical data collection session, from start to finish:

```
YOU: Open Claude Code
YOU: Describe the campaign brief in natural language
     ↓
CLAUDE CODE: Parses the brief, maps to signal categories
CLAUDE CODE: Generates the automation sequence
CLAUDE CODE: Launches Chromium with the saved browser profile
     ↓
BROWSER: Opens with all platforms already logged in
BROWSER: Begins Signal Run 1 (e.g., LinkedIn Jobs search)
BROWSER: Navigates, searches, scrolls, extracts data
BROWSER: Writes data to temporary file
BROWSER: Pauses 3-5 minutes (session break)
     ↓
BROWSER: Begins Signal Run 2 (e.g., LinkedIn Posts + Engagement)
BROWSER: Navigates, searches, reads posts, scrapes engagement
BROWSER: Writes data to temporary file
BROWSER: Pauses 3-5 minutes
     ↓
BROWSER: Begins Signal Run 3 (e.g., Crunchbase + Google News)
BROWSER: Navigates, searches, extracts funding and news data
BROWSER: Writes data to temporary file
     ↓
[... continues through all relevant signal runs ...]
     ↓
CLAUDE CODE: Reads all temporary files
CLAUDE CODE: De-duplicates, merges, and scores all leads
CLAUDE CODE: Calculates composite intent scores
CLAUDE CODE: Writes final output to Google Sheet or CSV
     ↓
BROWSER: Opens Google Sheet (if selected)
BROWSER: Writes all compiled data row by row
BROWSER: Applies formatting
BROWSER: Closes
     ↓
YOU: Review the output
YOU: Verify top leads
YOU: Feed into campaign tool
YOU: Launch outreach
```

---

## Time Estimates Per Campaign

These are realistic estimates based on browser automation speeds with human-like delays:

| Signal Run | Approximate Time | Leads Generated |
|-----------|-----------------|-----------------|
| Hiring Intent (LinkedIn Jobs) | 30-45 minutes | 15-30 companies |
| Content & Engagement (LinkedIn Posts) | 45-60 minutes | 20-40 individuals |
| Funding & News (Crunchbase + Google) | 20-30 minutes | 10-20 companies |
| Pain Expression (G2 Reviews) | 20-30 minutes | 10-25 individuals |
| Trigger Events (LinkedIn + Tofler) | 30-45 minutes | 10-20 companies |
| Network Proximity Mapping | 30-45 minutes | Enriches existing leads |
| Data Compilation & Scoring | 5-10 minutes | Final scored list |
| Google Sheet Output | 10-15 minutes | Formatted deliverable |

**Total time for a full campaign data collection: 3-5 hours**

This produces a final list of 20-50 highly scored, multi-signal, intent-verified leads — with personalization notes, proximity paths, and composite scores. Compare this to the old system where your team spent the same time building a list of 500 unqualified contacts from a filter-based scrape.

---

## Maintenance Schedule

| Task | Frequency | Time Required |
|------|-----------|--------------|
| Refresh browser profile sessions (re-login to platforms) | Weekly | 5-10 minutes |
| Check and warm alt LinkedIn account (post, engage, connect) | 2-3 times per week | 10-15 minutes per session |
| Update Playwright selectors if platform UI changes | As needed (typically monthly) | 15-30 minutes per platform |
| Review and calibrate signal scoring weights | After every 3-4 campaigns | 30 minutes |
| Clear temporary data files | Weekly | 2 minutes |
| Update Playwright and Chromium to latest versions | Monthly | 5 minutes |

---

## Scaling Considerations

**For a single operator (you):**
The system runs on your machine, one campaign at a time. You can realistically run 1-2 full campaign data collections per day. This is sufficient for an agency handling 5-10 active clients with monthly campaign cycles.

**For a small team (2-4 people):**
Each team member sets up their own machine with their own browser profile and alt accounts. Each person runs campaigns for their assigned clients. No shared infrastructure needed — every machine is independent.

**For a larger team (5+ people):**
At this scale, you might want to consider centralizing the output (single shared Google Sheet or a simple internal database) while keeping the execution distributed across individual machines. Each person runs their own browser automation, but all data flows into a central sheet organized by client and campaign.

**When you eventually outgrow browser automation:**
If your agency scales to a point where you need to process hundreds of campaigns per month, browser automation will become a bottleneck. At that point, you migrate the proven signal framework to API-based extraction — but by then, you will have validated exactly which signals work, which platforms matter, and what data points drive conversions. The browser automation phase is not wasted work; it is the R&D phase that tells you exactly what to build when you go to APIs.

---

*This document describes the complete working mechanism of your browser-based outbound intelligence system. Every component described here runs on your local machine, requires no deployment, and uses no paid APIs. The system is designed to be operated by Claude Code through Playwright, with you maintaining oversight, reviewing output, and making final campaign decisions.*
