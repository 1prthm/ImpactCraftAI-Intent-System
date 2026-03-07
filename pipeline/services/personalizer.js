// Personalization engine
// References: SIGNAL_ENGINE.md Part 7

function generatePersonalizationNotes(lead, signals, campaign) {
  const notes = [];

  // Signal-specific context
  for (const signal of (signals || [])) {
    if (signal.details) {
      const tag = signalTag(signal.type);
      notes.push(`[${tag}] ${signal.details}`);
    }
  }

  // Campaign-level acknowledgment
  if (campaign && campaign.acknowledgmentPoints && campaign.acknowledgmentPoints.length > 0) {
    notes.push(`[Acknowledge] ${campaign.acknowledgmentPoints[0]}`);
  }

  // Campaign-level proof point
  if (campaign && campaign.caseStudies && campaign.caseStudies.length > 0) {
    notes.push(`[Proof] ${campaign.caseStudies[0]}`);
  }

  return notes.join(' | ') || null;
}

function recommendAngle(signals, campaign) {
  if (!signals || signals.length === 0) return 'Angle A: Direct Value';

  const types = new Set(signals.map(s => s.type));

  if (types.has('S08')) return 'Angle B: Pain/Dissatisfaction — reference their specific complaint';
  if (types.has('S03')) return 'Angle C: Thought Leadership — reference their content';
  if (types.has('S01') || types.has('S07')) return 'Angle D: Milestone — congratulate on event, connect to next challenge';
  if (types.has('S04')) return 'Angle A: Shared Interest — reference the content they engaged with';

  return 'Angle A: Direct Value — lead with insight about their role/industry';
}

function signalTag(type) {
  const tags = {
    S01: 'Trigger', S02: 'Hiring', S03: 'Content', S04: 'Engagement',
    S05: 'Tech', S06: 'Community', S07: 'News', S08: 'Pain',
    S09: 'Regulatory', S10: 'Filing', S11: 'Timing', S12: 'Proximity'
  };
  return tags[type] || type;
}

module.exports = { generatePersonalizationNotes, recommendAngle };
