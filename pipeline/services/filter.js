// ICP matching + disqualification filters
// References: SIGNAL_ENGINE.md Part 3 (ICP) + Part 4 (Disqualification)

const SENIORITY_MAP = {
  'C-Suite': ['chief', 'ceo', 'cto', 'cfo', 'coo', 'cmo', 'chro', 'cio', 'cxo', 'founder', 'co-founder', 'cofounder'],
  'VP': ['vp', 'vice president', 'svp', 'evp'],
  'Director': ['director', 'head of', 'head -', 'principal'],
  'Manager': ['manager', 'lead', 'senior manager', 'team lead']
};

// STRONG signals: person clearly works in property/STR (one match = relevant)
const PROPERTY_KEYWORDS_STRONG = [
  // Core property types
  'holiday home', 'holiday homes', 'vacation rental', 'vacation rentals',
  'short-term rental', 'short term rental', 'serviced apartment', 'aparthotel', 'apart-hotel',
  'holiday letting', 'holiday lettings',
  // Specific operations
  'property management', 'property manager', 'property portfolio',
  'superhost', 'co-host', 'cohost',
  'airbnb host', 'vrbo host', 'booking.com host',
  'rental property', 'rental properties', 'rental business', 'lettings',
  'rental income', 'rental portfolio',
  // STR-specific phrases
  'str operator', 'str portfolio', 'str business', 'str revenue',
  'occupancy rate', 'revenue per available',
  'ota ranking', 'ota optimization',
  'nightly rate', 'listing optimization',
];

// WEAK signals: need 2+ matches to qualify (too broad alone)
const PROPERTY_KEYWORDS_WEAK = [
  'property', 'properties', 'villa', 'villas', 'cottage', 'cottages', 'chalet',
  'airbnb', 'vrbo', 'booking.com',
  'host', 'hosting', 'accommodation', 'lodging',
  'occupancy', 'revenue management', 'ota',
  'dynamic pricing', 'channel manager',
  'guest experience', 'guest satisfaction', 'guest communication',
  'housekeeping', 'check-in', 'checkout', 'turnover',
  'real estate', 'estate agent', 'homes group',
  'hospitality', 'travel', 'tourism', 'leisure',
];

// Vendor/service-provider patterns — people who SELL TO property operators, not operators themselves
// These people talk about "vacation rentals" but they're consultants/tools, not owners/managers
const VENDOR_PATTERNS = [
  // "Helping/help [property people]"
  /helping\s+(vacation|short.?term|str|rental|property|holiday)\s*(rental|manager|operator|owner|home|company|business|pmc)/i,
  /help\s+(vacation|short.?term|str|rental|property|holiday)\s*(rental|manager|operator|owner|home|company|business|pmc)/i,
  /I\s+help\s+(short|str|vacation|rental|property|holiday)/i,
  // "for [property people/companies]" — service providers
  /for\s+(vacation|short.?term|str|rental|property|holiday)\s*(rental|manager|operator|owner|home|company|business|pmc|host)/i,
  /for\s+str\s+(pmc|manager|operator|owner|company|business|host)/i,
  // "solutions/consulting for"
  /solutions?\s+for\s+(property|str|vacation|rental|holiday)/i,
  /serving\s+(property|str|vacation|rental|holiday)/i,
  /consult(ant|ing)\s+(for|to|with|en)\s+(property|str|vacation|rental|pricelabs)/i,
  // Fractional roles (serve multiple companies)
  /fractional\s+(leader|cmo|cfo|coo|cto|revenue|distribution|strategy|executive)/i,
  // Tool/platform/SaaS for the industry
  /revenue\s+management\s+(tool|software|platform|solution|system|company|saas|for)/i,
  /pricing\s+(tool|software|platform|solution|system|saas)/i,
  /channel\s+manage(r|ment)\s+(tool|software|platform|solution|system|saas)/i,
  /ad\s+system|meta\s+ad|growth\s+system|marketing\s+system/i,
  /insurance\s+(company|for|partner)/i,
  // "relationships with property managers" — B2B selling to PMs
  /relationships?\s+with\s+(property|vacation|str|rental)\s*(manager|operator|owner|company)/i,
  /partner(ship|ing)s?\s+with\s+(property|vacation|str|rental)\s*(manager|operator|owner|company)/i,
];

