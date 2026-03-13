const mongoose = require('mongoose');
require('dotenv').config();
const { execFile } = require('child_process');
const { promisify } = require('util');
const exec = promisify(execFile);
const Pipeline = require('../models/Pipeline');

const SPREADSHEET_ID = process.env.GOOGLE_SHEET_ID;

async function gws(args) {
  try {
    const { stdout } = await exec('gws', args, { timeout: 30000 });
    return JSON.parse(stdout);
  } catch (err) {
    if (err.stderr) console.error('[GSheets]', err.stderr.slice(0, 300));
    return null;
  }
}

// Seed to topic mapping
const SEED_TOPICS = {
  'kyle driskell': 'short term rental performance',
  'amiad soto': 'vacation rental growth strategies',
  'steve schwab': 'scaling vacation rental portfolios',
  'vered raviv schwarz': 'hospitality technology and operations',
  'mark simpson': 'direct bookings and guest retention',
  'heather bayer': 'vacation rental management and growth',
  's. philip kennard': 'rental operations and guest experience',
  'eric mason': 'short term rental strategy',
  'simon lehmann': 'hospitality industry trends',
  'tyann marcink hammond': 'guest experience in vacation rentals',
  'richard vaughton': 'holiday rental performance',
  'damian sheridan': 'STR market data and trends',
  'manuel lozano': 'vacation rental community and growth',
  'gil chan': 'luxury short term rental operations',
  'boris pavlov': 'vacation rental revenue strategies',
  'oriol plana': 'STR market insights',
  'neely khan': 'short term rental operations',
  'neely  khan': 'short term rental operations',
  'ashkhen gevondyan': 'travel platforms and booking innovation',
};

function getSeedTopic(seedName) {
  if (!seedName) return 'short term rental revenue';
  const key = seedName.toLowerCase().trim();
  return SEED_TOPICS[key] || 'short term rental performance';
}

function getGeoPair(location) {
  if (!location) return 'UK/EU';
  const loc = location.toLowerCase();
  if (loc.includes('united states') || loc.includes('usa') || loc.includes('california') ||
      loc.includes('florida') || loc.includes('texas') || loc.includes('new york') ||
      loc.includes('colorado') || loc.includes('oregon') || loc.includes('tennessee') ||
      loc.includes('georgia') || loc.includes('ohio') || loc.includes('michigan') ||
      loc.includes('wisconsin') || loc.includes('maine') || loc.includes('indiana') ||
      loc.includes('carolina') || loc.includes('new jersey') || loc.includes('kansas') ||
      loc.includes('alabama') || loc.includes('new mexico') || loc.includes('washington') ||
      loc.includes('utah') || loc.includes('dallas') || loc.includes('houston') ||
      loc.includes('orlando') || loc.includes('atlanta') || loc.includes('portland') ||
      loc.includes('denver') || loc.includes('missouri') || loc.includes('san diego') ||
      loc.includes('los angeles') || loc.includes('miami') || loc.includes('brooklyn') ||
      loc.includes('fort lauderdale') || loc.includes('steamboat') || loc.includes('austin') ||
      loc.includes('park city') || loc.includes('metropolitan')) return 'US/UK';
  if (loc.includes('united kingdom') || loc.includes('england') || loc.includes('scotland') ||
      loc.includes('wales') || loc.includes('london') || loc.includes('oxford') ||
      loc.includes('truro') || loc.includes('st andrews')) return 'UK/EU';
  if (loc.includes('france') || loc.includes('paris') || loc.includes('spain') ||
      loc.includes('madrid') || loc.includes('marbella') || loc.includes('barcelona') ||
      loc.includes('portugal') || loc.includes('lisbon') || loc.includes('lisboa') ||
      loc.includes('funchal') || loc.includes('madeira') || loc.includes('italy') ||
      loc.includes('greece') || loc.includes('croatia') || loc.includes('switzerland') ||
      loc.includes('saanen') || loc.includes('berne') || loc.includes('île-de-france')) return 'EU/UK';
  if (loc.includes('australia') || loc.includes('melbourne') || loc.includes('sydney') ||
      loc.includes('byron bay') || loc.includes('new south wales')) return 'AU/UK';
  if (loc.includes('new zealand') || loc.includes('auckland')) return 'NZ/UK';
  if (loc.includes('dubai') || loc.includes('abu dhabi') || loc.includes('united arab emirates') ||
      loc.includes('uae')) return 'UAE/UK';
  if (loc.includes('mexico') || loc.includes('huatulco') || loc.includes('oaxaca')) return 'Mexico/US';
  if (loc.includes('singapore')) return 'APAC/UK';
  if (loc.includes('indonesia') || loc.includes('jakarta')) return 'APAC/UK';
  if (loc.includes('mauritius')) return 'APAC/UK';
  return 'UK/EU';
}

function cleanCompanyForMsg(name) {
  if (!name) return null;
  let c = name.trim();
  // Strip suffixes
  c = c.replace(/\s*(PTY\s*LTD|Pvt\.?\s*Ltd\.?|Private\s*Limited|Limited|Ltd\.?|LLC|Inc\.?|GmbH|S\.?A\.?\s*de\s*C\.?V\.?|S\.?A\.?|PLC)\.?\s*$/gi, '').trim();
  c = c.replace(/[,\s]+$/, '').trim();
  return c || null;
}

