---
name: sheets-sync
description: "Google Sheets output formatting and push via gws CLI"
---

# Skill: Google Sheets Sync

Reusable module for pushing data to Google Sheets. Core logic lives in `pipeline/services/googleSheets.js`.

## Prerequisites

- `GOOGLE_SHEET_ID` must be set in `pipeline/.env`
- `gws` CLI tool must be installed and authenticated (`gws auth login`)

## Capabilities

### 1. Initialize

```javascript
const gsheets = require('./services/googleSheets');
await gsheets.init();
// Tests connectivity, creates Seeds + Pipeline + Final sheets if missing, adds headers
```

### 2. Push Single Seed

```javascript
await gsheets.pushSeed({
  fullName, linkedinUrl, currentTitle, currentCompany,
  location, followerCount, relevanceScore, relevanceTier, addedFrom
});
// Inserts at row 2 (after header), pushes existing rows down
```

### 3. Push Single Pipeline Lead

```javascript
await gsheets.pushPipelineLead(
  { fullName, linkedinUrl, currentTitle, currentCompany, location, compositeScore, intentTier },
  sourceSeedName
);
```

### 4. Bulk Sync

```javascript
await gsheets.bulkSync(seedsArray, pipelineArray);
// Writes all rows at once (Seeds sheet + Pipeline sheet)
```

### 5. Push Single Final Lead

```javascript
await gsheets.pushFinalLead({
  fullName,
  linkedinUrl,
  currentTitle,
  currentCompany,       // Auto-cleaned: legal suffixes stripped
  location,
  compositeScore,
  intentTier,
  engagementType,       // e.g., "S04 (Engagement)"
  engagementContext,     // What they posted/commented/engaged with
  sourceLink,           // URL of the signal source post
  sourceSeed,           // Name of the seed that surfaced this lead
  personalizedMessage   // Generated from campaign Section 12 config
});
// Inserts at row 2 (after header), pushes existing rows down
```

### 6. Sync Final Sheet (Bulk)

```javascript
await gsheets.syncFinalSheet(leadsArray);
// Clears and rewrites the entire Final sheet with all qualified leads
// Each lead object must include all Final sheet fields (see pushFinalLead above)
```

## Sheet Structure

**Seeds sheet columns:**
Date Added | Name | LinkedIn URL | Title | Company | Location | Followers | Relevance Score | Relevance Tier | Source

**Pipeline sheet columns:**
Date Added | Name | LinkedIn URL | Title | Company | Location | Composite Score | Intent Tier | Engagement Type | Source Seed

Note: The Pipeline sheet does NOT include personalized messages. It is a raw pipeline view for tracking signal detection results.

**Final sheet columns:**
Name | LinkedIn URL | Title | Company | Location | Composite Score | Intent Tier | Engagement Type | Engagement Context | Source Link | Source Seed | Personalized Message

Note: The Final sheet is separate from the Pipeline sheet. It contains only qualified/reviewed leads with personalized outreach messages generated from the campaign's Section 12 messaging configuration. Company names are auto-cleaned (legal suffixes like PTY LTD, LLC, Inc., etc. are stripped). Geography pairs are auto-determined from lead location.

## Error Handling

All Google Sheets operations fail silently — they log errors to console but don't throw. This ensures sheets sync issues never block the main pipeline.

## When to Use

- After adding a seed → `pushSeed()`
- After adding a pipeline lead → `pushPipelineLead()`
- During `/outbound:export` (sheets) → `bulkSync()`
- During `/outbound:export` (final) → `syncFinalSheet()` or `pushFinalLead()`
- After bulk operations → `bulkSync()` for full reconciliation
- After review is complete and leads are qualified → `syncFinalSheet()` for outreach-ready export
