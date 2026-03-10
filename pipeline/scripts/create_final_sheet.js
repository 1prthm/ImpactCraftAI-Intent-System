/**
 * create_final_sheet.js — Create "Final" sheet with selected leads' engagement data
 */
require('dotenv').config();
const mongoose = require('mongoose');
const Pipeline = require('../models/Pipeline');
const Seed = require('../models/Seed');
const gsheets = require('../services/googleSheets');
const { execFile } = require('child_process');
const { promisify } = require('util');
const exec = promisify(execFile);

const SPREADSHEET_ID = process.env.GOOGLE_SHEET_ID;

async function gws(args) {
  try {
    const { stdout } = await exec('gws', args, { timeout: 15000 });
    return JSON.parse(stdout);
  } catch (err) {
    if (err.stderr) console.error('[GSheets]', err.stderr.slice(0, 200));
    return null;
  }
}

// URLs provided by user
const targetUrls = [
  'https://www.linkedin.com/in/ACoAAACIVr4BQMzipVb8BeEX649IwzJSmLW-Zkc',
  'https://www.linkedin.com/in/tyannmarcink',
  'https://www.linkedin.com/in/moriya-rockman-a3467a13a',
  'https://www.linkedin.com/in/ACoAADZ7ONQB3JcwG7sUqFHLFvfkT47haFz5QKM',
  'https://www.linkedin.com/in/ACoAABI6FWYBjXQSFTGUjDPWgZnpD8MBPgiy90M',
  'https://www.linkedin.com/in/ACoAAAJR4zoBHJEkP85VX_UCprI0E0Ccaqbe3b4',
  'https://www.linkedin.com/in/chenhindi',
  'https://www.linkedin.com/in/dunniela',
  'https://www.linkedin.com/in/ethan-frazier-96b8827b',
  'https://www.linkedin.com/in/meredith-rumsey-brown-14603472',
  'https://www.linkedin.com/in/ACoAAAR6u68B24_O71OePQ6fTvrTERRO0F5K2H0',
  'https://www.linkedin.com/in/ACoAAAHclyQBqpzUHNUkRSRZC6vJGNE_ZHM-E-4',
  'https://www.linkedin.com/in/cdwilliams',
  'https://www.linkedin.com/in/ACoAAAGVjScBXjDiwEZyv67neAAPJrN2f8baiYU',
  'https://www.linkedin.com/in/ACoAAAfG8XgB-5_Fzucmx1TtdRioM_PQjszBoK8',
  'https://www.linkedin.com/in/ACoAAATA3t8BoSrrUiWjZlxnpk4uontUv92euUM',
  'https://www.linkedin.com/in/ACoAAAb-fT4BhUEef3KCzpZjwXCjMCJa4WSM_Bw',
  'https://www.linkedin.com/in/ACoAAAwa67ABdLWsTPY-UA2m55Ue8_zsgj41S5c',
  'https://www.linkedin.com/in/ACoAACtBNMUB5LpV-jZUqp7rmY4kD4fjP2xZ6UA',
  'https://www.linkedin.com/in/ACoAABKB97sB4b3c-jlrefWdOapKS6moSnqL3L0',
  'https://www.linkedin.com/in/sharon-michie-14897424',
  'https://www.linkedin.com/in/ACoAAAfIxY0BkZFt_dsUyMPOUeIDi3dKG8n_lWo',
  'https://www.linkedin.com/in/ACoAABALecoBns0OUH-GAG0Gt2xIlsRhz3FkVFQ',
  'https://www.linkedin.com/in/ACoAAADIQ4sBV0I98xlpLcYlGo4S7XWMNnBrQh4',
  'https://www.linkedin.com/in/ACoAAAP9e6IBvwpoL7x27qtB4mwfDu7HFTXzOxI',
  'https://www.linkedin.com/in/ACoAAAEuIkEBcK7qriWI2UoGFX5RGYNe29jgYnY',
  'https://www.linkedin.com/in/ACoAABArkCABXWcUpwaLxg4_bDu_YHK82Xrpkes',
  'https://www.linkedin.com/in/ACoAAAARmjgBC_B24HK1_wi9GT5G3CWoAeh9WQQ',
  'https://www.linkedin.com/in/ACoAAAr1-YUBMXGQTrcqKeN97tOWCr35epqdIFo',
  'https://www.linkedin.com/in/ACoAAASyXYoBtoOk0m4s5Fd8YnJPyy2un-49P8I',
  'https://www.linkedin.com/in/ACoAAAGS1OoBVjctTIMijYyoDqbrP2LIi8IkPA0',
  'https://www.linkedin.com/in/ACoAABAe62sB8ewL2WEAbNh8ffTwfAjSOhk0fA8',
  'https://www.linkedin.com/in/ACoAAAp4oIQBXBDxj5Wu-W5Z3uKq5hSBz7BkG-Q',
  'https://www.linkedin.com/in/ACoAAAF4c0IBdVoA4ESjHqnxsbuN4B10u9MWOJQ',
  'https://www.linkedin.com/in/leslie-adcock',
  'https://www.linkedin.com/in/ACoAADUkrXkBr2Dyob3a4PYVQIdbzTZCBML7YiM',
  'https://www.linkedin.com/in/ACoAAAQT6yIB6vJ0aYpDydxUjnPJYFilXhzE_3U',
  'https://www.linkedin.com/in/ACoAAAQtFpsB-tHwvWwj4kAfCTTDhj7aphVyTEQ',
  'https://www.linkedin.com/in/ACoAAARtuCcBpD15bZfbJ8A3pOJH7EkUgjTGW3k',
  'https://www.linkedin.com/in/ACoAAAdn8rsBqqrOu6v3YBnm-i6FyP-yBeSeP58',
  'https://www.linkedin.com/in/ACoAAAOZlmAB00OPDePWtlEx9CblTSZmWFvxXfE',
  'https://www.linkedin.com/in/brooke-brugnoni-88a376148',
  'https://www.linkedin.com/in/jbakercampbell',
  'https://www.linkedin.com/in/ACoAAAzrqC4Bh0xCCm-JVL5o9qoZs5fLqD4wNqE',
  'https://www.linkedin.com/in/ACoAAEktVsUBdyOkcstplu-puoUGlYwIkr0JSrQ',
  'https://www.linkedin.com/in/ACoAAAYdYI4BVf3D0AtKIiHot5uRVXh501hm0Ic',
  'https://www.linkedin.com/in/ACoAACKvSpsBa5z7gAIAsHz-DeR-F-RkBA0eWPg',
  'https://www.linkedin.com/in/ACoAAAidTt8BO2NVWk4mYjVSJOIzatUwbXYasOg',
  'https://www.linkedin.com/in/ACoAACiGNu8BwqaM9oxxnmiD3IPnD7tfjUofLcI',
  'https://www.linkedin.com/in/ACoAAAt6YHABxNWGbUYyiUEXVllHuhq_GdQSXy4',
  'https://www.linkedin.com/in/jacob-croker-5b688040',
  'https://www.linkedin.com/in/meera-timsena',
  'https://www.linkedin.com/in/ACoAAADLtjUBzyMh1WPpciI08wvoQ3lThpFYw_8',
  'https://www.linkedin.com/in/karinakarina',
];

