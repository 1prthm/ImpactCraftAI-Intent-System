const express = require('express');
const router = express.Router();
const Seed = require('../models/Seed');
const Pipeline = require('../models/Pipeline');
const PostScraped = require('../models/PostScraped');
const linkedin = require('../services/linkedin');
const { getActiveCampaign } = require('../services/campaign');
const { matchesICP, isDisqualified, hasPropertyRelevance, isVendorNotOperator, isCompetitorRole } = require('../services/filter');
const { detectSignals } = require('../services/signals');
const { computeScore } = require('../services/scorer');
const { generatePersonalizationNotes, recommendAngle } = require('../services/personalizer');
const { scoreSeedRelevance } = require('../services/seedScorer');
const { qualifyLead } = require('../services/aiQualifier');
const log = require('../services/logger');

// ─── ABORT FLAG ──────────────────────────────────────────────────────────────

let abortFlag = false;
function shouldAbort() { return abortFlag; }
function resetAbort() { abortFlag = false; }

router.post('/stop', (req, res) => {
  abortFlag = true;
  log.warn('STOP requested — aborting current enrichment...');
  res.json({ success: true, message: 'Stop signal sent' });
});

// ─── COOLDOWN HELPER ─────────────────────────────────────────────────────────

const COOLDOWN_DAYS = 30;

async function isPersonOnCooldown(url) {
  const cutoff = new Date(Date.now() - COOLDOWN_DAYS * 24 * 60 * 60 * 1000);

  // Extract publicIdentifier from URL to catch both vanity and ACo URL formats
  const idMatch = url.match(/\/in\/([^/?]+)/);
  const publicId = idMatch ? idMatch[1] : null;

  // Search by both linkedinUrl AND publicIdentifier to catch duplicates across URL formats
  const seedMatch = await Seed.findOne({ $or: [{ linkedinUrl: url }, ...(publicId ? [{ publicIdentifier: publicId }] : [])] });
  if (seedMatch && seedMatch.lastScrapedAt && seedMatch.lastScrapedAt > cutoff) {
    return { onCooldown: true, where: 'seed', name: seedMatch.fullName, lastScraped: seedMatch.lastScrapedAt };
  }

  const pipeMatch = await Pipeline.findOne({ $or: [{ linkedinUrl: url }, ...(publicId ? [{ publicIdentifier: publicId }] : [])] });
  if (pipeMatch && pipeMatch.lastScrapedAt && pipeMatch.lastScrapedAt > cutoff) {
    return { onCooldown: true, where: 'pipeline', name: pipeMatch.fullName, lastScraped: pipeMatch.lastScrapedAt };
  }

  // Person exists but cooldown expired — eligible for re-scrape
  if (seedMatch) return { onCooldown: false, exists: true, where: 'seed', doc: seedMatch };
  if (pipeMatch) return { onCooldown: false, exists: true, where: 'pipeline', doc: pipeMatch };

  return { onCooldown: false, exists: false };
}

// ─── SSE LOGS ───────────────────────────────────────────────────────────────

router.get('/logs/stream', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders();
  log.addClient(res);
});

// ─── SEEDS ──────────────────────────────────────────────────────────────────

