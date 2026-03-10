/**
 * generate_messages.js — Generate personalized messages for all Final sheet leads
 * Based on the 5-layer personalization framework from the strategy file
 */
require('dotenv').config();
const mongoose = require('mongoose');
const Pipeline = require('../models/Pipeline');
const Seed = require('../models/Seed');
const { execFile } = require('child_process');
const { promisify } = require('util');
const exec = promisify(execFile);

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

// ─── PERSONALIZATION ENGINE ──────────────────────────────────────────────────

function getFirstName(fullName) {
  return (fullName || '').split(' ')[0] || '';
}

// Layer 1: Identity Anchor
function getArchetype(title, headline) {
  const t = ((title || '') + ' ' + (headline || '')).toLowerCase();
  if (/founder|owner|ceo|managing director|co-founder|proprietor|gérant/i.test(t)) return 'portfolio_owner';
  if (/general manager|director of operations|operations|coo|head of/i.test(t)) return 'operations_leader';
  if (/host|property manager|vacation rental manager/i.test(t)) return 'passionate_host';
  if (/chateau|domaine|estate|manor|château/i.test(t)) return 'chateau_owner';
  if (/revenue|yield|pricing|dynamic pricing/i.test(t)) return 'revenue_aware';
  if (/hotel|hospitality|travel|tourism/i.test(t)) return 'hospitality_crossover';
  return 'portfolio_owner'; // default
}

// Layer 2: Property type
function getPropertyType(title, company, headline) {
  const t = ((title || '') + ' ' + (company || '') + ' ' + (headline || '')).toLowerCase();
  if (/villa|luxury|premium|boutique/i.test(t)) return 'luxury';
  if (/cottage|holiday let|holiday home/i.test(t)) return 'cottage';
  if (/chateau|domaine|estate|château|manor/i.test(t)) return 'heritage';
  if (/apartment|serviced|urban/i.test(t)) return 'apartment';
  if (/glamping|eco|unique|treehouse/i.test(t)) return 'unique';
  if (/hotel/i.test(t)) return 'hotel';
  return 'str'; // generic short-term rental
}

// Layer 3: Geography
function getGeoContext(location) {
  const loc = (location || '').toLowerCase();
  if (/uk|united kingdom|england|scotland|wales|london|manchester|cornwall|brighton|birmingham/i.test(loc)) return 'uk';
  if (/france|french|paris|provence|normandy|côte|lyon|bordeaux|toulouse/i.test(loc)) return 'france';
  if (/spain|spanish|barcelona|madrid|costa|malaga|ibiza/i.test(loc)) return 'spain';
  if (/portugal|lisbon|algarve|porto|madeira/i.test(loc)) return 'portugal';
  if (/us|united states|america|florida|texas|california|new york|colorado|oregon|hawaii|carolina/i.test(loc)) return 'us';
  if (/canada|toronto|vancouver|ontario|quebec/i.test(loc)) return 'canada';
  if (/australia|sydney|melbourne|byron|queensland/i.test(loc)) return 'australia';
  if (/dubai|uae|united arab/i.test(loc)) return 'dubai';
  if (/indonesia|bali|jakarta/i.test(loc)) return 'indonesia';
  if (/switzerland|zurich|berne|saanen/i.test(loc)) return 'switzerland';
  if (/italy|rome|milan|florence|sicily/i.test(loc)) return 'italy';
  if (/greece|athens|kefalonia|crete/i.test(loc)) return 'greece';
  if (/netherlands|amsterdam|dutch/i.test(loc)) return 'europe';
  if (/germany|berlin|munich/i.test(loc)) return 'europe';
  if (/ireland|dublin/i.test(loc)) return 'uk'; // similar market language
  if (/nigeria|lagos/i.test(loc)) return 'africa';
  if (/pakistan|india/i.test(loc)) return 'asia';
  return 'generic';
}

