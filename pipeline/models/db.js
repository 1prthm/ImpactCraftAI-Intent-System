const mongoose = require('mongoose');

// Base URI without database name
const baseUri = process.env.MONGODB_URI.replace(/\/[^/?]+(\?|$)/, '/$1');

// Connection options for TLS compatibility
const opts = {
  tls: true,
  tlsAllowInvalidCertificates: false,
  serverSelectionTimeoutMS: 15000
};

// Two separate database connections
const seedDb = mongoose.createConnection(baseUri + 'seed', opts);
const pipelineDb = mongoose.createConnection(baseUri + 'pipeline', opts);

seedDb.on('connected', () => console.log('Connected to MongoDB: seed'));
pipelineDb.on('connected', () => console.log('Connected to MongoDB: pipeline'));
seedDb.on('error', err => console.error('seed DB error:', err.message));
pipelineDb.on('error', err => console.error('pipeline DB error:', err.message));

module.exports = { seedDb, pipelineDb };
