/**
 * fix_locations.js — Backfill missing/bad locations from rawData stored in MongoDB
 */

require('dotenv').config();
const mongoose = require('mongoose');
const Pipeline = require('../models/Pipeline');
const Seed = require('../models/Seed');
const gsheets = require('../services/googleSheets');

// Same logic as linkedin.js extractLocation
function extractLocation(rawData) {
  if (!rawData) return '';
  const d = rawData.data || rawData;

  if (d.addressWithCountry) return d.addressWithCountry;
  if (d.addressWithoutCountry) return d.addressWithoutCountry;
  if (d.geo?.full) return d.geo.full;
  if (d.geo?.city && d.geo?.country) return `${d.geo.city}, ${d.geo.country}`;
  if (d.geoLocation) return d.geoLocation;
  if (d.locationName) return d.locationName;
  if (d.geoLocationName) return d.geoLocationName;

  // Fallback: experience metadata
  const exp = Array.isArray(d.experiences) ? d.experiences : [];
  for (const e of exp) {
    if (e.metadata) {
      return e.metadata.replace(/\s*·\s*(On-site|Remote|Hybrid|On-Site).*$/i, '').trim();
    }
  }

  return '';
}

// Detect bad location values (durations that were incorrectly stored)
function isBadLocation(loc) {
  if (!loc) return true;
  // Matches patterns like "Jun 2022 - Mar 2023 · 10 mos", "Jan 2025 - Present · 1 yr 3 mos"
  return /^\w{3}\s+\d{4}\s*-/.test(loc.trim());
}

async function run() {
  console.log('Connecting to MongoDB...');
  await mongoose.connect(process.env.MONGODB_URI);

  // --- PIPELINE LEADS ---
  const allLeads = await Pipeline.find({});
  const needsFix = allLeads.filter(l => !l.location || l.location.trim() === '' || isBadLocation(l.location));
  console.log(`\nPipeline: ${allLeads.length} total, ${needsFix.length} need location fix`);

  let fixed = 0, unfixable = 0;
  for (const lead of needsFix) {
    const location = extractLocation(lead.rawData);
    if (location && !isBadLocation(location)) {
      await Pipeline.findByIdAndUpdate(lead._id, { location });
      console.log(`  FIXED: ${lead.fullName} → ${location}`);
      fixed++;
    } else {
      console.log(`  UNFIXABLE: ${lead.fullName} (${lead.linkedinUrl}) — no location in API data`);
      // Clear bad location if it was set
      if (isBadLocation(lead.location)) {
        await Pipeline.findByIdAndUpdate(lead._id, { location: '' });
        console.log(`    Cleared bad location: "${lead.location}"`);
      }
      unfixable++;
    }
  }
  console.log(`\nPipeline: ${fixed} fixed, ${unfixable} unfixable`);

  // --- SEEDS ---
  const allSeeds = await Seed.find({});
  const seedsNeedFix = allSeeds.filter(s => !s.location || s.location.trim() === '' || isBadLocation(s.location));
  console.log(`\nSeeds: ${allSeeds.length} total, ${seedsNeedFix.length} need location fix`);

  let fixedSeeds = 0;
  for (const seed of seedsNeedFix) {
    const location = extractLocation(seed.rawData);
    if (location && !isBadLocation(location)) {
      await Seed.findByIdAndUpdate(seed._id, { location });
      console.log(`  FIXED: ${seed.fullName} → ${location}`);
      fixedSeeds++;
    } else if (isBadLocation(seed.location)) {
      await Seed.findByIdAndUpdate(seed._id, { location: '' });
    }
  }
  console.log(`\nSeeds: ${fixedSeeds} fixed`);

  // --- RE-SYNC TO GOOGLE SHEETS ---
  if (fixed > 0 || fixedSeeds > 0) {
    console.log('\nRe-syncing to Google Sheets...');
    const inited = await gsheets.init();
    if (inited) {
      const updatedSeeds = await Seed.find().sort({ createdAt: -1 });
      const updatedLeads = await Pipeline.find().sort({ createdAt: -1 });
      await gsheets.bulkSync(updatedSeeds, updatedLeads);
      console.log('Google Sheets synced!');
    } else {
      console.log('Google Sheets not connected — run `gws auth login` to enable sync.');
    }
  }

  await mongoose.disconnect();
  console.log('\nDone.');
}

run().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
