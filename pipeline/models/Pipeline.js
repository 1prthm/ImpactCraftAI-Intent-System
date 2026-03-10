const mongoose = require('mongoose');
const { pipelineDb } = require('./db');

const signalSchema = new mongoose.Schema({
  type: String,       // S01-S12
  label: String,
  score: Number,
  detectedAt: Date,
  details: String
}, { _id: false });

const pipelineSchema = new mongoose.Schema({
  // Source tracking
  seedSource: { type: String, required: true },

  // Campaign link
  campaignId: { type: String, default: null },

  // How this lead was found
  source: { type: String, enum: ['similar', 'intent'], default: 'similar' },

  // LinkedIn identity
  linkedinUrl: { type: String, required: true, unique: true },
  publicIdentifier: { type: String },

  // Profile data
  firstName: { type: String },
  lastName: { type: String },
  fullName: { type: String },
  headline: { type: String },
  summary: { type: String },
  location: { type: String },
  profilePicture: { type: String },
  connectionCount: { type: Number },

  // Current position
  currentCompany: { type: String },
  currentTitle: { type: String },

  // Signals & scoring
  signals: [signalSchema],
  compositeScore: { type: Number, default: 0 },
  intentTier: { type: String, default: 'low' },

  // ICP matching
  icpMatch: {
    matched: { type: Boolean, default: false },
    score: { type: Number, default: 0 },
    reason: { type: String }
  },

  // Personalization
  personalizationNotes: { type: String, default: null },
  recommendedAngle: { type: String, default: null },

  // Engagement context — how this lead was discovered
  engagementType: { type: String, default: '' },       // 'reaction', 'comment', 'content_creator'
  engagementContext: { type: String, default: '' },     // what they said or reacted to
  intentSource: { type: String, default: '' },          // post URL where engagement happened
  seedSourceName: { type: String, default: '' },        // seed's full name for easy reference

  // Scrape tracking
  lastScrapedAt: { type: Date, default: Date.now },

  // Raw scraped data
  rawData: { type: mongoose.Schema.Types.Mixed },

  createdAt: { type: Date, default: Date.now }
}, {
  collection: 'leads'
});

module.exports = pipelineDb.model('Pipeline', pipelineSchema);
