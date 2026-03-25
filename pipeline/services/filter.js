// ICP matching + disqualification filters
// ImpactCraft — B2B SaaS Customer Success Intelligence

const SENIORITY_MAP = {
  'C-Suite': ['chief', 'ceo', 'cto', 'cfo', 'coo', 'cmo', 'chro', 'cio', 'cxo', 'founder', 'co-founder', 'cofounder'],
  'VP': ['vp', 'vice president', 'svp', 'evp'],
  'Director': ['director', 'head of', 'head -', 'principal'],
  'Manager': ['manager', 'lead', 'senior manager', 'team lead']
};

// Strong signals: person is clearly at a B2B SaaS company or in a CS/Revenue/Executive role
const SAAS_KEYWORDS_STRONG = [
  'saas', 'b2b saas', 'b2b software', 'software as a service',
  'customer success', 'client success', 'customer experience',
  'net revenue retention', 'nrr', 'gross revenue retention', 'grr',
  'annual recurring revenue', 'arr', 'monthly recurring revenue', 'mrr',
  'churn', 'renewal', 'expansion revenue', 'upsell', 'cross-sell',
  'revenue operations', 'revops', 'go-to-market',
  'series b', 'series c', 'series d',
  'subscription software', 'subscription platform',
];

// Weak signals: need 2+ matches to qualify as SaaS-relevant
const SAAS_KEYWORDS_WEAK = [
  'software', 'platform', 'cloud', 'subscription', 'tech', 'technology',
  'startup', 'scale-up', 'scaleup', 'venture', 'vc-backed',
  'pipeline', 'retention', 'engagement', 'onboarding',
  'enterprise', 'mid-market', 'smb',
  'fintech', 'hrtech', 'martech', 'devtools', 'edtech', 'healthtech',
  'product', 'integration', 'api',
  'portfolio', 'accounts', 'renewals',
];

// Vendors who SELL CS tooling — they are seeds not pipeline leads
const VENDOR_PATTERNS = [
  /helping\s+(cs|customer\s+success|saas|b2b)\s*(team|leader|manager|company|business)/i,
  /I\s+help\s+(cs|customer\s+success|saas|b2b)/i,
  /solutions?\s+for\s+(cs|customer\s+success|saas|churn)/i,
  /fractional\s+(leader|cmo|cfo|coo|cto|cs\s+leader|executive)/i,
  /churn\s+(prevention\s+)?(tool|software|platform|solution)/i,
];

// People who work AT competitor CS platforms — seeds, not pipeline
const COMPETITOR_ROLE_PATTERNS = [
  /\b(gainsight|churnzero|totango|planhat|vitally|catalyst|churn360|clientsuccess|everafter|arrows)\b/i,
];

const CITY_ALIASES = {
  'bangalore': ['bangalore', 'bengaluru'],
  'mumbai': ['mumbai', 'bombay'],
  'delhi': ['delhi', 'new delhi', 'delhi ncr', 'ncr', 'gurgaon', 'gurugram', 'noida'],
  'chennai': ['chennai', 'madras'],
  'kolkata': ['kolkata', 'calcutta'],
  'hyderabad': ['hyderabad', 'secunderabad']
};

function isVendorNotOperator(lead) {
  const text = [lead.headline, lead.summary, lead.companyDescription].filter(Boolean).join(' ');
  for (const pattern of VENDOR_PATTERNS) {
    const match = text.match(pattern);
    if (match) return { isVendor: true, reason: `Vendor: "${match[0]}"` };
  }
  return { isVendor: false, reason: null };
}

function isCompetitorRole(lead) {
  const text = [lead.currentTitle, lead.headline, lead.currentCompany].filter(Boolean).join(' ');
  for (const pattern of COMPETITOR_ROLE_PATTERNS) {
    const match = text.match(pattern);
    if (match) return { isCompetitor: true, reason: `Competitor employee: "${match[0]}"` };
  }
  return { isCompetitor: false, reason: null };
}

