require('dotenv').config();
const Seed = require('../models/Seed');
const { seedDb } = require('../models/db');
function w(c) { return c.readyState === 1 ? Promise.resolve() : new Promise(r => c.once('connected', r)); }
w(seedDb).then(async () => {
  const seeds = await Seed.find({});
  let fixed = 0;
  for (const s of seeds) {
    const followers = s.rawData?.data?.followers || 0;
    if (followers) {
      await Seed.findByIdAndUpdate(s._id, { followerCount: followers });
      console.log(s.fullName, '->', followers);
      fixed++;
    }
  }
  console.log('Fixed:', fixed);
  process.exit(0);
});