// Get the right industry term for the geography
function getIndustryTerm(geo) {
  switch (geo) {
    case 'uk': return 'holiday home';
    case 'france': return 'vacation rental';
    case 'us': return 'vacation rental';
    case 'canada': return 'vacation rental';
    case 'australia': return 'short-term rental';
    case 'dubai': return 'holiday home';
    case 'spain': case 'portugal': return 'holiday rental';
    default: return 'short-term rental';
  }
}

// Layer 5: Case study match
function getCaseStudy(geo, archetype, propertyType) {
  if (geo === 'uk') return { name: 'unlockstays', desc: 'a UK-based portfolio' };
  if (archetype === 'portfolio_owner' || propertyType === 'luxury') return { name: 'stayluxx', desc: 'a premium property portfolio' };
  if (geo === 'france' || geo === 'spain' || geo === 'portugal' || geo === 'europe') return { name: 'European operators', desc: 'operators managing properties across multiple regions' };
  return { name: 'zzzing', desc: 'a growing portfolio' };
}

// ─── MESSAGE GENERATOR ──────────────────────────────────────────────────────

function generateMessage(lead) {
  const firstName = getFirstName(lead.fullName);
  const company = lead.currentCompany || '';
  const title = lead.currentTitle || '';
  const headline = lead.headline || title;
  const location = lead.location || '';
  const engType = lead.engagementType || '';
  const engContext = lead.engagementContext || '';
  const seedName = lead.seedSourceName || '';
  const intentSource = lead.intentSource || '';

  const archetype = getArchetype(title, headline);
  const propertyType = getPropertyType(title, company, headline);
  const geo = getGeoContext(location);
  const industryTerm = getIndustryTerm(geo);
  const caseStudy = getCaseStudy(geo, archetype, propertyType);

  // Extract comment text if commenter
  let commentSnippet = '';
  if (engType === 'comment' && engContext) {
    const match = engContext.match(/Commented:\s*"(.+?)"/s);
    if (match) commentSnippet = match[1].substring(0, 120);
  }

  // Build the message based on engagement type + archetype
  let message = '';

  if (engType === 'comment' && commentSnippet) {
    // COMMENTER — reference their specific comment
    message = buildCommentMessage(firstName, company, title, location, geo, industryTerm, archetype, propertyType, caseStudy, seedName, commentSnippet);
  } else {
    // REACTOR — reference the seed + general engagement
    message = buildReactionMessage(firstName, company, title, location, geo, industryTerm, archetype, propertyType, caseStudy, seedName);
  }

  return message;
}

function buildCommentMessage(firstName, company, title, location, geo, industryTerm, archetype, propertyType, caseStudy, seedName, comment) {
  // Opening: reference their comment
  let opening = `Hi ${firstName} — I noticed your comment on ${seedName}'s post`;

  // Add a comment reference that feels natural
  if (comment.length > 30) {
    const shortComment = comment.length > 80 ? comment.substring(0, 77) + '...' : comment;
    opening += ` ("${shortComment}")`;
  }
  opening += '.';

  // Middle: connect to their world
  let middle = '';
  switch (archetype) {
    case 'portfolio_owner':
      middle = company
        ? ` Running ${company} in the ${industryTerm} space, you probably see firsthand how much revenue hinges on the right pricing strategy across every property.`
        : ` As someone running a ${industryTerm} business, you know how much revenue hinges on getting pricing right across every property.`;
      break;
    case 'operations_leader':
      middle = company
        ? ` Leading operations at ${company}, revenue management is probably one of those things that takes more time than it should.`
        : ` In an operations role, revenue management is one of those things that either runs itself or drains your team's time.`;
      break;
    case 'passionate_host':
      middle = company
        ? ` Properties like yours at ${company} have incredible potential — the challenge is making sure pricing reflects the true value.`
        : ` Properties like yours have real potential — the challenge is making sure pricing captures the full value, especially during peak periods.`;
      break;
    case 'revenue_aware':
      middle = ` As someone already focused on revenue, you know the difference a data-driven strategy makes — we bring an external lens that often catches what's hard to see from inside.`;
      break;
    case 'hospitality_crossover':
      middle = company
        ? ` With your background in hospitality at ${company}, you understand revenue management better than most — the STR side just needs a different approach.`
        : ` With your hospitality background, you understand revenue management — the STR side just needs a slightly different playbook.`;
      break;
    default:
      middle = company
        ? ` At ${company}, getting revenue strategy right in the ${industryTerm} market can be the difference between good and exceptional performance.`
        : ` In the ${industryTerm} space, getting revenue strategy right is often the difference between good and exceptional performance.`;
  }

  // Close: CTA
  let close = '';
  if (geo === 'uk') {
    close = ` We recently helped ${caseStudy.name} — ${caseStudy.desc} — significantly improve their revenue per available night. Would a quick conversation make sense?`;
  } else if (geo === 'france') {
    close = ` We've worked with ${caseStudy.desc} navigating exactly these seasonal dynamics. Would it make sense to explore how this could work for you?`;
  } else {
    close = ` We've helped operators like ${caseStudy.name} unlock 15-30% more revenue with a hands-on strategy approach. Would a brief chat be worth your time?`;
  }

  return opening + middle + close;
}

