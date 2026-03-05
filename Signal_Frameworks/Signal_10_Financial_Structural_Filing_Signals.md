# Signal Category 10: Financial & Structural Filing Signals
## Complete Framework, Skill Guide & Tool-Builder Reference

---

> **SYSTEM CONNECTIONS — HOW THIS FILE FITS**
> - **Activated by:** Process Framework Q6 (Signal Priority Map) when ranked in top 5–6 priority slots
> - **Configured by:** client.md Section 2 (Offering → which filing events precede the need for this offering), Section 4 (Target Company Profile → geography determines registry: India→Tofler/MCA, US→EDGAR, UK→Companies House), Section 6 Signal Run N (filing_signal_map — which filing type maps to which buying intent)
> - **Executed by:** Working Framework Signal Run N → scans Tofler + Zauba Corp (India) or EDGAR (US) using the company watchlist from client.md; references this file's Filing Signal Processor for classification logic
> - **Special property:** Provides first-mover advantage — detects funding/leadership changes via government filings before public announcements appear on Crunchbase or LinkedIn
> - **Full system map:** See `/Outbound/SYSTEM_ARCHITECTURE.md`

---

## 1. WHAT THIS SIGNAL IS AND WHY IT EXISTS

### The Most Underleveraged Signal in B2B Outbound

Ask any outbound team if they monitor government registries for corporate filing signals and the answer is almost always no. This is not because the signal is weak — it is because most outbound teams do not know the data exists, or assume it's too technical to extract.

That assumption creates a competitive advantage for those who do use it. Corporate filings are:
- **Public**: Legally mandated disclosures, accessible to anyone
- **Free or near-free**: MCA, EDGAR, Companies House are public databases
- **Highly reliable**: Unlike social media or news (which can be speculative), a filed form represents a completed legal action
- **Rich in strategic intelligence**: The specific form type reveals exactly what happened

When a company files Form SH-7 (increase in authorized share capital), they are not signaling that they might raise money. They have already decided to raise money and have taken a legal step toward it. The action has happened.

### The Counterintuitive Advantage of Filing Data

News travels fast on Crunchbase. Funding announcements spread on LinkedIn. But regulatory filings happen quietly, often weeks before any public announcement.

**The sequence**:
1. Company increases authorized capital (MCA Form SH-7) — silent, before funding
2. New shares allotted (MCA Form PAS-3) — investment received
3. Funding announced publicly — press release, LinkedIn, Crunchbase updated

By monitoring filings, you can detect a funding round at step 1 or 2, before the public announcement. This gives you a first-mover advantage in outreach.

---

## 2. COMPLETE FILING SIGNAL TAXONOMY

### 2.1 Indian MCA Filings — Primary Source for Indian Companies

#### Capital Structure Changes (Highest Signal)

**Form SH-7: Increase in Authorized Share Capital**
- **What it means**: Company has passed a board/shareholder resolution to increase the maximum number of shares it can issue
- **Why it signals buying intent**: Companies increase authorized capital in preparation for receiving investment. This is almost always a pre-funding step.
- **Lead time**: Typically filed 30–90 days before actual funding closes
- **Adjacent opportunities**: Fundraising preparation (financial modeling, investor relations), legal structuring (ESOP plan, cap table management), CFO/finance advisory

**Form PAS-3: Return of Allotment (Allotment of Shares)**
- **What it means**: Company has actually issued new shares to investors
- **Why it signals**: Investment has been received. Money is in the bank.
- **Lead time**: Filed within 30 days of allotment
- **Adjacent opportunities**: Deployment of capital (hiring, technology, marketing), investor reporting infrastructure, finance operations setup

**Form SH-4: Transfer of Shares**
- **What it means**: Existing shares changed hands (secondary transaction, buyback, employee ESOP exercise)
- **Signal value**: Secondary transfers can signal founder liquidity events (founder sold shares = company is performing), or strategic investor entry
- **Adjacent opportunities**: ESOP management, employee equity advisory

#### Entity Structure Changes (High Signal)

**New Subsidiary Registration (INC-7)**
- **What it means**: Company has created a new legal entity (subsidiary, SPV, holding company)
- **Why it signals**: Expansion (new geography, new product line), M&A (new acquisition vehicle), regulatory restructuring
- **Adjacent opportunities**: Multi-entity compliance, inter-company transactions, consolidated accounting

