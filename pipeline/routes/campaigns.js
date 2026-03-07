const express = require('express');
const router = express.Router();
const campaign = require('../services/campaign');

// GET /api/campaigns — list available campaign files
router.get('/', (req, res) => {
  const campaigns = campaign.listCampaigns();
  const activeFile = campaign.getActiveCampaignFile();
  res.json({
    success: true,
    campaigns: campaigns.map(c => ({
      filename: c.filename,
      active: activeFile === c.path
    }))
  });
});

// POST /api/campaigns/activate — set active campaign
router.post('/activate', (req, res) => {
  const { filename } = req.body;
  if (!filename) return res.status(400).json({ success: false, error: 'filename is required' });

  const campaigns = campaign.listCampaigns();
  const match = campaigns.find(c => c.filename === filename);
  if (!match) return res.status(404).json({ success: false, error: 'Campaign file not found' });

  campaign.setActiveCampaign(filename);
  res.json({ success: true, activated: filename });
});

// GET /api/campaigns/active — get parsed active campaign config
router.get('/active', (req, res) => {
  const config = campaign.getActiveCampaign();
  if (!config) return res.json({ success: true, campaign: null });
  // Don't send raw markdown to frontend
  const { raw, ...safe } = config;
  res.json({ success: true, campaign: safe });
});

module.exports = router;
