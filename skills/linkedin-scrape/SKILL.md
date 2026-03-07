---
name: linkedin-scrape
description: "LinkedIn profile and engagement scraping with rate limiting"
---

# Skill: LinkedIn Scrape

Reusable module for scraping LinkedIn data via the RapidAPI wrapper in `pipeline/services/linkedin.js`.

## Capabilities

- Scrape a LinkedIn profile by URL
- Get a person's recent posts
- Get reactions on a post
- Get comments on a post
- Get a person's recent activity (posts they commented on)
- Find similar profiles
- Normalize raw API data into clean lead format

## Rate Limits

- **Profile views**: Max 80 per day
- **Search pages**: Max 30 per day
- **30-day cooldown**: Don't re-scrape the same person within 30 days

## Usage

All functions are in `pipeline/services/linkedin.js`:

```javascript
const linkedin = require('./services/linkedin');

// Scrape a profile
const raw = await linkedin.getProfileByUrl('https://linkedin.com/in/...');
const profile = linkedin.normalizeProfile(raw, url);

// Get posts
const postsData = await linkedin.getProfilePosts(url);
const posts = postsData?.posts || [];

// Get post engagement
const reactions = await linkedin.getPostReactions(reactionsUrn);
const comments = await linkedin.getPostComments(commentsUrn);

// Get activity
const activity = await linkedin.getInteractedProfiles(url);

// Find similar
const similar = await linkedin.getSimilarProfiles(url);

// Clean URL
const cleanUrl = linkedin.cleanLinkedInUrl(dirtyUrl);
```

## Cooldown Check

Before scraping any profile, check cooldown:

```javascript
// From pipeline/routes/leads.js
async function isPersonOnCooldown(url) {
  // Checks both seed and pipeline DBs
  // Returns { onCooldown: bool, where: 'seed'|'pipeline', name, lastScraped }
}
```

## Normalized Profile Shape

```javascript
{
  linkedinUrl, publicIdentifier,
  firstName, lastName, fullName,
  headline, summary, location, profilePicture,
  connectionCount, followerCount,
  currentCompany, currentTitle, companyDescription,
  rawData  // original API response
}
```

## Error Handling

The LinkedIn service has built-in retry logic (3 attempts with exponential backoff). If it still fails after retries, the error propagates. Callers should catch and handle gracefully — a failed scrape shouldn't abort the entire signal run.
