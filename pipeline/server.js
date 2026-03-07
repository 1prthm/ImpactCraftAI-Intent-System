require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

// Import models first to trigger DB connections
require('./models/Seed');
require('./models/Pipeline');
require('./models/PostScraped');

const { seedDb, pipelineDb } = require('./models/db');
const leadsRouter = require('./routes/leads');
const campaignsRouter = require('./routes/campaigns');
const { listCampaigns, setActiveCampaign, getActiveCampaignFile } = require('./services/campaign');
const gsheets = require('./services/googleSheets');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api', leadsRouter);
app.use('/api/campaigns', campaignsRouter);

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Wait for both DB connections then start
function waitForDb(conn) {
  if (conn.readyState === 1) return Promise.resolve();
  return new Promise(resolve => conn.once('connected', resolve));
}

Promise.all([waitForDb(seedDb), waitForDb(pipelineDb)]).then(() => {
  // Auto-activate campaign if none set
  if (!getActiveCampaignFile()) {
    const campaigns = listCampaigns();
    if (campaigns.length > 0) {
      setActiveCampaign(campaigns[0].filename);
      console.log(`Auto-activated campaign: ${campaigns[0].filename}`);
    }
  }

  // Init Google Sheets sync
  gsheets.init();

  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
}).catch(err => {
  console.error('DB connection error:', err.message);
  process.exit(1);
});
