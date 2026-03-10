const axios = require('axios');

function h() {
  return {
    'x-rapidapi-key': process.env.RAPIDAPI_KEY,
    'x-rapidapi-host': process.env.RAPIDAPI_HOST
  };
}

// Retry wrapper — retries on any error, up to 3 times
async function withRetry(fn, maxRetries = 3, delayMs = 2000) {
  let lastErr;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      if (attempt === maxRetries) throw err;
      await new Promise(r => setTimeout(r, delayMs * (attempt + 1)));
    }
  }
  throw lastErr;
}

// POST /person — profile data.  Body: { link }
async function getProfileByUrl(linkedinUrl) {
  return withRetry(async () => {
    const { data } = await axios.post(process.env.RAPIDAPI_PERSON_URL,
      { link: linkedinUrl },
      { headers: h() }
    );
    return data;
  });
}

// GET /profile_updates — seed's own recent posts.  Params: profile_url, page
// Response: { posts: [{ postText, postLink, urn, reactionsUrn, commentsUrn, ... }] }
async function getProfilePosts(profileUrl, page = 1) {
  return withRetry(async () => {
    const { data } = await axios.get(process.env.RAPIDAPI_PROFILE_UPDATES_URL, {
      headers: h(),
      params: { profile_url: profileUrl, page }
    });
    return data;
  });
}

// GET /post_reactions — reactors on a post.  Params: reactionsUrn, page
// Response: { reactions: [{ title, subtitle, navigationUrl, reactionType, ... }] }
async function getPostReactions(reactionsUrn, page = 1) {
  return withRetry(async () => {
    const { data } = await axios.get(process.env.RAPIDAPI_POST_REACTIONS_URL, {
      headers: h(),
      params: { reactionsUrn, page }
    });
    return data;
  });
}

// GET /post_comments — commenters on a post.  Params: commentsUrn, page
// Response: { comments: [{ commenter: { navigationUrl, title, subtitle }, ... }] }
async function getPostComments(commentsUrn, page = 1) {
  return withRetry(async () => {
    const { data } = await axios.get(process.env.RAPIDAPI_POST_COMMENTS_URL, {
      headers: h(),
      params: { commentsUrn, page }
    });
    return data;
  });
}

// GET /comments_from_recent_activity — posts the seed commented on + who they were from
// Params: profile_url, page
// Response: { posts_with_comments: [{ actor: { actorLink, actorName }, highlightedComment: { commenter: { navigationUrl }, reply: { commenter: { navigationUrl } } }, ... }] }
async function getInteractedProfiles(profileUrl, page = 1) {
  return withRetry(async () => {
    const { data } = await axios.get(process.env.RAPIDAPI_INTERACTED_PROFILES_URL, {
      headers: h(),
      params: { profile_url: profileUrl, page }
    });
    return data;
  });
}

// Extract location from API data — checks all possible fields
function extractLocation(d, experiences) {
  // Primary fields
  if (d.addressWithCountry) return d.addressWithCountry;
  if (d.addressWithoutCountry) return d.addressWithoutCountry;

  // Geo object variants
  if (d.geo?.full) return d.geo.full;
  if (d.geo?.city && d.geo?.country) return `${d.geo.city}, ${d.geo.country}`;
  if (d.geoLocation) return d.geoLocation;
  if (d.locationName) return d.locationName;
  if (d.geoLocationName) return d.geoLocationName;

  // Fallback: experience metadata (e.g. "Dubai, United Arab Emirates · On-site")
  const exp = experiences || [];
  for (const e of exp) {
    if (e.metadata) {
      // Strip work type suffixes like "· On-site", "· Remote", "· Hybrid"
      return e.metadata.replace(/\s*·\s*(On-site|Remote|Hybrid|On-Site).*$/i, '').trim();
    }
  }

  return '';
}

