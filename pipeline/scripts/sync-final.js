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

// The 53 final leads
const FINAL_NAMES = [
  'Tyann Marcink Hammond',
  'Moriya Rockman',
  'Brittany Blackman',
  'Juliet Huang',
  'Tom Goodwin',
  'Chen Hindi',
  'Dunniela Kaufman',
  'Ethan Frazier',
  'Meredith Rumsey Brown',
  'JJ King',
  'Filipa Leitão de Aguiar',
  'Corey Williams',
  'Donna Martinez',
  'Dianne Denton',
  'Sarah Linton',
  'Dannielle Carlin- Ilovar',
  'Heather M Fillmore',
  'MARGARIDA RUELA',
  'Jennifer Mucha',
  'Sharon Michie',
  'Matt Durrette',
  'Jean Ayers',
  'Audrey Leeds Miller',
  'David Chalwell',
  'Alan Hammond',
  'Jennifer Dahn',
  'Bill Ball',
  'stephanie flint',
  'Paul Hardingham',
  'Robin Craigen',
  'Stephanie Chai',
  'Corin Craig Jackson',
  'Krista Goodrich',
  'Leslie Adcock',
  'Amber Beyma',
  'Jordan Mitchell',
  'Daniela Derin',
  'Nadia Macer-Wright',
  'Serge El Dfouni',
  'Ezequiel Vallejo',
  'Brooke Brugnoni',
  'Judy Baker-Campbell',
  'Nico Molino',
  'Madeleine Raiford-Holland',
  'João Abel Lucas',
  'Ahmad Mukhtar',
  'Toivo E Halvorsen',
  'Rohan Rai Vij',
  'Cristian Olteanu',
  'Jacob Croker',
  'Meera Timsena',
  'Dina Harania',
  'Karina Karina',
];

function cleanCompany(name) {
  if (!name) return '';
  if (/^(Full-time|Part-time|Self-employed|Freelance|Contract|Internship)/i.test(name.trim())) return '';
  let clean = name.replace(/\s*·\s*(Full-time|Part-time|Self-employed|Freelance|Contract|Internship|Seasonal|Apprenticeship).*$/i, '').trim();
  if (/^\d+\s*(yr|mo)/i.test(clean)) return '';
  return clean;
}

async function main() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB');

  // Find matching leads
  const allLeads = await Pipeline.find({}).lean();
  const finalLeads = [];

  for (const name of FINAL_NAMES) {
    const normalizedName = name.toLowerCase().trim();
    const lead = allLeads.find(l => {
      const fullName = ((l.firstName || '') + ' ' + (l.lastName || '')).toLowerCase().replace(/\s+/g, ' ').trim();
      const dbFullName = (l.fullName || '').toLowerCase().replace(/\s+/g, ' ').trim();
      return fullName === normalizedName || dbFullName === normalizedName;
    });

    if (lead) {
      finalLeads.push(lead);
    } else {
      console.log('NOT FOUND:', name);
    }
  }

  console.log(`Matched ${finalLeads.length} / ${FINAL_NAMES.length} leads\n`);

  // Headers for Final sheet
  const headers = ['Name', 'LinkedIn URL', 'Title', 'Company', 'Location', 'Composite Score', 'Intent Tier', 'Engagement Type', 'Engagement Context', 'Source Link', 'Source Seed', 'Personalized Message'];

  // Build rows
  const rows = finalLeads.map(l => [
    l.fullName || ((l.firstName || '') + ' ' + (l.lastName || '')).trim(),
    l.linkedinUrl || '',
    l.currentTitle || l.headline || '',
    cleanCompany(l.currentCompany),
    l.location || '',
    l.compositeScore || 0,
    l.intentTier || 'low',
    l.engagementType || '',
    l.engagementContext || '',
    l.intentSource || '',
    l.seedSourceName || '',
    l.personalizationNotes || ''
  ]);

  // Step 1: Clear the entire Final sheet (data only, keep sheet)
  console.log('Clearing Final sheet...');
  await gws([
    'sheets', 'spreadsheets', 'values', 'clear',
    '--params', JSON.stringify({
      spreadsheetId: SPREADSHEET_ID,
      range: "'Final'!A1:Z1000"
    }),
    '--json', JSON.stringify({})
  ]);

  // Step 2: Write headers
  console.log('Writing headers...');
  await gws([
    'sheets', 'spreadsheets', 'values', 'update',
    '--params', JSON.stringify({
      spreadsheetId: SPREADSHEET_ID,
      range: "'Final'!A1",
      valueInputOption: 'RAW'
    }),
    '--json', JSON.stringify({ values: [headers] })
  ]);

  // Step 3: Write data rows
  console.log(`Writing ${rows.length} rows...`);
  await gws([
    'sheets', 'spreadsheets', 'values', 'update',
    '--params', JSON.stringify({
      spreadsheetId: SPREADSHEET_ID,
      range: "'Final'!A2",
      valueInputOption: 'RAW'
    }),
    '--json', JSON.stringify({ values: rows })
  ]);

  console.log(`\nDone! Final sheet updated with ${rows.length} leads.`);

  // Show a few samples
  rows.slice(0, 3).forEach((r, i) => {
    console.log(`\n--- ${i + 1}. ${r[0]} ---`);
    console.log(`Company: ${r[3]}`);
    console.log(`Source Seed: ${r[7]}`);
    console.log(`Message: ${r[8].slice(0, 100)}...`);
  });

  process.exit();
}

main().catch(e => { console.error(e); process.exit(1); });
