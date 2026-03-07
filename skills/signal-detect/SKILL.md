---
name: signal-detect
description: "NLP-based signal detection from text — engagement classification, content scoring, pain detection"
---

# Skill: Signal Detection

Reusable module for detecting buying signals from text data. Core logic lives in `pipeline/services/signals.js`.

## Capabilities

### 1. Engagement Classification

Classifies how someone engaged with content:

```javascript
const { classifyEngagement } = require('./services/signals');

const result = classifyEngagement({
  commentText: 'Does anyone recommend a good pricing tool?',
  engagementType: 'comment'  // or 'reaction'
});
// Returns: { score: 10, tier: 1, type: 'direct_question', details: '...' }
```

**Tier system:**
| Tier | Type | Score |
|------|------|-------|
| 1 | Direct question (asking for solutions) | 10 |
| 2 | Personal experience sharing | 9 |
| 3 | Colleague tag (@mention) | 9 |
| 4 | Opinion/insight (long, substantive) | 8 |
| 5-6 | General comment | 6 |
| 7 | Short agreement ("so true!") | 5 |
| 8 | Reaction only | 3 |

### 2. Content Relevance Scoring

Scores how relevant a piece of content is to the campaign's pain keywords:

```javascript
const { scoreContentRelevance } = require('./services/signals');

const result = scoreContentRelevance(postText, painKeywords);
// Returns: { score: 0-9 } based on keyword match density
```

### 3. Pain Expression Scoring

Scores pain/frustration intensity in text:

```javascript
const { scorePainExpression } = require('./services/signals');

const result = scorePainExpression(text, painKeywords, competitors);
// Returns: { score: 0-10 } based on pain language + keyword + competitor mentions
```

**Strong pain indicators:** frustrated, struggling, broken, nightmare, terrible, hate, doesn't work, failing, disaster, waste of money, looking for alternative, switching from, disappointed

### 4. Full Signal Detection

Runs all three on a profile + engagement context:

```javascript
const { detectSignals } = require('./services/signals');

const signals = detectSignals(profile, {
  engagementType: 'comment',
  commentText: '...',
  postText: '...',
  isContentCreator: false
}, campaign);
// Returns: array of { type, label, score, detectedAt, details }
```

## When Signal Agents Should Use This

- **S04 (Engagement)**: Use `classifyEngagement` for each engager
- **S03 (Content)**: Use `scoreContentRelevance` for post authors
- **S08 (Pain)**: Use `scorePainExpression` for pain detection
- **All signals**: Use `detectSignals` for the combined pipeline