// Normalize /person response into Lead schema
// /person returns: { success, status, data: { firstName, lastName, fullName, publicIdentifier,
//   headline, connections, followers, addressWithCountry, profilePic, experiences: [...] } }
function normalizeProfile(raw, linkedinUrl) {
  const d = raw?.data || {};
  const exp = Array.isArray(d.experiences) ? d.experiences : [];
  const first = exp[0] || {};

  // Company name extraction:
  // - Breakdown experiences: title = company name, subtitle = "Full-time · 3 yrs", subComponents[0].title = job title
  // - Normal experiences: subtitle = company name (e.g. "PriceLabs · Full-time"), title = job title
  let companyName = '';
  if (first.breakdown) {
    // Breakdown: title IS the company name
    companyName = first.title || '';
  } else {
    // Normal: company is in subtitle
    companyName = first.subtitle || first.company?.name || first.companyName || '';
    // If subtitle is a duration like "3 yrs 6 mos", title might be company
    if (/^\d/.test(companyName) || !companyName) {
      companyName = first.title || '';
    }
  }
  // Strip employment type suffixes: "PriceLabs · Full-time" → "PriceLabs"
  companyName = companyName.replace(/\s*·\s*(Full-time|Part-time|Self-employed|Freelance|Contract|Internship|Seasonal|Apprenticeship).*$/i, '').trim();
  // If still looks like a duration or employment type, try companyLink1/2
  if (/^\d+\s*(yr|mo)/i.test(companyName) || /^(Full-time|Part-time|Self-employed)/i.test(companyName)) {
    const link = first.companyLink1 || first.companyLink2;
    if (link) {
      const match = link.match(/\/company\/([^/]+)/);
      if (match) companyName = match[1].replace(/-/g, ' ');
    }
  }

  // Title: for breakdown experiences, the actual title is in subComponents[0].title
  let title = first.title || '';
  if (first.breakdown && first.subComponents?.[0]?.title) {
    title = first.subComponents[0].title;
  }
  // Strip employment type from title too
  title = title.replace(/\s*·\s*(Full-time|Part-time|Self-employed|Freelance|Contract|Internship|Seasonal|Apprenticeship).*$/i, '').trim();

  // Company description from subComponents
  let companyDescription = '';
  if (first.subComponents?.[0]?.description?.[0]?.text) {
    companyDescription = first.subComponents[0].description[0].text;
  }

  // Name fallback chain: fullName → firstName+lastName → publicIdentifier
  let fullName = (d.fullName || '').trim();
  let firstName = (d.firstName || '').trim();
  let lastName = (d.lastName || '').trim();

  if (!fullName) fullName = `${firstName} ${lastName}`.trim();
  if (!fullName && d.publicIdentifier) {
    // Extract name from publicIdentifier: "jacob-croker-5b688040" → "Jacob Croker"
    let clean = d.publicIdentifier.replace(/-[a-f0-9]{6,}$/i, '');
    fullName = clean.split('-').filter(Boolean).map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    const parts = fullName.split(' ');
    firstName = parts[0] || '';
    lastName = parts.slice(1).join(' ') || '';
  }

  return {
    linkedinUrl,
    publicIdentifier: d.publicIdentifier || '',
    firstName,
    lastName,
    fullName,
    headline:         d.headline   || '',
    summary:          d.summary    || d.about || '',
    location:         extractLocation(d, exp),
    profilePicture:   d.profilePic || '',
    connectionCount:  d.connections || 0,
    followerCount:    d.followers || 0,
    currentCompany:   companyName,
    currentTitle:     title,
    companyDescription,
    rawData: raw
  };
}

// Strip query params from a LinkedIn URL (e.g. actorLink has ?miniProfileUrn=...)
function cleanLinkedInUrl(url) {
  if (!url) return null;
  try { return new URL(url).origin + new URL(url).pathname; }
  catch { return url.split('?')[0]; }
}

// GET /similar_profiles — find similar profiles to a given profile
// Params: profileUrl, page
// Response: { success, status, response: [{ publicIdentifier, titleV2, subtitleV2, textActionTarget, ... }] }
async function getSimilarProfiles(profileUrl, page = 1) {
  return withRetry(async () => {
    const { data } = await axios.get(process.env.RAPIDAPI_SIMILAR_PROFILES_URL, {
      headers: h(),
      params: { profileUrl, page }
    });
    return data;
  });
}

module.exports = {
  getProfileByUrl,
  getProfilePosts,
  getPostReactions,
  getPostComments,
  getInteractedProfiles,
  getSimilarProfiles,
  normalizeProfile,
  cleanLinkedInUrl
};