// Roles that ARE the service StrategyCues sells — these people do revenue management,
// they don't NEED revenue management consulting. They're peers/competitors, not buyers.
const COMPETITOR_ROLE_PATTERNS = [
  /\brevenue\s+(manager|director|analyst|strategist|specialist|consultant|lead|head|officer|coordinator|executive)\b/i,
  /\b(director|head|vp|svp|evp|chief)\s+of\s+revenue\b/i,
  /\brevenue\s+management\b/i,
  /\bpricing\s+(manager|director|analyst|strategist|specialist|consultant|lead|head)\b/i,
  /\b(director|head|vp)\s+of\s+pricing\b/i,
  /\bdistribution\s+(manager|director|analyst|strategist|specialist|lead|head)\b/i,
  /\byield\s+(manager|analyst|director)\b/i,
  /\brevenue\s+optimi[sz]ation\b/i,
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
  const title = (lead.currentTitle || lead.headline || '');
  for (const pattern of COMPETITOR_ROLE_PATTERNS) {
    const match = title.match(pattern);
    if (match) return { isCompetitor: true, reason: `Competitor role: "${match[0]}"` };
  }
  return { isCompetitor: false, reason: null };
}

function hasPropertyRelevance(lead, campaign) {
  const text = [
    lead.currentTitle, lead.headline, lead.currentCompany, lead.summary, lead.companyDescription
  ].filter(Boolean).join(' ').toLowerCase();

  // Check campaign target industries (strong signal)
  const industries = campaign?.targetIndustries || [];
  for (const ind of industries) {
    if (text.includes(ind.toLowerCase())) return { relevant: true, reason: `Industry: ${ind}` };
  }

  // Strong keywords — one match is enough
  for (const kw of PROPERTY_KEYWORDS_STRONG) {
    if (text.includes(kw)) return { relevant: true, reason: `Property: ${kw}` };
  }

  // Weak keywords — need 2+ matches to qualify
  let weakMatches = [];
  for (const kw of PROPERTY_KEYWORDS_WEAK) {
    if (text.includes(kw)) weakMatches.push(kw);
  }
  if (weakMatches.length >= 2) {
    return { relevant: true, reason: `Property signals: ${weakMatches.slice(0, 3).join(', ')}` };
  }

  return { relevant: false, reason: 'No property/STR industry signals' };
}


function matchesICP(lead, campaign) {
  if (!campaign) return { matched: false, score: 0, titleMatch: false, seniorityMatch: false, geographyMatch: false, propertyRelevant: false, reason: 'No active campaign' };

  const title = (lead.currentTitle || lead.headline || '').toLowerCase();
  const location = (lead.location || '').toLowerCase();
  let score = 0;
  let reasons = [];

  // CRITICAL: Check property/industry relevance FIRST
  const propRelevance = hasPropertyRelevance(lead, campaign);
  if (propRelevance.relevant) {
    score += 5; // Strong boost — this is the primary signal
    reasons.push(propRelevance.reason);
  }

  // Title match (only meaningful if in the right industry)
  const titleMatch = checkTitleMatch(title, campaign.primaryTitles, campaign.secondaryTitles);
  if (titleMatch.primary) { score += 3; reasons.push(`Title: ${titleMatch.matched}`); }
  else if (titleMatch.secondary) { score += 2; reasons.push(`Secondary title: ${titleMatch.matched}`); }

  // Seniority match
  const seniorityMatch = checkSeniorityMatch(title, campaign.seniorityLevel);
  if (seniorityMatch) { score += 2; reasons.push(`Seniority: ${seniorityMatch}`); }

  // Geography match
  const geographyMatch = checkGeographyMatch(location, campaign.geographyPrimary);
  if (geographyMatch) { score += 2; reasons.push(`Geography: ${location}`); }

  // Must have property relevance + at least one other signal to match
  const matched = propRelevance.relevant && score >= 7;

  return {
    matched,
    score,
    titleMatch: titleMatch.primary || titleMatch.secondary,
    seniorityMatch: !!seniorityMatch,
    geographyMatch,
    propertyRelevant: propRelevance.relevant,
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
  // Check each word of target against title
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

  // Match if detected is at or above target seniority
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
  if (!geographies || geographies.length === 0) return true; // no filter = match all
  const loc = location.toLowerCase();

  for (const geo of geographies) {
    const geoLower = geo.toLowerCase().trim();
    if (loc.includes(geoLower)) return true;

    // Check aliases
    for (const [, aliases] of Object.entries(CITY_ALIASES)) {
      if (aliases.includes(geoLower) && aliases.some(a => loc.includes(a))) return true;
    }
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

  // Competitors — people who work at competitor companies are seeds, not pipeline
  for (const comp of (campaign.competitors || [])) {
    if (company.includes(comp.toLowerCase())) return { disqualified: true, reason: `Competitor employee: ${comp}` };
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