// Checks if person appears to be at a B2B SaaS company in a relevant role
// Kept as `hasPropertyRelevance` for interface compatibility — now means "SaaS/tech industry relevant"
function hasPropertyRelevance(lead, campaign) {
  const text = [
    lead.currentTitle, lead.headline, lead.currentCompany, lead.summary, lead.companyDescription
  ].filter(Boolean).join(' ').toLowerCase();

  // Check campaign target industries
  const industries = campaign?.targetIndustries || [];
  for (const ind of industries) {
    if (text.includes(ind.toLowerCase())) return { relevant: true, reason: `Industry: ${ind}` };
  }

  // Strong SaaS/CS keywords — one match is enough
  for (const kw of SAAS_KEYWORDS_STRONG) {
    if (text.includes(kw)) return { relevant: true, reason: `SaaS signal: ${kw}` };
  }

  // Title-based shortcut: exact TG titles are inherently SaaS-relevant
  const title = (lead.currentTitle || lead.headline || '').toLowerCase();
  const STRONG_TITLE_SIGNALS = [
    // CS track
    'chief customer officer', 'cco', 'vp customer success', 'vp of customer success',
    'vice president customer success', 'vice president of customer success',
    'vp client success', 'director of customer success', 'director customer success',
    'head of customer success', 'head of cs',
    // Revenue track
    'chief revenue officer', 'cro', 'vp revenue', 'vp of revenue',
    'vice president revenue', 'vice president of revenue',
    'director of revenue', 'director revenue',
    // Exec track (founder/ceo always relevant regardless of company)
    'founder', 'co-founder', 'cofounder', 'chief executive officer'
  ];
  for (const t of STRONG_TITLE_SIGNALS) {
    if (title.includes(t)) return { relevant: true, reason: `Role signal: ${t}` };
  }

  // Weak keywords — need 2+ matches
  const weakMatches = SAAS_KEYWORDS_WEAK.filter(kw => text.includes(kw));
  if (weakMatches.length >= 2) {
    return { relevant: true, reason: `SaaS signals: ${weakMatches.slice(0, 3).join(', ')}` };
  }

  return { relevant: false, reason: 'No B2B SaaS industry signals' };
}

function matchesICP(lead, campaign) {
  if (!campaign) return { matched: false, score: 0, titleMatch: false, seniorityMatch: false, geographyMatch: false, propertyRelevant: false, reason: 'No active campaign' };

  const title = (lead.currentTitle || lead.headline || '').toLowerCase();
  const location = (lead.location || '').toLowerCase();
  let score = 0;
  let reasons = [];

  // Industry relevance check
  const industryRelevance = hasPropertyRelevance(lead, campaign);
  if (industryRelevance.relevant) {
    score += 5;
    reasons.push(industryRelevance.reason);
  }

  // Title match
  const titleMatch = checkTitleMatch(title, campaign.primaryTitles, campaign.secondaryTitles);
  if (titleMatch.primary) { score += 3; reasons.push(`Title: ${titleMatch.matched}`); }
  else if (titleMatch.secondary) { score += 2; reasons.push(`Secondary title: ${titleMatch.matched}`); }

  // Seniority match
  const seniorityMatch = checkSeniorityMatch(title, campaign.seniorityLevel);
  if (seniorityMatch) { score += 2; reasons.push(`Seniority: ${seniorityMatch}`); }

  // Geography match
  const geographyMatch = checkGeographyMatch(location, campaign.geographyPrimary);
  if (geographyMatch) { score += 2; reasons.push(`Geography: ${location}`); }

  // Must have industry relevance + at least title or seniority match
  const matched = industryRelevance.relevant && score >= 7;

  return {
    matched,
    score,
    titleMatch: titleMatch.primary || titleMatch.secondary,
    seniorityMatch: !!seniorityMatch,
    geographyMatch,
    propertyRelevant: industryRelevance.relevant, // field name kept for interface compatibility
    reason: reasons.join(' | ') || 'No ICP match'
  };
}

function checkTitleMatch(title, primaryTitles, secondaryTitles) {
  for (const t of (primaryTitles || [])) {
    if (fuzzyTitleMatch(title, t.toLowerCase())) return { primary: true, secondary: false, matched: t };
  }
  for (const t of (secondaryTitles || [])) {
    if (fuzzyTitleMatch(title, t.toLowerCase())) return { primary: false, secondary: true, matched: t };
  }
  return { primary: false, secondary: false, matched: null };
}