function buildReactionMessage(firstName, company, title, location, geo, industryTerm, archetype, propertyType, caseStudy, seedName) {
  // Opening: reference the seed connection
  let opening = `Hi ${firstName} — I noticed you've been following ${seedName}'s content on ${industryTerm} strategy.`;

  // Middle: archetype-specific value prop
  let middle = '';
  switch (archetype) {
    case 'portfolio_owner':
      middle = company
        ? ` Building ${company} in this space, you know that scaling a portfolio without scaling your revenue strategy creates a gap that compounds with every new property.`
        : ` Scaling a ${industryTerm} portfolio without a solid revenue strategy creates a gap that compounds with every new property.`;
      break;
    case 'operations_leader':
      middle = company
        ? ` Overseeing operations at ${company}, pricing across OTAs probably shouldn't be one more thing on your plate — we take that off entirely while actually improving results.`
        : ` In operations, pricing across OTAs shouldn't drain your team's time — we take that off the plate entirely while improving results.`;
      break;
    case 'passionate_host':
      if (propertyType === 'luxury') {
        middle = company
          ? ` Properties like ${company} in the luxury segment deserve pricing that reflects their true value — especially when demand patterns shift by season.`
          : ` Luxury properties deserve pricing that reflects their true value — especially when seasonal demand shifts.`;
      } else if (propertyType === 'cottage') {
        middle = company
          ? ` ${industryTerm} demand swings wildly by season — getting pricing right for ${company} in both peak and off-peak is everything.`
          : ` ${industryTerm} demand swings wildly by season — getting pricing right in both peak and off-peak is everything.`;
      } else {
        middle = company
          ? ` Properties like ${company} have real potential — most operators we talk to are surprised at how much a data-driven pricing approach unlocks.`
          : ` Most ${industryTerm} operators we talk to are surprised at how much a data-driven pricing approach unlocks.`;
      }
      break;
    case 'revenue_aware':
      middle = ` You already know the language — even operators using tools like PriceLabs or Beyond find that a hands-on revenue management partner unlocks another level of performance.`;
      break;
    case 'hospitality_crossover':
      middle = company
        ? ` Your hospitality experience at ${company} is a huge advantage in the STR space — the revenue management side just needs a different playbook.`
        : ` Your hospitality background is a huge advantage in the STR space — the revenue management side just needs a tailored approach.`;
      break;
    default:
      middle = ` Most ${industryTerm} operators we work with were leaving 15-30% revenue on the table without realizing it.`;
  }

  // Geography hook
  let geoHook = '';
  if (geo === 'uk') {
    geoHook = ` The UK ${industryTerm} market is more competitive than ever with new regulations and rising guest expectations.`;
  } else if (geo === 'france') {
    geoHook = ` The French market has massive seasonal variance — getting pricing right for haute saison vs basse saison is critical.`;
  } else if (geo === 'dubai') {
    geoHook = ` The Dubai short-term rental market is booming — operators who optimize pricing now are capturing the best returns.`;
  } else if (geo === 'us') {
    geoHook = ` The US vacation rental market is increasingly competitive — smart revenue strategy is what separates top performers.`;
  } else if (geo === 'australia') {
    geoHook = ` The Australian STR market is evolving fast — operators who optimize now will dominate their local markets.`;
  }

  // Close
  let close = ` We helped ${caseStudy.name} tackle exactly this. Would a quick conversation make sense?`;

  return opening + middle + geoHook + close;
}