**Branch Office Registration**
- **What it means**: Company is opening a physical presence in a new location (not a new company, but a registered branch)
- **Why it signals**: Geographic expansion; new location operational needs
- **Adjacent opportunities**: Local HR, local marketing, local IT infrastructure

**LLP to Private Limited Conversion**
- **What it means**: Company is converting from a Limited Liability Partnership to a Private Limited Company
- **Why it signals**: Scaling and formalization; typically happens before institutional fundraising (LLPs cannot issue equity to VCs)
- **Adjacent opportunities**: Post-conversion company setup, ESOPs, investor relations, financial restructuring

**Demerger / Scheme of Arrangement**
- **What it means**: Company is splitting into multiple entities or spinning off a division
- **Why it signals**: Complex restructuring; significant operational and legal needs during transition
- **Adjacent opportunities**: Integration/demerger consulting, legal advisory, employee communications

#### Leadership Changes (High Signal)

**Form DIR-12: Director Appointment or Resignation**
- **What it means**: A new director was appointed or an existing director resigned
- **Note**: All companies must file within 30 days of the change
- **Signal value**: Particularly valuable for independent director appointments (suggests corporate governance formalization = pre-IPO or pre-institutional raise)
- **Why it signals**: New directors often represent new investors or new strategic advisors; resignations may signal internal conflict or strategic pivot
- **Adjacent opportunities**: Corporate governance consulting, board advisory, compliance

**Form MBP-1: Interest of Directors (Disclosure of Interest)**
- **What it means**: Directors disclosing their interests in other companies
- **Signal value**: New disclosures indicate new board appointments — cross-referencing reveals which investors have joined the board

**Form DIR-3 KYC: Director Annual KYC**
- **What it means**: Annual compliance requirement for all directors
- **Signal value**: Tracks changes in director details over time; can reveal if a director's primary company has changed

#### Compliance Status Changes (Moderate Signal)

**Form AOC-4 / MGT-7: Annual Filing**
- **What it means**: Company submitted its annual return and financial statements
- **Signal value**: (a) Company is active and compliant; (b) Financial data embedded provides size/growth context
- **Adjacent opportunities**: Post-filing audit reviews, CFO advisory

**Strike-off Proceedings (STK-1)**
- **What it means**: MCA has initiated proceedings to dissolve the company (non-compliance or inactivity)
- **Signal value**: Company may be in trouble; or it's a dormant subsidiary being cleaned up. Check context.
- **Adjacent opportunities**: If the parent is healthy and cleaning subsidiaries = good sign; if the main company is being struck off = distress signal

**DPIIT Startup Recognition**
- **What it means**: Company has received official startup recognition from DPIIT under the Startup India program
- **Why it signals**: Company is formalizing for tax benefits and easier compliance; is at a growth stage
- **Adjacent opportunities**: Post-recognition compliance setup, ESOP tax benefits, legal advisory

**MSME Registration (Udyam)**
- **What it means**: Company has registered as a Micro, Small, or Medium Enterprise
- **Why it signals**: Company is accessing government schemes, prioritizing formal procurement, scaling into B2G or enterprise sales
- **Adjacent opportunities**: Government scheme advisory, formal procurement preparation

---

### 2.2 US SEC EDGAR Filings — For US/Listed Companies

**Form 8-K (Current Report)**:
Filed within 4 business days of any "material event."

| 8-K Item | Event | Signal |
|---------|-------|--------|
| Item 1.01 | Material definitive agreement | Major contract or partnership signed |
| Item 2.01 | Acquisition or disposition of assets | M&A activity |
| Item 5.02 | Executive departure or appointment | Leadership change |
| Item 7.01 | Press release / earnings announcement | Financial milestone |
| Item 8.01 | Other events | Varies; often regulatory or strategic |

**Form S-1 (IPO Registration)**:
- Filed when a company is going public
- Contains: full financial history, business model, risk factors, use of IPO proceeds
- This is the richest single document for prospecting — everything you need to know about the company

**Form 10-Q/10-K (Quarterly/Annual Reports)**:
- Contain financial performance, strategic updates, risk factors
- "Risk Factors" section is a gold mine of admitted challenges
- "Management Discussion" section reveals strategic priorities

