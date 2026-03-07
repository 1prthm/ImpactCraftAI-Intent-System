require('dotenv').config();
const Seed = require('../models/Seed');
const Pipeline = require('../models/Pipeline');
const { pipelineDb, seedDb } = require('../models/db');

function w(c) { return c.readyState === 1 ? Promise.resolve() : new Promise(r => c.once('connected', r)); }

Promise.all([w(seedDb), w(pipelineDb)]).then(async () => {
  console.log('=== SEEDS WITH BLANK COMPANY ===');
  const seeds = await Seed.find({}, { fullName: 1, currentCompany: 1, currentTitle: 1, headline: 1, linkedinUrl: 1, rawData: 1 }).lean();
  let blankSeeds = 0;
  seeds.forEach(s => {
    const co = (s.currentCompany || '').trim();
    const isBlank = !co || co === '-' || co === '--';
    if (isBlank) {
      blankSeeds++;
      // Try to find company from raw data
      const exp = s.rawData?.data?.experiences?.[0];
      console.log(s.fullName, '| company:', JSON.stringify(s.currentCompany));
      console.log('  title:', s.currentTitle);
      console.log('  headline:', s.headline);
      console.log('  url:', s.linkedinUrl);
      if (exp) {
        console.log('  raw exp[0].title:', exp.title);
        console.log('  raw exp[0].subtitle:', exp.subtitle);
        console.log('  raw exp[0].company:', JSON.stringify(exp.company));
        console.log('  raw exp[0].companyName:', exp.companyName);
        console.log('  raw exp[0].companyLink1:', exp.companyLink1);
        console.log('  raw exp[0].companyLink2:', exp.companyLink2);
        if (exp.breakdown && exp.subComponents) {
          console.log('  raw exp[0].breakdown: true');
          console.log('  raw exp[0].subComponents[0]:', JSON.stringify(exp.subComponents?.[0])?.substring(0, 300));
        }
      } else {
        console.log('  NO raw experiences data');
      }
      console.log('');
    }
  });
  console.log('Total seeds:', seeds.length, '| Blank company:', blankSeeds);

  console.log('\n=== PIPELINE WITH BLANK COMPANY ===');
  const leads = await Pipeline.find({}, { fullName: 1, currentCompany: 1, currentTitle: 1, headline: 1, linkedinUrl: 1, rawData: 1 }).lean();
  let blankLeads = 0;
  leads.forEach(l => {
    const co = (l.currentCompany || '').trim();
    const isBlank = !co || co === '-' || co === '--';
    if (isBlank) {
      blankLeads++;
      const exp = l.rawData?.data?.experiences?.[0];
      console.log(l.fullName, '| company:', JSON.stringify(l.currentCompany));
      console.log('  title:', l.currentTitle);
      console.log('  headline:', l.headline);
      console.log('  url:', l.linkedinUrl);
      if (exp) {
        console.log('  raw exp[0].title:', exp.title);
        console.log('  raw exp[0].subtitle:', exp.subtitle);
        console.log('  raw exp[0].company:', JSON.stringify(exp.company));
        console.log('  raw exp[0].companyName:', exp.companyName);
        console.log('  raw exp[0].companyLink1:', exp.companyLink1);
        console.log('  raw exp[0].companyLink2:', exp.companyLink2);
      } else {
        console.log('  NO raw experiences data');
      }
      console.log('');
    }
  });
  console.log('Total pipeline:', leads.length, '| Blank company:', blankLeads);

  process.exit(0);
});
