---
name: browser-session
description: "Playwright browser session management with saved cookies and rate limiting"
---

# Skill: Browser Session Management

Reusable module for managing Playwright browser sessions used by signal agents that need to scrape web pages directly (beyond API-based scraping).

## When This Is Needed

Most signal agents use the RapidAPI LinkedIn wrapper (see `linkedin-scrape` skill). But some signals require direct browser automation:

- **Signal 01 (Trigger Events)**: Scraping Crunchbase, Tofler, news sites
- **Signal 05 (Tech Adoption)**: Scraping BuiltWith, G2 reviews
- **Signal 06 (Community/Events)**: Scraping Eventbrite, conference sites
- **Signal 07 (News/PR)**: Scraping Google News, RSS feeds
- **Signal 08 (Pain)**: Scraping G2/Capterra reviews, Reddit
- **Signal 09 (Regulatory)**: Scraping government portals
- **Signal 10 (Filing)**: Scraping Tofler, EDGAR, Companies House

## Session Management

### Starting a Session

```javascript
const { chromium } = require('playwright');

async function createSession(options = {}) {
  const browser = await chromium.launch({
    headless: options.headless !== false,
    args: ['--disable-blink-features=AutomationControlled']
  });

  const context = await browser.newContext({
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)...',
    viewport: { width: 1280, height: 720 },
    // Load saved cookies if available
    storageState: options.cookieFile || undefined
  });

  return { browser, context };
}
```

### Saving Cookies

After logging in to a platform, save cookies for future sessions:
```javascript
await context.storageState({ path: './pipeline/.cookies/platform_name.json' });
```

### Rate Limiting

Built-in delays between requests to avoid detection:
```javascript
async function rateLimitedNavigate(page, url, delayMs = 2000) {
  await new Promise(r => setTimeout(r, delayMs));
  await page.goto(url, { waitUntil: 'domcontentloaded' });
}
```

**Platform-specific limits:**
| Platform | Max requests/hour | Delay between requests |
|----------|------------------|----------------------|
| LinkedIn (direct) | 30 pages | 5-10 seconds |
| Crunchbase | 60 pages | 3-5 seconds |
| G2/Capterra | 60 pages | 2-3 seconds |
| Google News | 100 pages | 1-2 seconds |
| Government portals | 30 pages | 5-10 seconds |

### Closing a Session

Always close the browser when done:
```javascript
await browser.close();
```

## Anti-Detection

- Rotate user agents across sessions
- Add random delays between actions (not fixed intervals)
- Move mouse to elements before clicking
- Don't parallelize requests to the same domain
- Use residential proxy if available (configure in .env)

## When to Use

Signal agents that need direct web scraping should use this skill to manage their browser sessions. API-based data collection (LinkedIn via RapidAPI) should use the `linkedin-scrape` skill instead.
