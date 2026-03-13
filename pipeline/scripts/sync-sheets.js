const mongoose = require('mongoose');
require('dotenv').config();
const Pipeline = require('../models/Pipeline');
const Seed = require('../models/Seed');
const sheets = require('../services/googleSheets');

async function main() {
  await mongoose.connect(process.env.MONGODB_URI);

  const ok = await sheets.init();
  if (!ok) {
    console.log('Google Sheets not configured or auth failed.');
    process.exit(1);
  }

  const seeds = await Seed.find({}).sort({ createdAt: 1 }).lean();
  const leads = await Pipeline.find({}).sort({ createdAt: 1 }).lean();

  console.log('Seeds:', seeds.length, '| Pipeline:', leads.length);

  await sheets.bulkSync(seeds, leads);
  console.log('Bulk sync complete!');
  process.exit();
}

main().catch(e => { console.error(e); process.exit(1); });