---

### 2.3 UK Companies House — For UK Companies

**Confirmation Statements** (annual):
- Confirm company details, director list, shareholder structure

**Director Appointments (CH01) / Resignations (TM01)**:
- Same as Indian DIR-12; leadership change signal

**Significant Changes (PSC/SH))**:
- Changes in who controls the company (Persons with Significant Control)
- Ownership change signal = potential strategic shift

**Accounts Filings**:
- Annual financial statements
- Abbreviated accounts for small companies provide limited financial data

---

## 3. DATA ACCESS ARCHITECTURE

### 3.1 Tofler — Best Indian Company Data

**Coverage**: All Indian companies registered with MCA — filings, director changes, financial data.

**How to access**: Go to tofler.in, search by company name or CIN. Navigate to the "Filings" or "Events" tab to see recent director changes, capital changes, and compliance filings. Tofler also offers an API for programmatic access (paid per call) if needed at scale.

**What to look for:** Filter for form types SH-7, PAS-3, DIR-12, INC-22. Check the filing date and description.

### 3.2 Zauba Corp — Free Alternative for MCA Data

**Coverage**: Similar to Tofler; free web access at zaubacorp.com.

**How to use**: Search by company name. Click on the company to see its filing history, director list, and capital changes. No account required for basic lookups.

### 3.3 SEC EDGAR — US Filing Access

**Coverage**: All US public companies. Free at efts.sec.gov.

**How to use**: Go to efts.sec.gov, search by company name. Filter by form type (8-K for material events, S-1 for IPO). Click on filings to read the full document. The "Items" in an 8-K tell you exactly what type of event was reported (leadership change, acquisition, etc.).

### 3.4 Companies House — UK Filing Access

**Coverage**: All UK companies. Free at find-and-update.company-information.service.gov.uk.

**How to use**: Search by company name. View the "Filing history" tab for recent changes. Director appointments (CH01) and resignations (TM01) are the most signal-rich filings.

---

## 4. HOW TO RUN FILING SIGNAL DETECTION

### Weekly Scan Process

For each company on the watchlist (built from client.md Section 4 target company criteria):
1. Go to Tofler (India) or EDGAR (US) or Companies House (UK)
2. Search for the company
3. Check the "Recent Filings" or "Events" tab
4. Look for any of the high-signal form types from the scoring matrix (Section 5)
5. Note the filing type, filing date, and what it implies

**Outreach angle by filing type:**
- SH-7 (capital increase): "Noticed [company] updated its capital structure — looks like a significant next step in the works"
- PAS-3 (share allotment): "Saw [company] completed a share allotment recently — congratulations on the round"
- DIR-12 appointment: "Noticed [director name] joining as [role] at [company] — that's a significant next phase for the company"
- New subsidiary: "[Company] just registered a new subsidiary — the multi-entity requirements that follow are significant"
- DPIIT recognition: "Congrats on [company]'s DPIIT recognition — the formalization steps that follow this are worth getting right"

**Important:** Never reference the filing directly in outreach. Reference the strategic implication instead. "I saw your SH-7 filing" reads as surveillance. "I noticed you're preparing for your next funding round" reads as informed.

---

## 5. FILING SIGNAL SCORING MATRIX

### Base Scores by Filing Type

| Filing Type | Base Score | Strategic Signal |
|------------|-----------|----------------|
| PAS-3 (Share Allotment) | 9 | Funding received — deploy capital |
| SH-7 (Capital Increase) | 8 | Fundraising preparation — 30–90 days to close |
| Director Appointment (Strategic/Independent) | 8 | Leadership change; new strategic priorities |
| New Subsidiary Registered | 7 | Expansion; multi-entity needs |
| LLP → Pvt Ltd Conversion | 9 | Formalization; pre-fundraising; high service need |
| Merger/Demerger Filing | 8 | Integration/separation; high service need |
| DPIIT Recognition | 7 | Formalization milestone; startup scaling |
| Director Resignation | 6 | Leadership change; evaluate with context |
| Branch Office Registration | 7 | Geographic expansion |
| MSME Registration | 5 | Formalization; government scheme access |
| Annual Return Filed | 3 | Active company (basic confirmation) |
| Auditor Change | 6 | Financial review/restructuring |

---

