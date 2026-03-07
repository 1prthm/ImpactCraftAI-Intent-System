const mongoose = require('mongoose');
const { seedDb } = require('./db');

const postScrapedSchema = new mongoose.Schema({
  // Post identifier — URN or link
  postUrn: { type: String, required: true, unique: true },
  postLink: { type: String },
  postText: { type: String },

  // Which seed's post this was
  seedSource: { type: String },

  // Raw post URNs needed for enrichment (reactions/comments scraping)
  reactionsUrn: { type: String },
  commentsUrn: { type: String },

  // Whether engagers have already been scraped from this post
  engagersScraped: { type: Boolean, default: false },

  // Scrape metadata
  scrapedAt: { type: Date, default: Date.now },
  engagerCount: { type: Number, default: 0 },
  reactionCount: { type: Number, default: 0 },
  commentCount: { type: Number, default: 0 }
}, {
  collection: 'post-scraped'
});

module.exports = seedDb.model('PostScraped', postScrapedSchema);