function fuzzyTitleMatch(title, target) {
  if (title.includes(target)) return true;
  const targetWords = target.split(/\s+/).filter(w => w.length > 2);
  const matchCount = targetWords.filter(w => title.includes(w)).length;
  return matchCount >= Math.ceil(targetWords.length * 0.6);
}

function checkSeniorityMatch(title, targetSeniority) {
  if (!targetSeniority) return null;
  const detected = detectSeniority(title);
  if (!detected) return null;
  const levels = ['C-Suite', 'VP', 'Director', 'Manager'];
  const targetIdx = levels.indexOf(targetSeniority);
  const detectedIdx = levels.indexOf(detected);
  if (targetIdx >= 0 && detectedIdx >= 0 && detectedIdx <= targetIdx) return detected;
  if (detected === targetSeniority) return detected;
  return null;
}

function detectSeniority(title) {
  for (const [level, keywords] of Object.entries(SENIORITY_MAP)) {
    if (keywords.some(k => title.includes(k))) return level;
  }
  return null;
}

function checkGeographyMatch(location, geographies) {
  if (!geographies || geographies.length === 0) return true;
  const loc = location.toLowerCase();

  for (const geo of geographies) {
    const geoLower = geo.toLowerCase().trim();
    // "United States (all states)" → match any US location
    if (geoLower.includes('united states') && (loc.includes('united states') || loc.includes(', ca') || loc.includes(', ny') || loc.includes(', tx') || loc.includes(', ma') || loc.includes(', wa') || loc.includes('new york') || loc.includes('san francisco') || loc.includes('los angeles') || loc.includes('boston') || loc.includes('seattle') || loc.includes('chicago') || loc.includes('austin') || loc.includes('denver'))) return true;
    if (loc.includes(geoLower)) return true;
    // Check city aliases
    for (const [, aliases] of Object.entries(CITY_ALIASES)) {
      if (aliases.includes(geoLower) && aliases.some(a => loc.includes(a))) return true;
    }
  }
  // If India is in geo list, check Indian city names
  const hasIndia = geographies.some(g => g.toLowerCase().includes('india'));
  if (hasIndia) {
    const indiaCities = ['india', 'bangalore', 'bengaluru', 'mumbai', 'delhi', 'hyderabad', 'pune', 'chennai', 'kolkata', 'gurgaon', 'noida'];
    if (indiaCities.some(c => loc.includes(c))) return true;
  }
  return false;
}

function isDisqualified(lead, campaign) {
  if (!campaign) return { disqualified: false, reason: null };

  const title = (lead.currentTitle || lead.headline || '').toLowerCase();
  const company = (lead.currentCompany || '').toLowerCase();
  const location = (lead.location || '').toLowerCase();

  // Existing clients
  for (const c of (campaign.existingClients || [])) {
    if (company.includes(c.toLowerCase())) return { disqualified: true, reason: `Existing client: ${c}` };
  }

  // Blacklist
  const fullName = (lead.fullName || '').toLowerCase();
  for (const b of (campaign.blacklist || [])) {
    const bl = b.toLowerCase();
    if (company.includes(bl) || fullName.includes(bl)) return { disqualified: true, reason: `Blacklisted: ${b}` };
  }

  // Role exclusions
  for (const r of (campaign.roleExclusions || [])) {
    if (title.includes(r.toLowerCase())) return { disqualified: true, reason: `Role excluded: ${r}` };
  }

  // Competitors — people who work at competitor companies become seeds, not pipeline
  for (const comp of (campaign.competitors || [])) {
    const compClean = comp.split('—')[0].split('–')[0].trim().toLowerCase();
    if (compClean && company.includes(compClean)) return { disqualified: true, reason: `Competitor employee: ${comp}` };
  }

  // Industry exclusions
  for (const ind of (campaign.excludedIndustries || [])) {
    const headline = (lead.headline || '').toLowerCase();
    if (headline.includes(ind.toLowerCase())) return { disqualified: true, reason: `Industry excluded: ${ind}` };
  }

  // Geography exclusions
  for (const geo of (campaign.excludedGeographies || [])) {
    if (location.includes(geo.toLowerCase())) return { disqualified: true, reason: `Geography excluded: ${geo}` };
  }

  return { disqualified: false, reason: null };
}

module.exports = { matchesICP, isDisqualified, detectSeniority, hasPropertyRelevance, isVendorNotOperator, isCompetitorRole };
