require('dotenv').config();
const Seed = require('../models/Seed');
const Pipeline = require('../models/Pipeline');
const { pipelineDb, seedDb } = require('../models/db');
const { normalizeProfile } = require('../services/linkedin');

function w(c) { return c.readyState === 1 ? Promise.resolve() : new Promise(r => c.once('connected', r)); }

Promise.all([w(seedDb), w(pipelineDb)]).then(async () => {
  let fixed = 0;

  console.log('=== FIXING SEEDS ===');
  const seeds = await Seed.find({});
  for (const s of seeds) {
    if (!s.rawData) continue;
    const normalized = normalizeProfile(s.rawData, s.linkedinUrl);
    const oldCo = s.currentCompany || '';
    const newCo = normalized.currentCompany || '';
    const oldTitle = s.currentTitle || '';
    const newTitle = normalized.currentTitle || '';

    if (oldCo !== newCo || oldTitle !== newTitle) {
      await Seed.findByIdAndUpdate(s._id, {
        currentCompany: newCo,
        currentTitle: newTitle
      });
      console.log(`FIXED: ${s.fullName}`);
      if (oldCo !== newCo) console.log(`  Company: "${oldCo}" -> "${newCo}"`);
      if (oldTitle !== newTitle) console.log(`  Title: "${oldTitle}" -> "${newTitle}"`);
      fixed++;
    }
  }

  console.log('\n=== FIXING PIPELINE ===');
  const leads = await Pipeline.find({});
  for (const l of leads) {
    if (!l.rawData) continue;
    const normalized = normalizeProfile(l.rawData, l.linkedinUrl);
    const oldCo = l.currentCompany || '';
    const newCo = normalized.currentCompany || '';
    const oldTitle = l.currentTitle || '';
    const newTitle = normalized.currentTitle || '';

    if (oldCo !== newCo || oldTitle !== newTitle) {
      await Pipeline.findByIdAndUpdate(l._id, {
        currentCompany: newCo,
        currentTitle: newTitle
      });
      console.log(`FIXED: ${l.fullName}`);
      if (oldCo !== newCo) console.log(`  Company: "${oldCo}" -> "${newCo}"`);
      if (oldTitle !== newTitle) console.log(`  Title: "${oldTitle}" -> "${newTitle}"`);
      fixed++;
    }
  }

  console.log(`\nTotal fixed: ${fixed}`);
  process.exit(0);
});