function buildMessage(lead) {
  const firstName = (lead.firstName || '').trim();
  const seedName = (lead.seedSourceName || '').trim();
  const topic = getSeedTopic(seedName);
  const geoPair = getGeoPair(lead.location);
  const company = cleanCompanyForMsg(lead.currentCompany);

  // Get seed first name for natural reference
  const seedFirst = seedName.split(' ')[0];

  const companyLine = company
    ? `If useful, I can show ${company} where these usually hide.`
    : 'If useful, I can show you where these usually hide.';

  return `Hey ${firstName},

Saw you engaging with ${seedFirst}'s content around ${topic}. Operators who stay plugged into this kind of thinking are usually the ones already ahead of their pricing curve.

Across the ${geoPair} portfolios we support, we keep seeing the same pattern: 30 to 35% revenue gets lost in blind spots most operators never catch.

${companyLine}

Open to a quick breakdown?`;
}

// The 53 final leads
const FINAL_NAMES = [
  'Tyann Marcink Hammond','Moriya Rockman','Brittany Blackman','Juliet Huang',
  'Tom Goodwin','Chen Hindi','Dunniela Kaufman','Ethan Frazier',
  'Meredith Rumsey Brown','JJ King','Filipa Leitão de Aguiar','Corey Williams',
  'Donna Martinez','Dianne Denton','Sarah Linton','Dannielle Carlin- Ilovar',
  'Heather M Fillmore','MARGARIDA RUELA','Jennifer Mucha','Sharon Michie',
  'Matt Durrette','Jean Ayers','Audrey Leeds Miller','David Chalwell',
  'Alan Hammond','Jennifer Dahn','Bill Ball','stephanie flint',
  'Paul Hardingham','Robin Craigen','Stephanie Chai','Corin Craig Jackson',
  'Krista Goodrich','Leslie Adcock','Amber Beyma','Jordan Mitchell',
  'Daniela Derin','Nadia Macer-Wright','Serge El Dfouni','Ezequiel Vallejo',
  'Brooke Brugnoni','Judy Baker-Campbell','Nico Molino','Madeleine Raiford-Holland',
  'João Abel Lucas','Ahmad Mukhtar','Toivo E Halvorsen','Rohan Rai Vij',
  'Cristian Olteanu','Jacob Croker','Meera Timsena','Dina Harania','Karina Karina',
];

function cleanCompanyForSheet(name) {
  if (!name) return '';
  if (/^(Full-time|Part-time|Self-employed|Freelance|Contract|Internship)/i.test(name.trim())) return '';
  let clean = name.replace(/\s*·\s*(Full-time|Part-time|Self-employed|Freelance|Contract|Internship|Seasonal|Apprenticeship).*$/i, '').trim();
  if (/^\d+\s*(yr|mo)/i.test(clean)) return '';
  return clean;
}

async function main() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB\n');

  const allLeads = await Pipeline.find({}).lean();
  const finalLeads = [];

  for (const name of FINAL_NAMES) {
    const n = name.toLowerCase().replace(/\s+/g, ' ').trim();
    const lead = allLeads.find(l => {
      const fn = ((l.firstName || '') + ' ' + (l.lastName || '')).toLowerCase().replace(/\s+/g, ' ').trim();
      const full = (l.fullName || '').toLowerCase().replace(/\s+/g, ' ').trim();
      return fn === n || full === n;
    });
    if (lead) finalLeads.push(lead);
    else console.log('NOT FOUND:', name);
  }

  console.log(`Matched ${finalLeads.length} / ${FINAL_NAMES.length} leads\n`);

  // Generate new messages and update MongoDB
  for (const lead of finalLeads) {
    const msg = buildMessage(lead);
    await Pipeline.updateOne({ _id: lead._id }, { $set: { personalizationNotes: msg } });
    lead.personalizationNotes = msg; // update local copy for sheet sync
  }
  console.log('Updated all messages in MongoDB\n');

  // Now sync to Final sheet
  const headers = ['Name', 'LinkedIn URL', 'Title', 'Company', 'Location', 'Composite Score', 'Intent Tier', 'Engagement Type', 'Engagement Context', 'Source Link', 'Source Seed', 'Personalized Message'];

  const rows = finalLeads.map(l => [
    l.fullName || ((l.firstName || '') + ' ' + (l.lastName || '')).trim(),
    l.linkedinUrl || '',
    l.currentTitle || l.headline || '',
    cleanCompanyForSheet(l.currentCompany),
    l.location || '',
    l.compositeScore || 0,
    l.intentTier || 'low',
    l.engagementType || '',
    l.engagementContext || '',
    l.intentSource || '',
    l.seedSourceName || '',
    l.personalizationNotes || ''
  ]);

  // Clear Final sheet
  console.log('Clearing Final sheet...');
  await gws([
    'sheets', 'spreadsheets', 'values', 'clear',
    '--params', JSON.stringify({ spreadsheetId: SPREADSHEET_ID, range: "'Final'!A1:Z1000" }),
    '--json', JSON.stringify({})
  ]);

  // Write headers
  await gws([
    'sheets', 'spreadsheets', 'values', 'update',
    '--params', JSON.stringify({ spreadsheetId: SPREADSHEET_ID, range: "'Final'!A1", valueInputOption: 'RAW' }),
    '--json', JSON.stringify({ values: [headers] })
  ]);

  // Write rows
  await gws([
    'sheets', 'spreadsheets', 'values', 'update',
    '--params', JSON.stringify({ spreadsheetId: SPREADSHEET_ID, range: "'Final'!A2", valueInputOption: 'RAW' }),
    '--json', JSON.stringify({ values: rows })
  ]);

  console.log(`Final sheet updated with ${rows.length} leads.\n`);

  // Show samples
  console.log('=== SAMPLE MESSAGES ===\n');
  finalLeads.slice(0, 5).forEach((l, i) => {
    console.log(`--- ${i + 1}. ${l.firstName} ${l.lastName} (${l.currentCompany}) ---`);
    console.log(l.personalizationNotes);
    console.log('');
  });

  process.exit();
}

main().catch(e => { console.error(e); process.exit(1); });
