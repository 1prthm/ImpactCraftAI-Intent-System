const mongoose = require('mongoose');
const { seedDb } = require('./db');

const seedSchema = new mongoose.Schema({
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
  followerCount: { type: Number },

  // Current position
  currentCompany: { type: String },
  currentTitle: { type: String },

  // Campaign link
  campaignId: { type: String, default: null },

  // If added via similar profiles, which seed it came from
  addedFrom: { type: String, default: null },

  // Seed relevance scoring (industry relevance, not ICP)
  relevanceScore: { type: Number, default: 0 },
  relevanceTier: { type: String, default: 'unscored' },
  relevanceDetails: { type: String, default: null },

  // Enrichment state
  enriched: { type: Boolean, default: false },
  enrichedAt: { type: Date },
  pipelineCount: { type: Number, default: 0 },
  similarPage: { type: Number, default: 0 },
  activityScraped: { type: Boolean, default: false },

  // Scrape tracking
  lastScrapedAt: { type: Date, default: Date.now },

  // Raw scraped data
  rawData: { type: mongoose.Schema.Types.Mixed },

  createdAt: { type: Date, default: Date.now }
}, {
  collection: 'profiles'
});

module.exports = seedDb.model('Seed', seedSchema);