// Extract publicIdentifier from URL for matching
function extractId(url) {
  const match = url.match(/\/in\/([^/?]+)/);
  return match ? match[1] : null;
}

async function run() {
  await mongoose.connect(process.env.MONGODB_URI);

  // Build seed name lookup
  const seeds = await Seed.find({}, { fullName: 1 });
  const seedMap = new Map(seeds.map(s => [s._id.toString(), s.fullName]));

  // Get all pipeline leads
  const allLeads = await Pipeline.find({});
  console.log(`Total pipeline leads: ${allLeads.length}`);

  // Extract identifiers from target URLs
  const targetIds = targetUrls.map(u => extractId(u)).filter(Boolean);
  console.log(`Target identifiers: ${targetIds.length}`);

  // Match leads by linkedinUrl OR publicIdentifier
  const matched = [];
  const notFound = [];

  for (const url of targetUrls) {
    const id = extractId(url);
    if (!id) { notFound.push(url); continue; }

    const lead = allLeads.find(l => {
      // Match by publicIdentifier
      if (l.publicIdentifier && l.publicIdentifier === id) return true;
      // Match by URL containing the id
      if (l.linkedinUrl && l.linkedinUrl.includes(id)) return true;
      // Match ACo URLs: check if lead's URL contains the ACo identifier
      if (url.includes('ACo') && l.linkedinUrl && l.linkedinUrl.includes(id)) return true;
      return false;
    });

    if (lead) {
      matched.push(lead);
    } else {
      notFound.push(url + ' (id: ' + id + ')');
    }
  }

  console.log(`Matched: ${matched.length}, Not found: ${notFound.length}`);
  if (notFound.length > 0) {
    console.log('\nNot found:');
    notFound.forEach(u => console.log('  ' + u));
  }

  // Build rows for Final sheet
  const headers = ['Name', 'LinkedIn URL', 'Title', 'Company', 'Location', 'Engagement Type', 'Engagement Context', 'Intent Source', 'Source Seed', 'Composite Score', 'Intent Tier'];

  const rows = matched.map(l => [
    l.fullName || '',
    l.linkedinUrl || '',
    l.currentTitle || l.headline || '',
    l.currentCompany || '',
    l.location || '',
    l.engagementType || '',
    l.engagementContext || '',
    l.intentSource || '',
    l.seedSourceName || seedMap.get(l.seedSource) || '',
    l.compositeScore || 0,
    l.intentTier || 'low'
  ]);

  console.log(`\nBuilt ${rows.length} rows for Final sheet`);

  // Create/ensure "Final" sheet
  // First check if it exists
  const data = await gws([
    'sheets', 'spreadsheets', 'values', 'get',
    '--params', JSON.stringify({
      spreadsheetId: SPREADSHEET_ID,
      range: "'Final'!A1:Z1"
    })
  ]);

  if (!data || data?.error) {
    console.log('Creating "Final" sheet...');
    await gws([
      'sheets', 'spreadsheets', 'batchUpdate',
      '--params', JSON.stringify({ spreadsheetId: SPREADSHEET_ID }),
      '--json', JSON.stringify({
        requests: [{ addSheet: { properties: { title: 'Final' } } }]
      })
    ]);
  }

  // Write headers
  await gws([
    'sheets', 'spreadsheets', 'values', 'update',
    '--params', JSON.stringify({
      spreadsheetId: SPREADSHEET_ID,
      range: "'Final'!A1",
      valueInputOption: 'RAW'
    }),
    '--json', JSON.stringify({ values: [headers] })
  ]);

  // Write data rows
  if (rows.length > 0) {
    await gws([
      'sheets', 'spreadsheets', 'values', 'update',
      '--params', JSON.stringify({
        spreadsheetId: SPREADSHEET_ID,
        range: "'Final'!A2",
        valueInputOption: 'RAW'
      }),
      '--json', JSON.stringify({ values: rows })
    ]);
  }

  console.log(`\nFinal sheet created with ${rows.length} leads!`);

  await mongoose.disconnect();
}

run().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
