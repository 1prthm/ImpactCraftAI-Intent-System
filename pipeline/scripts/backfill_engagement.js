/**
 * backfill_engagement.js — Backfill engagementType, engagementContext, seedSourceName
 * for existing pipeline leads from their signal details
 */

require('dotenv').config();
const mongoose = require('mongoose');
const Pipeline = require('../models/Pipeline');
const Seed = require('../models/Seed');
const gsheets = require('../services/googleSheets');

async function run() {
  await mongoose.connect(process.env.MONGODB_URI);

  // Build seed name lookup
  const seeds = await Seed.find({}, { fullName: 1 });
  const seedMap = new Map(seeds.map(s => [s._id.toString(), s.fullName]));

  const leads = await Pipeline.find({});
  console.log(`Processing ${leads.length} leads...`);

  let updated = 0;
  for (const lead of leads) {
    const updates = {};

    // Backfill seedSourceName
    if (!lead.seedSourceName && lead.seedSource) {
      updates.seedSourceName = seedMap.get(lead.seedSource) || '';
    }

    // Backfill engagementType and engagementContext from signal details
    if (!lead.engagementType && lead.signals?.length > 0) {
      const s04 = lead.signals.find(s => s.type === 'S04');
      if (s04) {
        const details = s04.details || '';
        if (details.startsWith('Commented:')) {
          updates.engagementType = 'comment';
          updates.engagementContext = details;
        } else if (details.includes('Reacted') || details.includes('reaction')) {
          updates.engagementType = 'reaction';
          updates.engagementContext = details;
        } else if (details.includes('content_creator') || details.includes('Content creator')) {
          updates.engagementType = 'content_creator';
          updates.engagementContext = details;
        } else {
          updates.engagementType = 'engagement';
          updates.engagementContext = details;
        }
      }
    }

    if (Object.keys(updates).length > 0) {
      await Pipeline.findByIdAndUpdate(lead._id, updates);
      console.log(`  ${lead.fullName}: type=${updates.engagementType || lead.engagementType}, seed=${updates.seedSourceName || lead.seedSourceName}`);
      updated++;
    }
  }

  console.log(`\nUpdated ${updated} leads`);

  // Re-sync to Google Sheets
  console.log('\nSyncing to Google Sheets...');
  const inited = await gsheets.init();
  if (inited) {
    const allSeeds = await Seed.find().sort({ createdAt: -1 });
    const allLeads = await Pipeline.find().sort({ createdAt: -1 });
    await gsheets.bulkSync(allSeeds, allLeads);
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
