require('dotenv').config();
const { seedDb, pipelineDb } = require('./models/db');
const Seed = require('./models/Seed');
const Pipeline = require('./models/Pipeline');
const gsheets = require('./services/googleSheets');

function waitForDb(conn) {
  if (conn.readyState === 1) return Promise.resolve();
  return new Promise(resolve => conn.once('connected', resolve));
}

(async () => {
  await Promise.all([waitForDb(seedDb), waitForDb(pipelineDb)]);
  console.log('Connected to MongoDB.');

  const ok = await gsheets.init();
  if (!ok) { process.exit(1); }

  const seeds = await Seed.find({}).sort({ createdAt: 1 }).lean();
  const leads = await Pipeline.find({}).sort({ createdAt: 1 }).lean();

  console.log(`Found ${seeds.length} seeds, ${leads.length} pipeline leads.`);

  await gsheets.bulkSync(seeds, leads);

  console.log('Done. Bulk sync complete.');
  process.exit(0);
})();
