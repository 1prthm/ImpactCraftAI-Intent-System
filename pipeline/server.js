require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

// Trigger DB connection
require('./models/db');

const leadsRouter = require('./routes/leads');
const campaignsRouter = require('./routes/campaigns');
const { listCampaigns, setActiveCampaign, getActiveCampaignFile } = require('./services/campaign');
// Google Sheets sync disabled — using built-in dashboard instead

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api', leadsRouter);
app.use('/api/campaigns', campaignsRouter);

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Auto-activate campaign if none set
const campaigns = listCampaigns();
if (!getActiveCampaignFile() && campaigns.length > 0) {
  setActiveCampaign(campaigns[0].filename);
  console.log(`Auto-activated campaign: ${campaigns[0].filename}`);
}

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