router.get('/seeds', async (req, res) => {
  try {
    const seeds = await Seed.find().sort({ createdAt: -1 });
    res.json({ success: true, seeds });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.post('/seeds', async (req, res) => {
  const { linkedinUrl } = req.body;
  if (!linkedinUrl) return res.status(400).json({ success: false, error: 'linkedinUrl is required' });

  try {
    log.info(`Adding seed: ${linkedinUrl}`);
    const existing = await Seed.findOne({ linkedinUrl });
    if (existing) {
      log.warn('Seed already exists');
      return res.status(409).json({ success: false, error: 'Seed already exists', seed: existing });
    }

    log.info('Scraping profile...');
    const raw = await linkedin.getProfileByUrl(linkedinUrl);
    const profileData = linkedin.normalizeProfile(raw, linkedinUrl);
    log.ok(`Scraped: ${profileData.fullName} | ${profileData.currentTitle} @ ${profileData.currentCompany}`);

    // Score seed relevance — scrape posts to evaluate
    const campaign = getActiveCampaign();
    let relevance = { relevanceScore: 0, tier: 'unscored', details: null };

    log.info('Scraping posts for relevance scoring...');
    let scrapedPosts = [];
    try {
      const postsData = await linkedin.getProfilePosts(linkedinUrl);
      scrapedPosts = postsData?.posts || [];
      log.info(`Found ${scrapedPosts.length} posts`);
      relevance = scoreSeedRelevance(profileData, scrapedPosts, campaign);
      log.info(`Relevance: ${relevance.relevanceScore}/100 (${relevance.tier}) — ${relevance.details}`);
    } catch (err) {
      log.warn(`Could not scrape posts: ${err.message}`);
      relevance = scoreSeedRelevance(profileData, [], campaign);
    }

    const seed = await Seed.create({
      ...profileData,
      campaignId: campaign?.id || null,
      relevanceScore: relevance.relevanceScore,
      relevanceTier: relevance.tier,
      relevanceDetails: relevance.details,
      lastScrapedAt: new Date()
    });
    log.ok(`Seed saved: ${seed.fullName} (relevance: ${relevance.relevanceScore})`);

    // Push to Google Sheet

    // Save scraped posts to PostScraped so enrichment doesn't re-scrape them
    let savedPosts = 0;
    for (const post of scrapedPosts) {
      const postUrn = post?.reactionsUrn || post?.commentsUrn || post?.urn || post?.postLink || null;
      if (!postUrn) continue;
      try {
        await PostScraped.create({
          postUrn,
          postLink: post?.postLink || null,
          postText: (post?.postText || post?.text || '').substring(0, 500),
          seedSource: seed._id.toString(),
          reactionsUrn: post?.reactionsUrn || null,
          commentsUrn: post?.commentsUrn || null,
          engagersScraped: false
        });
        savedPosts++;
      } catch (_) {} // Ignore duplicate key errors
    }
    if (savedPosts > 0) log.info(`Saved ${savedPosts} posts to PostScraped (ready for enrichment)`);

    res.json({ success: true, seed });
  } catch (err) {
    log.error(`Seed failed: ${err.message}`);
    res.status(500).json({ success: false, error: err.message });
  }
});

router.delete('/seeds/:id', async (req, res) => {
  try {
    await Seed.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ─── SIMILAR PROFILES → score on industry relevance, add to SEEDS ──────────

router.post('/seeds/:id/enrich/similar', async (req, res) => {
  try {
    const seed = await Seed.findById(req.params.id);
    if (!seed) return res.status(404).json({ success: false, error: 'Seed not found' });

    const nextPage = (seed.similarPage || 0) + 1;
    log.info(`--- SIMILAR PROFILES: ${seed.fullName} (page ${nextPage}) ---`);

    const candidateUrls = new Set();

    try {
      log.info(`Fetching similar profiles page ${nextPage}...`);
      const result = await linkedin.getSimilarProfiles(seed.linkedinUrl, nextPage);
      const items = result?.response || result?.data?.items || [];
      log.info(`Page ${nextPage}: ${Array.isArray(items) ? items.length : 0} profiles`);

      if (Array.isArray(items)) {
        for (const item of items) {
          const rawUrl = item.textActionTarget || item.link || item.profileUrl;
          const url = linkedin.cleanLinkedInUrl(rawUrl);
          if (url && url !== seed.linkedinUrl) {
            candidateUrls.add(url);
            log.info(`  Found: ${item.titleV2 || 'Unknown'} — ${item.subtitleV2 || ''}`);
          }
        }
      }
    } catch (err) {
      log.error(`Page ${nextPage} failed: ${err.message}`);
    }

    candidateUrls.delete(seed.linkedinUrl);
    log.info(`Total candidates: ${candidateUrls.size}`);

    if (candidateUrls.size === 0) {
      log.warn('No similar profiles found');
      return res.json({ success: true, added: 0, skipped: 0, irrelevant: 0 });
    }

    const campaign = getActiveCampaign();
    let added = 0, skipped = 0, irrelevant = 0;
    let i = 0;
    const total = candidateUrls.size;

    resetAbort();
    for (const url of candidateUrls) {
      if (shouldAbort()) { log.warn('STOPPED by user'); break; }
      i++;
      try {
        if (url.includes('/company/')) { log.warn(`[${i}/${total}] SKIPPED: company URL`); skipped++; continue; }
        // 30-day cooldown check (applies to both seed and pipeline)
        const cooldown = await isPersonOnCooldown(url);
        if (cooldown.onCooldown) {
          const daysAgo = Math.round((Date.now() - new Date(cooldown.lastScraped).getTime()) / (1000 * 60 * 60 * 24));
          log.warn(`[${i}/${total}] COOLDOWN: ${cooldown.name} (${cooldown.where}, scraped ${daysAgo}d ago)`);
          skipped++; continue;
        }

        // If exists but cooldown expired, re-scrape and overwrite
        if (cooldown.exists) {
          log.info(`[${i}/${total}] Re-scraping (cooldown expired): ${url}`);
          const raw = await linkedin.getProfileByUrl(url);
          const profileData = linkedin.normalizeProfile(raw, url);

          if (cooldown.where === 'seed') {
            await Seed.findByIdAndUpdate(cooldown.doc._id, { ...profileData, lastScrapedAt: new Date() });
            log.ok(`[${i}/${total}] UPDATED seed: ${profileData.fullName}`);
          } else {
            await Pipeline.findByIdAndUpdate(cooldown.doc._id, { ...profileData, lastScrapedAt: new Date() });
            log.ok(`[${i}/${total}] UPDATED pipeline: ${profileData.fullName}`);
          }
          skipped++; continue;
        }

        log.info(`[${i}/${total}] Scraping profile: ${url}`);
        const raw = await linkedin.getProfileByUrl(url);
        const profileData = linkedin.normalizeProfile(raw, url);
        log.info(`[${i}/${total}] ${profileData.fullName} | ${profileData.currentTitle} @ ${profileData.currentCompany}`);

        // Scrape posts for relevance scoring
        let posts = [];
        try {
          const postsData = await linkedin.getProfilePosts(url);
          posts = postsData?.posts || [];
          log.info(`[${i}/${total}] ${posts.length} posts found`);
        } catch (_) {
          log.warn(`[${i}/${total}] Could not fetch posts`);
        }

        // Score seed relevance
        const relevance = scoreSeedRelevance(profileData, posts, campaign);
        log.info(`[${i}/${total}] Relevance: ${relevance.relevanceScore}/100 (${relevance.tier}) — ${relevance.details}`);

        // Gate: only high-tier seeds (score >= 70)
        if (relevance.relevanceScore < 70) {
          log.warn(`[${i}/${total}] NOT HIGH TIER: score ${relevance.relevanceScore} < 70, skipping`);
          irrelevant++; continue;
        }

        await Seed.create({
          ...profileData,
          campaignId: campaign?.id || null,
          addedFrom: seed._id.toString(),
          relevanceScore: relevance.relevanceScore,
          relevanceTier: relevance.tier,
          relevanceDetails: relevance.details,
          lastScrapedAt: new Date()
        });

        log.ok(`[${i}/${total}] SEED ADDED: ${profileData.fullName} (relevance: ${relevance.relevanceScore})`);

        // Push to Google Sheet

        added++;
      } catch (err) {
        log.error(`[${i}/${total}] Failed: ${err.message}`);
        skipped++;
      }
    }

    await Seed.findByIdAndUpdate(seed._id, { similarPage: nextPage });
    log.ok(`--- DONE: ${added} seeds added, ${irrelevant} irrelevant, ${skipped} skipped (page ${nextPage}) ---`);
    res.json({ success: true, added, skipped, irrelevant });
  } catch (err) {
    log.error(`Similar profiles failed: ${err.message}`);
    res.status(500).json({ success: false, error: err.message });
  }
});

// ─── INTENT PIPELINE → scrape seed's posts, get engagers, score on ICP/intent, add to PIPELINE ──

router.post('/seeds/:id/enrich/intent', async (req, res) => {
  try {
    const seed = await Seed.findById(req.params.id);
    if (!seed) return res.status(404).json({ success: false, error: 'Seed not found' });

    log.info(`--- INTENT PIPELINE: ${seed.fullName} ---`);
    const campaign = getActiveCampaign();
    if (campaign) log.info(`Campaign: ${campaign.clientName} — targeting: ${(campaign.primaryTitles || []).join(', ')}`);

    const engagers = new Map();

    // 1. Get seed's posts → get engagers
    // Check what we already have in PostScraped for this seed
    const allSavedPosts = await PostScraped.find({ seedSource: seed._id.toString() });
    const unscrapedPosts = allSavedPosts.filter(p => !p.engagersScraped);
    let posts = [];
    let fromCache = false;

    if (unscrapedPosts.length > 0) {
      // Saved posts with engagers not yet scraped — use them, no API call needed
      log.info(`Found ${unscrapedPosts.length} saved posts (engagers not yet scraped) — skipping post API call`);
      posts = unscrapedPosts.map(sp => ({
        reactionsUrn: sp.reactionsUrn,
        commentsUrn: sp.commentsUrn,
        postText: sp.postText || '',
        postLink: sp.postLink,
        postUrn: sp.postUrn,
        _savedId: sp._id,
        _scrapedAt: sp.scrapedAt  // used as activity date proxy for cached posts
      }));
      fromCache = true;
    } else if (allSavedPosts.length > 0) {
      // All saved posts already have engagers scraped — nothing to do, skip entirely
      log.info(`All ${allSavedPosts.length} posts already enriched — skipping post scraping`);
    } else {
      // No saved posts at all — scrape fresh from API
      log.info('Scraping seed posts for engagers...');
      try {
        const postsData = await linkedin.getProfilePosts(seed.linkedinUrl);
        const rawPosts = (postsData?.posts || []).slice(0, 5);
        log.info(`Found ${rawPosts.length} posts from API`);
        for (const post of rawPosts) {
          posts.push(post);
        }
      } catch (err) { log.error(`Posts fetch failed: ${err.message}`); }
    }

    log.info(`Posts to process: ${posts.length}`);
    let newPostCount = 0, skippedPostCount = 0;

    for (let p = 0; p < posts.length; p++) {
      const post = posts[p];
      const postUrn = post.postUrn || post?.reactionsUrn || post?.commentsUrn || post?.urn || post?.postLink || null;
      const postText = post?.postText || post?.text || '';
      const postLink = post?.postLink || '';
      // Best-effort post date: try API-provided date fields, fall back to scraped_at (cached) or now (fresh)
      const postDate = post.postedAt || post.time || post.date || post.publishedAt || post.createdAt || post._scrapedAt || new Date();

      log.info(`Post ${p + 1}: "${postText.substring(0, 60)}..."`);
      newPostCount++;
      let postReactionCount = 0, postCommentCount = 0;

      try {
        if (post.reactionsUrn) {
          const reactionsData = await linkedin.getPostReactions(post.reactionsUrn);
          const reactions = reactionsData?.reactions || [];
          postReactionCount = reactions.length;
          log.info(`  Reactions: ${reactions.length}`);
          for (const r of reactions) {
            if (r.navigationUrl && r.navigationUrl !== seed.linkedinUrl && !engagers.has(r.navigationUrl)) {
              engagers.set(r.navigationUrl, { engagementType: 'reaction', postText, postLink, postDate });
            }
          }
        }
        if (post.commentsUrn) {
          const commentsData = await linkedin.getPostComments(post.commentsUrn);
          const comments = commentsData?.comments || [];
          postCommentCount = comments.length;
          log.info(`  Comments: ${comments.length}`);
          for (const c of comments) {
            const url = c?.commenter?.navigationUrl || c?.navigationUrl;
            const commentText = c?.text || c?.comment || '';
            if (url && url !== seed.linkedinUrl) {
              engagers.set(url, { engagementType: 'comment', commentText, postText, postLink, postDate });
            }
          }
        }
      } catch (err) { log.error(`  Post ${p + 1} failed: ${err.message}`); }

      // Mark post as engagers-scraped (update if from cache, create if new)
      if (post._savedId) {
        await PostScraped.findByIdAndUpdate(post._savedId, {
          engagersScraped: true,
          reactionCount: postReactionCount,
          commentCount: postCommentCount,
          engagerCount: postReactionCount + postCommentCount
        });
      } else if (postUrn) {
        try {
          await PostScraped.findOneAndUpdate(
            { postUrn },
            {
              postUrn,
              postLink: post?.postLink || null,
              postText: postText.substring(0, 500),
              seedSource: seed._id.toString(),
              reactionsUrn: post?.reactionsUrn || null,
              commentsUrn: post?.commentsUrn || null,
              engagersScraped: true,
              reactionCount: postReactionCount,
              commentCount: postCommentCount,
              engagerCount: postReactionCount + postCommentCount
            },
            { upsert: true }
          );
        } catch (_) {}
      }
    }

    log.info(`Posts processed: ${newPostCount}${fromCache ? ' (from cache — 0 API calls for post listing)' : ''}`);

    // 2. Seed's recent activity (skip if already scraped)
    if (seed.activityScraped) {
      log.info('Seed activity already scraped — skipping');
    } else {
      log.info('Checking seed activity...');
      try {
        const interacted = await linkedin.getInteractedProfiles(seed.linkedinUrl);
        const actPosts = interacted?.posts_with_comments || [];
        log.info(`Activity: ${actPosts.length} posts`);

        for (const post of actPosts) {
          const postText = post?.actor?.postText || post?.postTitle || '';
          const actPostLink = post?.postLink || post?.postUrl || '';
          const actorUrl = linkedin.cleanLinkedInUrl(post?.actor?.actorLink);
          const actPostDate = new Date(); // activity feed = always recent
          if (actorUrl && actorUrl !== seed.linkedinUrl && !engagers.has(actorUrl))
            engagers.set(actorUrl, { engagementType: 'content_creator', isContentCreator: true, postText, postLink: actPostLink, postDate: actPostDate });

          const cUrl = post?.highlightedComment?.commenter?.navigationUrl;
          const cText = post?.highlightedComment?.text || '';
          if (cUrl && cUrl !== seed.linkedinUrl && !engagers.has(cUrl))
            engagers.set(cUrl, { engagementType: 'comment', commentText: cText, postText, postLink: actPostLink, postDate: actPostDate });

          const rUrl = post?.highlightedComment?.reply?.commenter?.navigationUrl;
          const rText = post?.highlightedComment?.reply?.text || '';
          if (rUrl && rUrl !== seed.linkedinUrl && !engagers.has(rUrl))
            engagers.set(rUrl, { engagementType: 'comment', commentText: rText, postText, postLink: actPostLink, postDate: actPostDate });
        }
      } catch (err) { log.error(`Activity failed: ${err.message}`); }
      await Seed.findByIdAndUpdate(seed._id, { activityScraped: true });
    }

    log.info(`Total engagers: ${engagers.size}`);

    if (engagers.size === 0) {
      log.warn('No engagers found');
      return res.json({ success: true, added: 0, rejected: 0 });
    }

    // 3. Build set of seed company names — anyone at these companies is NOT a pipeline prospect
    const allSeeds = await Seed.find({}, { currentCompany: 1 });
    const seedCompanies = new Set(
      allSeeds.map(s => {
        let name = (s.currentCompany || '').toLowerCase().trim();
        // Strip "· Full-time" etc suffixes
        name = name.replace(/\s*·\s*(full-time|part-time|self-employed|freelance|contract).*/i, '').trim();
        return name;
      }).filter(c => c && c.length > 1)
    );
    log.info(`Seed companies to exclude: ${[...seedCompanies].join(', ')}`);

    // Helper: try to save a rejected pipeline lead as a seed (if industry-relevant)
    async function tryAddAsSeed(profileData, rejectReason, campaign, parentSeedId) {
      try {
        // Already a seed? Skip
        const existingSeed = await Seed.findOne({ linkedinUrl: profileData.linkedinUrl });
        if (existingSeed) return false;

        // Score seed relevance (without posts — we already scraped the profile, don't burn another API call)
        const relevance = scoreSeedRelevance(profileData, [], campaign);
        if (relevance.relevanceScore < 70) return false; // Only high-tier profiles become seeds

        await Seed.create({
          ...profileData,
          campaignId: campaign?.id || null,
          addedFrom: parentSeedId,
          relevanceScore: relevance.relevanceScore,
          relevanceTier: relevance.tier,
          relevanceDetails: `${relevance.details} | Auto-seeded: ${rejectReason}`,
          lastScrapedAt: new Date()
        });
        return true;
      } catch (_) { return false; }
    }

    // 4. Score engagers on ICP + intent (these are potential ImpactCraft prospects)
    let added = 0, rejected = 0, autoSeeded = 0;
    let i = 0;
    const total = engagers.size;

    resetAbort();
    for (const [url, engagementCtx] of engagers) {
      if (shouldAbort()) { log.warn('STOPPED by user'); break; }
      i++;
      try {
        if (url.includes('/company/')) { log.warn(`[${i}/${total}] SKIPPED: company URL`); continue; }

        // Activity gate — pipeline leads must have been active in the last 30 days
        const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
        if (engagementCtx.postDate && new Date(engagementCtx.postDate) < thirtyDaysAgo) {
          const daysOld = Math.round((Date.now() - new Date(engagementCtx.postDate).getTime()) / (1000 * 60 * 60 * 24));
          log.warn(`[${i}/${total}] INACTIVE: engagement ${daysOld}d ago (> 30d) — skipping`);
          rejected++; continue;
        }

        // 30-day cooldown check
        const cooldown = await isPersonOnCooldown(url);
        if (cooldown.onCooldown) {
          const daysAgo = Math.round((Date.now() - new Date(cooldown.lastScraped).getTime()) / (1000 * 60 * 60 * 24));
          log.warn(`[${i}/${total}] COOLDOWN: ${cooldown.name} (${cooldown.where}, scraped ${daysAgo}d ago)`);
          continue;
        }

        log.info(`[${i}/${total}] Scraping: ${url}`);
        const raw = await linkedin.getProfileByUrl(url);
        const profileData = linkedin.normalizeProfile(raw, url);
        log.info(`[${i}/${total}] ${profileData.fullName} | ${profileData.currentTitle} @ ${profileData.currentCompany} | ${engagementCtx.engagementType}`);

        // If person exists but cooldown expired → re-scrape and overwrite
        if (cooldown.exists) {
          const now = new Date();
          if (cooldown.where === 'pipeline') {
            await Pipeline.findByIdAndUpdate(cooldown.doc._id, {
              ...profileData, lastScrapedAt: now
            });
            log.ok(`[${i}/${total}] UPDATED (pipeline, cooldown expired): ${profileData.fullName}`);
          } else {
            await Seed.findByIdAndUpdate(cooldown.doc._id, {
              ...profileData, lastScrapedAt: now
            });
            log.ok(`[${i}/${total}] UPDATED (seed, cooldown expired): ${profileData.fullName}`);
          }
          continue;
        }

        // Seed company match — check company field AND headline for seed company names
        const engagerCompany = (profileData.currentCompany || '').toLowerCase().trim();
        const engagerHeadline = (profileData.headline || '').toLowerCase();
        const matchedSeedCo = [...seedCompanies].find(sc =>
          (engagerCompany && (engagerCompany.includes(sc) || sc.includes(engagerCompany))) ||
          engagerHeadline.includes(sc)
        );
        if (matchedSeedCo) {
          const reason = `Seed company: "${matchedSeedCo}"`;
          const seeded = await tryAddAsSeed(profileData, reason, campaign, seed._id.toString());
          log.warn(`[${i}/${total}] REJECTED: works at seed company "${matchedSeedCo}"${seeded ? ' → AUTO-SEEDED' : ''}`);
          if (seeded) autoSeeded++;
          rejected++; continue;
        }

        // Vendor check — people who SELL TO property operators, not operators themselves
        const vendor = isVendorNotOperator(profileData);
        if (vendor.isVendor) {
          const seeded = await tryAddAsSeed(profileData, vendor.reason, campaign, seed._id.toString());
          log.warn(`[${i}/${total}] REJECTED: ${vendor.reason}${seeded ? ' → AUTO-SEEDED' : ''}`);
          if (seeded) autoSeeded++;
          rejected++; continue;
        }

        // Competitor role check — people whose job IS revenue management (peers, not buyers)
        const compRole = isCompetitorRole(profileData);
        if (compRole.isCompetitor) {
          const seeded = await tryAddAsSeed(profileData, compRole.reason, campaign, seed._id.toString());
          log.warn(`[${i}/${total}] REJECTED: ${compRole.reason}${seeded ? ' → AUTO-SEEDED' : ''}`);
          if (seeded) autoSeeded++;
          rejected++; continue;
        }

        // Disqualification
        if (campaign) {
          const dq = isDisqualified(profileData, campaign);
          if (dq.disqualified) {
            log.warn(`[${i}/${total}] DISQUALIFIED: ${dq.reason}`);
            rejected++; continue;
          }
        }

        // ICP match (this is the REAL target audience check — must be in property/STR industry)
        const icp = campaign ? matchesICP(profileData, campaign) : { matched: false, score: 0, reason: 'No campaign' };

        // Intent signals from how they engaged
        const signals = detectSignals(profileData, engagementCtx, campaign);
        const { compositeScore, intentTier } = computeScore(signals, campaign?.signalWeights, null);
        log.info(`[${i}/${total}] ICP: ${icp.matched ? 'MATCH' : 'no'} (${icp.reason}) | Property: ${icp.propertyRelevant ? 'YES' : 'no'} | Score: ${compositeScore} | Tier: ${intentTier}`);

        // Gate: Must have property relevance to enter pipeline
        if (!icp.propertyRelevant) {
          log.warn(`[${i}/${total}] REJECTED: not in B2B SaaS industry`);
          rejected++; continue;
        }

        // Must be at least "low" tier (score >= 15)
        if (intentTier === 'none') {
          log.warn(`[${i}/${total}] REJECTED: score ${compositeScore} too low`);
          rejected++; continue;
        }

        // Final duplicate guard — check by publicIdentifier before insert
        const existingPipeline = await Pipeline.findOne({
          $or: [
            { linkedinUrl: profileData.linkedinUrl },
            ...(profileData.publicIdentifier ? [{ publicIdentifier: profileData.publicIdentifier }] : [])
          ]
        });
        if (existingPipeline) {
          log.warn(`[${i}/${total}] DUPLICATE: ${profileData.fullName} already in pipeline`);
          rejected++; continue;
        }

        // AI Qualification — GPT-4o decides if this person is truly in our TG
        log.info(`[${i}/${total}] AI qualifying ${profileData.fullName}...`);
        const aiResult = await qualifyLead(profileData);
        log.info(`[${i}/${total}] AI verdict: ${aiResult.decision} — ${aiResult.reason}`);

        if (aiResult.decision === 'NO') {
          log.warn(`[${i}/${total}] AI REJECTED: ${profileData.fullName} — not in TG`);
          rejected++; continue;
        }

        if (aiResult.decision === 'SEED') {
          // AI says SEED — add directly, no relevance gate needed
          const existingSeed = await Seed.findOne({
            $or: [
              { linkedinUrl: profileData.linkedinUrl },
              ...(profileData.publicIdentifier ? [{ publicIdentifier: profileData.publicIdentifier }] : [])
            ]
          });
          if (existingSeed) {
            log.warn(`[${i}/${total}] AI → SEED: ${profileData.fullName} (already a seed)`);
          } else {
            const relevance = scoreSeedRelevance(profileData, [], campaign);
            await Seed.create({
              ...profileData,
              campaignId: campaign?.id || null,
              addedFrom: seed._id.toString(),
              relevanceScore: relevance.relevanceScore,
              relevanceTier: relevance.tier,
              relevanceDetails: `${relevance.details} | AI-seeded: ${aiResult.reason}`,
              lastScrapedAt: new Date()
            });
            log.ok(`[${i}/${total}] AI → SEED ADDED: ${profileData.fullName}`);

            // Push to Google Sheet

            autoSeeded++;
          }
          rejected++; continue;
        }

        // decision === 'YES' or 'SKIP' (API error — let through on existing filter pass)

        const personalizationNotes = generatePersonalizationNotes(profileData, signals, campaign);
        const angle = recommendAngle(signals, campaign);

        // Build engagement context string — full text, no truncation
        let engagementContext = '';
        if (engagementCtx.engagementType === 'comment') {
          engagementContext = engagementCtx.commentText ? `Commented: "${engagementCtx.commentText}"` : 'Commented on post';
        } else if (engagementCtx.engagementType === 'reaction') {
          engagementContext = engagementCtx.postText ? `Reacted to: "${engagementCtx.postText}"` : 'Reacted to post';
        } else if (engagementCtx.engagementType === 'content_creator') {
          engagementContext = 'Content creator in the space';
        }

        const intentSource = engagementCtx.postLink || '';

        await Pipeline.create({
          ...profileData,
          seedSource: seed._id.toString(),
          seedSourceName: seed.fullName,
          campaignId: campaign?.id || null,
          source: 'intent',
          engagementType: engagementCtx.engagementType || '',
          engagementContext,
          intentSource,
          signals, compositeScore, intentTier,
          icpMatch: { matched: icp.matched, score: icp.score, reason: icp.reason },
          personalizationNotes, recommendedAngle: angle,
          lastScrapedAt: new Date()
        });

        log.ok(`[${i}/${total}] PIPELINE: ${profileData.fullName} (score: ${compositeScore}, ${intentTier}) [${engagementCtx.engagementType} on ${seed.fullName}]`);

        // Push to Google Sheet

        added++;
      } catch (err) {
        log.error(`[${i}/${total}] Failed: ${err.message}`);
      }
    }

    await Seed.findByIdAndUpdate(seed._id, {
      enriched: true,
      enrichedAt: new Date(),
      pipelineCount: (seed.pipelineCount || 0) + added
    });

    log.ok(`--- DONE: ${added} to pipeline, ${rejected} rejected, ${autoSeeded} auto-seeded ---`);
    res.json({ success: true, added, rejected, autoSeeded });
  } catch (err) {
    log.error(`Intent pipeline failed: ${err.message}`);
    res.status(500).json({ success: false, error: err.message });
  }
});

// ─── PIPELINE ───────────────────────────────────────────────────────────────

router.get('/pipeline', async (req, res) => {
  try {
    const filter = {};
    if (req.query.seedId) filter.seedSource = req.query.seedId;
    const leads = await Pipeline.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, leads });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.delete('/pipeline/:id', async (req, res) => {
  try {
    await Pipeline.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
