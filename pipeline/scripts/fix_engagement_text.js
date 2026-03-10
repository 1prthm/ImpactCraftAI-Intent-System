/**
 * fix_engagement_text.js — Sync engagementContext + intentSource and push to sheets
 */
require('dotenv').config();
const mongoose = require('mongoose');
const Pipeline = require('../models/Pipeline');
const Seed = require('../models/Seed');
const gsheets = require('../services/googleSheets');

async function run() {
  await mongoose.connect(process.env.MONGODB_URI);

  const leads = await Pipeline.find({ engagementType: 'comment' });
  let updated = 0;

  for (const lead of leads) {
    const s04 = lead.signals.find(s => s.type === 'S04');
    if (!s04) continue;

    // Signal details has the comment — use it as engagementContext if longer
    const details = s04.details || '';
    if (details.length > (lead.engagementContext || '').length) {
      await Pipeline.findByIdAndUpdate(lead._id, { engagementContext: details });
      updated++;
    }
  }
  console.log(`Updated engagementContext for ${updated} comment leads`);

  // Sync to sheets
  console.log('Syncing to Google Sheets...');
  const inited = await gsheets.init();
  if (inited) {
    const seeds = await Seed.find().sort({ createdAt: -1 });
    const allLeads = await Pipeline.find().sort({ createdAt: -1 });
    await gsheets.bulkSync(seeds, allLeads);
    console.log('Done!');
  }

  await mongoose.disconnect();
}

run().catch(console.error);
