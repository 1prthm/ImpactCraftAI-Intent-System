require('dotenv').config();
const Pipeline = require('../models/Pipeline');
const Seed = require('../models/Seed');
const { pipelineDb, seedDb } = require('../models/db');

function w(c) { return c.readyState === 1 ? Promise.resolve() : new Promise(r => c.once('connected', r)); }

Promise.all([w(seedDb), w(pipelineDb)]).then(async () => {

  // 1. Remove pipeline duplicates (keep the one with highest score)
  console.log('=== REMOVING PIPELINE DUPLICATES ===');
  const allLeads = await Pipeline.find({}).sort({ compositeScore: -1 });
  const seen = new Map();
  let dupsRemoved = 0;
  for (const lead of allLeads) {
    const url = (lead.linkedinUrl || '').toLowerCase().replace(/\/+$/, '');
    if (seen.has(url)) {
      console.log('  REMOVED:', lead.fullName, '|', url);
      await Pipeline.findByIdAndDelete(lead._id);
      dupsRemoved++;
    } else {
      seen.set(url, true);
    }
  }
  console.log('Duplicates removed:', dupsRemoved);

  // 2. Remove non-high-tier seeds
  console.log('\n=== REMOVING NON-HIGH SEEDS ===');
  const nonHigh = await Seed.find({ relevanceTier: { $ne: 'high' } });
  for (const s of nonHigh) {
    console.log('  REMOVED:', s.fullName, '| tier:', s.relevanceTier, '| score:', s.relevanceScore);
    await Seed.findByIdAndDelete(s._id);
  }
  console.log('Non-high seeds removed:', nonHigh.length);

  // 3. Ensure unique index on pipeline.linkedinUrl
  console.log('\n=== ENSURING UNIQUE INDEX ===');
  try { await Pipeline.collection.dropIndex('linkedinUrl_1'); } catch (_) {}
  await Pipeline.collection.createIndex({ linkedinUrl: 1 }, { unique: true });
  console.log('Unique index created on pipeline.linkedinUrl');

  // Summary
  const pCount = await Pipeline.countDocuments();
  const sCount = await Seed.countDocuments();
  console.log('\nFinal counts — Pipeline:', pCount, '| Seeds:', sCount);

  process.exit(0);
});
