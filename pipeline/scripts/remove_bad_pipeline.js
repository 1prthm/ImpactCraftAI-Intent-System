require('dotenv').config();
const Pipeline = require('../models/Pipeline');
const { pipelineDb } = require('../models/db');

function w(c) { return c.readyState === 1 ? Promise.resolve() : new Promise(r => c.once('connected', r)); }

w(pipelineDb).then(async () => {
  const toRemove = [
    'Jordan Locke',
    'Hailie Maarie',
    'Renato  Chainho',
    'Renato Chainho',
    'Sally Henry',
    'Sarah Stahl',
    'Damian Roller',
    'Valerie Gangas',
    'Mitch Price',
    'Akash Patel',
    'Katherine Claire Hoang',
    'Amar  Manwani',
    'Amar Manwani',
    'Steve Turk',
    'Kfir Karni',
    'Nils Erik Mattisson',
  ];

  let removed = 0;
  for (const name of toRemove) {
    const result = await Pipeline.findOneAndDelete({ fullName: name });
    if (result) {
      console.log('Removed:', result.fullName, '|', result.currentTitle, '@', result.currentCompany);
      removed++;
    }
  }

  const remaining = await Pipeline.find({}, { fullName: 1, currentTitle: 1, currentCompany: 1 }).lean();
  console.log('\nRemoved:', removed);
  console.log('Remaining pipeline:', remaining.length);
  remaining.forEach(l => console.log(' ', l.fullName, '|', l.currentTitle, '@', l.currentCompany));

  process.exit(0);
});
