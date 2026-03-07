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
// Tests connectivity, creates Seeds + Pipeline sheets if missing, adds headers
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

## Sheet Structure

**Seeds sheet columns:**
Date Added | Name | LinkedIn URL | Title | Company | Location | Followers | Relevance Score | Relevance Tier | Source

**Pipeline sheet columns:**
Date Added | Name | LinkedIn URL | Title | Company | Location | Composite Score | Intent Tier | Engagement Type | Source Seed

## Error Handling

All Google Sheets operations fail silently — they log errors to console but don't throw. This ensures sheets sync issues never block the main pipeline.

## When to Use

- After adding a seed → `pushSeed()`
- After adding a pipeline lead → `pushPipelineLead()`
- During `/outbound:export` → `bulkSync()`
- After bulk operations → `bulkSync()` for full reconciliation