// ─── MAIN ────────────────────────────────────────────────────────────────────

async function run() {
  await mongoose.connect(process.env.MONGODB_URI);

  // Read current Final sheet to get lead order
  const sheetData = await gws([
    'sheets', 'spreadsheets', 'values', 'get',
    '--params', JSON.stringify({
      spreadsheetId: SPREADSHEET_ID,
      range: "'Final'!A1:Z200"
    })
  ]);

  if (!sheetData || !sheetData.values) {
    console.error('Could not read Final sheet');
    process.exit(1);
  }

  const headers = sheetData.values[0];
  const rows = sheetData.values.slice(1);
  console.log(`Final sheet has ${rows.length} leads`);

  // Get LinkedIn URL column index
  const urlIdx = headers.indexOf('LinkedIn URL');
  const nameIdx = headers.indexOf('Name');

  // Fetch all pipeline leads
  const allLeads = await Pipeline.find({});
  const seedMap = new Map();
  const seeds = await Seed.find({}, { fullName: 1 });
  seeds.forEach(s => seedMap.set(s._id.toString(), s.fullName));

  // Match and generate messages
  const messages = [];
  let matched = 0;

  for (const row of rows) {
    const url = row[urlIdx] || '';
    const name = row[nameIdx] || '';

    // Find lead in DB
    const lead = allLeads.find(l => l.linkedinUrl === url);
    if (!lead) {
      console.log(`  NOT FOUND: ${name} (${url})`);
      messages.push('');
      continue;
    }

    // Ensure seedSourceName
    if (!lead.seedSourceName && lead.seedSource) {
      lead.seedSourceName = seedMap.get(lead.seedSource) || '';
    }

    const msg = generateMessage(lead);
    messages.push(msg);
    matched++;
    console.log(`  ${lead.fullName} → ${msg.substring(0, 80)}...`);
  }

  console.log(`\nGenerated messages for ${matched}/${rows.length} leads`);

  // Add "Personalized Message" header and data to Final sheet
  // Find next empty column
  const nextCol = headers.length; // 0-indexed
  const colLetter = String.fromCharCode(65 + nextCol); // A=0, B=1, etc. For > 26, need AA etc.
  const colLetterStr = nextCol < 26 ? String.fromCharCode(65 + nextCol) : 'A' + String.fromCharCode(65 + nextCol - 26);

  console.log(`Writing to column ${colLetterStr} (index ${nextCol})`);

  // Write header
  await gws([
    'sheets', 'spreadsheets', 'values', 'update',
    '--params', JSON.stringify({
      spreadsheetId: SPREADSHEET_ID,
      range: `'Final'!${colLetterStr}1`,
      valueInputOption: 'RAW'
    }),
    '--json', JSON.stringify({ values: [['Personalized Message']] })
  ]);

  // Write messages
  const msgRows = messages.map(m => [m]);
  await gws([
    'sheets', 'spreadsheets', 'values', 'update',
    '--params', JSON.stringify({
      spreadsheetId: SPREADSHEET_ID,
      range: `'Final'!${colLetterStr}2`,
      valueInputOption: 'RAW'
    }),
    '--json', JSON.stringify({ values: msgRows })
  ]);

  console.log('Done! Personalized messages written to Final sheet.');
  await mongoose.disconnect();
}

run().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