## 6. OUTREACH TEMPLATES

### Template 01: Pre-Funding Signal (SH-7 Detected)

**Subject**: "Congrats on [company]'s next phase"

```
Hi {first_name},

I noticed {company} recently updated its capital structure — looks like a significant next step in the works.

Companies at this stage (just before a fundraising round) have a very specific window to set up the operational infrastructure that makes the round smoother and the post-raise deployment more effective.

We work specifically on [offering] for companies in this pre-raise phase. Happy to share what we've seen make the biggest difference in the 90 days before and after a round.

{sender_name}
```

---

### Template 02: Post-Funding (PAS-3 Detected)

**Subject**: "Saw {company}'s recent allotment — congrats"

```
Hi {first_name},

Noticed {company} completed a share allotment recently — congratulations on the round.

Post-raise, the companies that deploy capital most effectively are the ones that get [specific function] right in the first 60 days. The ones that struggle usually try to do it themselves while simultaneously running the business.

We've helped {N} companies post-raise on exactly this. Happy to share what the first 60 days typically look like.

{sender_name}
```

---

### Template 03: LLP to Pvt Ltd Conversion

**Subject**: "Noticed {company}'s conversion — a few things to prepare for"

```
Hi {first_name},

I noticed {company} recently converted from LLP to Private Limited. That's a significant structural move — usually a sign that institutional funding or serious scale is on the horizon.

The conversion itself is just step one. The next priorities are typically: [3 specific things that follow conversion]. Most companies don't prepare for these until they become urgent.

We've helped {N} companies navigate post-conversion requirements. Happy to share what's worth prioritizing.

{sender_name}
```

---

### Template 04: New Independent Director Appointed

**Subject**: "Congrats on {company}'s board strengthening"

```
Hi {first_name},

I noticed {company} recently appointed {director_name} as Independent Director. That usually signals a meaningful next phase for the company — institutional governance, potential fundraising, or pre-IPO preparation.

This transition often brings specific requirements in [compliance/governance area] that become priorities for the board. We work with companies on exactly this.

Worth a brief conversation to share what we've seen?

{sender_name}
```

---

## 7. EDGE CASES AND PITFALLS

### Pitfall 01: Filing Date vs. Event Date

**Problem**: MCA filings are made within 30 days of the actual event. If a director resigned 28 days ago and the filing just appeared, the event is already almost a month old.

**Solution**: Extract the event date from the filing (the effective date of the change), not the filing date. Apply freshness decay from the event date.

### Pitfall 02: Standard Corporate Hygiene vs. Strategic Signal

**Problem**: Not all filings are strategic signals. Some are routine compliance (annual return, KYC update) that don't indicate any particular buying intent.

**Solution**: Filter by filing type. Only process filings in the "high signal" categories. Annual returns are confirmation of life, not intent signals.

### Pitfall 03: Confidential Actions Made Public Prematurely

**Problem**: Some companies have confidential fundraising discussions and haven't announced publicly. Filing the SH-7 doesn't mean they want you to know they're raising.

**Solution**: Frame all outreach around the strategic implication ("expanding capabilities") not the specific filing ("I saw your SH-7"). Never directly reference government filings in outreach — reference the strategic context instead.

### Pitfall 04: MCA Data Quality Issues

**Problem**: MCA data is sometimes inconsistently filed or has incorrect dates. Tofler and Zauba Corp provide cleaner access, but they still inherit any MCA data quality issues.

**Solution**: Cross-validate critical signals. If SH-7 detected, verify against Crunchbase or LinkedIn for funding evidence before acting on the signal.

---

## 8. METRICS AND KPIs

| Metric | Target |
|--------|--------|
| Companies scanned weekly | All watchlist + ICP companies with known CINs |
| Filings processed per week | Varies; typically 20–100 for a mid-size watchlist |
| High-signal filings per week | 5–20 (SH-7, PAS-3, DIR-12 for relevant roles) |
| Response rate to filing-based outreach | 12–20% (lower than pain signals; more proactive) |
| Conversion from response to meeting | 40–55% |
| First-mover advantage (outreach before news) | Target: 30–50% of filing-based outreach before any public announcement |

---

*Living reference for Signal 10. Update filing_signal_map for each client based on which filing types produce the most relevant pipeline entries for their specific offering.*
