/**
 * backfill_intent_source.js — Backfill intentSource (post URL) for existing pipeline leads
 * by matching their seedSource + engagement to PostScraped records
 */

require('dotenv').config();
const mongoose = require('mongoose');
const Pipeline = require('../models/Pipeline');
const PostScraped = require('../models/PostScraped');
const gsheets = require('../services/googleSheets');

async function run() {
  await mongoose.connect(process.env.MONGODB_URI);

  const leads = await Pipeline.find({ $or: [{ intentSource: { $exists: false } }, { intentSource: '' }] });
  console.log(`${leads.length} leads need intentSource backfill`);

  // Group posts by seedSource for efficient lookup
  const allPosts = await PostScraped.find({});
  const postsBySeed = new Map();
  for (const p of allPosts) {
    const key = p.seedSource;
    if (!postsBySeed.has(key)) postsBySeed.set(key, []);
    postsBySeed.get(key).push(p);
  }

  let updated = 0;
  for (const lead of leads) {
    const seedPosts = postsBySeed.get(lead.seedSource) || [];
    if (seedPosts.length === 0) continue;

    // Try to match by engagement context or signal details
    const signalDetails = lead.signals?.[0]?.details || '';
    const engContext = lead.engagementContext || '';
    let matchedPost = null;

    // For comments: try to match the comment text against post text
    if (lead.engagementType === 'comment' && engContext) {
      // Extract the quoted text from "Commented: "some text...""
      const quotedMatch = engContext.match(/Commented:\s*"(.+?)\.{0,3}"?$/);
      const searchText = quotedMatch ? quotedMatch[1] : '';

      if (searchText) {
        // Try to find which post this comment was on — check if any post text relates
        // Since we can't perfectly match, use the first post with engagers scraped
        for (const p of seedPosts) {
          if (p.engagersScraped && p.postLink) {
            matchedPost = p;
            break;
          }
        }
      }
    }

    // For reactions: match against posts that had engagers scraped
    if (!matchedPost && lead.engagementType === 'reaction') {
      for (const p of seedPosts) {
        if (p.engagersScraped && p.postLink) {
          matchedPost = p;
          break;
        }
      }
    }

    // Fallback: just use any post with a link from this seed
    if (!matchedPost) {
      matchedPost = seedPosts.find(p => p.postLink);
    }

    if (matchedPost?.postLink) {
      await Pipeline.findByIdAndUpdate(lead._id, { intentSource: matchedPost.postLink });
      console.log(`  ${lead.fullName} → ${matchedPost.postLink}`);
      updated++;
    }
  }

  console.log(`\nUpdated ${updated} leads with intentSource`);

  // Sync to sheets
  console.log('\nSyncing to Google Sheets...');
  const inited = await gsheets.init();
  if (inited) {
    const seeds = await (require('../models/Seed')).find().sort({ createdAt: -1 });
    const allLeads = await Pipeline.find().sort({ createdAt: -1 });
    await gsheets.bulkSync(seeds, allLeads);
    console.log('Done!');
  } else {
    console.log('Sheets not connected.');
  }

  await mongoose.disconnect();
}

run().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
