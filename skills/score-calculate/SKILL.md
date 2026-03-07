---
name: score-calculate
description: "Composite scoring with freshness decay, signal weights, and overlap bonuses"
---

# Skill: Score Calculation

Reusable module for computing composite lead scores. Core logic lives in `pipeline/services/scorer.js`.

## Capabilities

### 1. Composite Score Calculation

```javascript
const { computeScore } = require('./services/scorer');

const { compositeScore, intentTier } = computeScore(
  signals,           // array of { type, score, detectedAt }
  campaignWeights,   // { S01: 1.5, S04: 1.0, S08: 2.0, ... }
  thresholds         // { high: 70, moderate: 40, low: 15 } or null for defaults
);
```

**Formula:**
```
composite = Σ(signal_score * signal_weight * freshness_multiplier) * overlap_bonus
```

### 2. Freshness Multiplier

```javascript
const { getFreshnessMultiplier } = require('./services/scorer');

const multiplier = getFreshnessMultiplier(detectedAt, signalType);
```

**Decay rates by signal type:**

| Signal | 0-1d | 1-3d | 3-7d | 7-14d | 14-21d | 21-45d | 45-90d | 90+d |
|--------|------|------|------|-------|--------|--------|--------|------|
| S08 (Pain) | 1.0 | 0.7 | 0.4 | 0.1 | 0.1 | 0.1 | 0.1 | 0.1 |
| S04 (Engagement) | 1.0 | 0.9 | 0.7 | 0.5 | 0.3 | 0.3 | 0 | 0 |
| All others | 1.0 | 1.0 | 1.0 | 0.8 | 0.8 | 0.5 | 0.2 | 0 |

### 3. Overlap Bonus

```javascript
const { getOverlapBonus } = require('./services/scorer');

const bonus = getOverlapBonus(distinctSignalCount);
```

| Distinct Signals | Multiplier |
|-----------------|------------|
| 1 | 1.0x |
| 2 | 1.3x |
| 3 | 1.7x |
| 4 | 2.2x |
| 5+ | 3.0x |

### 4. Intent Tier

```javascript
const { getIntentTier } = require('./services/scorer');

const tier = getIntentTier(compositeScore, thresholds);
```

| Score Range | Tier | Action |
|-------------|------|--------|
| 70-100 | high | Immediate multi-channel outreach |
| 40-69 | moderate | Standard sequence within 48 hours |
| 15-39 | low | Nurture sequence, watch for more signals |
| 0-14 | none | Archive |

## When to Use

- After any signal agent collects leads with signal data
- During `/outbound:score` for rescoring all pipeline leads
- During `/outbound:run` compilation phase
- Any time you need to determine priority order of leads
