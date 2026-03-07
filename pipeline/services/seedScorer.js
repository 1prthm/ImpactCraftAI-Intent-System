// Seed Relevance Scorer
// Seeds are competitors/influencers — scored on industry relevance, content quality, and influence
// NOT on ICP match (seeds aren't the target audience)

function scoreSeedRelevance(profile, posts, campaign) {
  const scores = {
    industryRelevance: 0,    // headline/title match to industry
    contentRelevance: 0,     // posts talk about the industry
    contentVolume: 0,        // how much they post
    influence: 0,            // audience-facing content quality
  };
  const details = [];

  const industryKeywords = buildIndustryKeywords(campaign);

  // 1. Industry relevance from profile
  const profileText = [
    profile.headline || '',
    profile.currentTitle || '',
    profile.summary || '',
    profile.currentCompany || ''
  ].join(' ').toLowerCase();

  let profileMatches = 0;
  for (const kw of industryKeywords) {
    if (profileText.includes(kw)) profileMatches++;
  }

  if (profileMatches >= 4) { scores.industryRelevance = 10; details.push('Strong industry profile'); }
  else if (profileMatches >= 2) { scores.industryRelevance = 7; details.push('Relevant profile'); }
  else if (profileMatches >= 1) { scores.industryRelevance = 4; details.push('Some industry match'); }

  // Competitor company match — high relevance
  const competitors = (campaign?.competitors || []).map(c => c.toLowerCase());
  const company = (profile.currentCompany || '').toLowerCase();
  if (competitors.some(c => company.includes(c) || c.includes(company))) {
    scores.industryRelevance = 10;
    details.push(`Competitor: ${profile.currentCompany}`);
  }

  // 2. Content relevance from posts
  if (posts && posts.length > 0) {
    let relevantPosts = 0;
    let totalKeywordHits = 0;

    for (const post of posts) {
      const text = (post.postText || post.text || '').toLowerCase();
      if (!text) continue;

      let hits = 0;
      for (const kw of industryKeywords) {
        if (text.includes(kw)) hits++;
      }
      if (hits > 0) {
        relevantPosts++;
        totalKeywordHits += hits;
      }
    }

    // Content relevance
    const relevanceRatio = posts.length > 0 ? relevantPosts / posts.length : 0;
    if (relevanceRatio >= 0.6) { scores.contentRelevance = 10; details.push(`${relevantPosts}/${posts.length} posts relevant`); }
    else if (relevanceRatio >= 0.3) { scores.contentRelevance = 7; details.push(`${relevantPosts}/${posts.length} posts relevant`); }
    else if (relevantPosts > 0) { scores.contentRelevance = 4; details.push(`${relevantPosts}/${posts.length} posts relevant`); }

    // Content volume
    if (posts.length >= 10) { scores.contentVolume = 8; details.push('Active poster'); }
    else if (posts.length >= 5) { scores.contentVolume = 5; details.push('Regular poster'); }
    else if (posts.length >= 1) { scores.contentVolume = 3; details.push('Some posts'); }

    // Influence — substantive content that educates/engages their audience
    const influenceKeywords = [
      'how to', 'tips', 'strategy', 'here\'s what', 'lesson', 'insight',
      'mistake', 'the key', 'we found', 'data shows', 'results',
      'case study', 'our clients', 'we helped', 'best practice',
      'announcement', 'excited to share', 'launching', 'introducing'
    ];
    let influencePosts = 0;
    for (const post of posts) {
      const text = (post.postText || post.text || '').toLowerCase();
      if (text.length > 150 && influenceKeywords.some(k => text.includes(k))) {
        influencePosts++;
      }
    }
    if (influencePosts >= 3) { scores.influence = 10; details.push('High influence content'); }
    else if (influencePosts >= 1) { scores.influence = 6; details.push('Some influence content'); }
  }

  // Composite: weighted average
  const composite = Math.round(
    (scores.industryRelevance * 3 +
     scores.contentRelevance * 3 +
     scores.contentVolume * 1 +
     scores.influence * 3) / 10 * 10
  );

  const relevanceScore = Math.min(100, composite);

  let tier;
  if (relevanceScore >= 70) tier = 'high';
  else if (relevanceScore >= 40) tier = 'moderate';
  else if (relevanceScore >= 20) tier = 'low';
  else tier = 'irrelevant';

  return {
    relevanceScore,
    tier,
    scores,
    details: details.join(' | ')
  };
}

function buildIndustryKeywords(campaign) {
  const kws = new Set();

  // From campaign target industries
  for (const ind of (campaign?.targetIndustries || [])) {
    for (const word of ind.toLowerCase().split(/[\s-]+/)) {
      if (word.length > 3) kws.add(word);
    }
    kws.add(ind.toLowerCase());
  }

  // From campaign pain keywords (industry language)
  for (const pk of (campaign?.painKeywords || [])) {
    const lower = pk.toLowerCase();
    if (lower.length > 4) kws.add(lower);
    // Also add individual significant words
    for (const word of lower.split(/\s+/)) {
      if (word.length > 4) kws.add(word);
    }
  }

  // From competitors
  for (const comp of (campaign?.competitors || [])) {
    kws.add(comp.toLowerCase());
  }

  // Core industry terms always relevant for STR/revenue management
  const coreTerms = [
    'revenue management', 'dynamic pricing', 'short-term rental', 'vacation rental',
    'holiday home', 'str ', 'airbnb', 'vrbo', 'booking.com', 'ota ',
    'occupancy', 'revpar', 'adr', 'property management', 'channel manager',
    'hospitality', 'rental', 'pricing strategy', 'yield management',
    'pricelabs', 'beyond pricing', 'wheelhouse', 'guesty', 'hostaway'
  ];
  for (const t of coreTerms) kws.add(t);

  return Array.from(kws);
}

module.exports = { scoreSeedRelevance };
