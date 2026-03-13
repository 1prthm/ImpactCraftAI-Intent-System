const mongoose = require('mongoose');
require('dotenv').config();
const Pipeline = require('../models/Pipeline');

// Hospitality/STR keywords to identify TG companies
const HOSPITALITY_KEYWORDS = [
  'rental', 'rentals', 'holiday', 'vacation', 'villa', 'villas', 'chalet', 'chalets',
  'cottage', 'cottages', 'property', 'properties', 'host', 'hosting', 'hospitality',
  'airbnb', 'str', 'short term', 'short-term', 'accommodation', 'lodging', 'lodge',
  'stay', 'stays', 'apartments', 'aparthotel', 'retreat', 'retreats', 'resort',
  'camping', 'campsite', 'letting', 'lettings', 'bnb', 'travel', 'tourism',
  'guest', 'booking', 'occupancy', 'revenue management', 'hotel', 'inn',
  'co-host', 'cohost', 'superhost'
];

// Suffixes to strip from company names
const COMPANY_SUFFIXES = [
  /\s*\bPTY\s*LTD\b\.?/gi,
  /\s*\bPvt\.?\s*Ltd\.?\b/gi,
  /\s*\bPrivate\s*Limited\b/gi,
  /\s*\bLimited\b\.?/gi,
  /\s*\bLtd\b\.?/gi,
  /\s*\bLLC\b\.?/gi,
  /\s*\bL\.L\.C\.?\b/gi,
  /\s*\bInc\b\.?/gi,
  /\s*\bIncorporated\b/gi,
  /\s*\bCorp\b\.?/gi,
  /\s*\bCorporation\b/gi,
  /\s*\bGmbH\b/gi,
  /\s*\bS\.?A\.?\s*de\s*C\.?V\.?\b/gi,
  /\s*\bS\.?A\.?\b/gi,
  /\s*\bS\.?L\.?\b/gi,
  /\s*\bS\.?R\.?L\.?\b/gi,
  /\s*\bAG\b/gi,
  /\s*\bB\.?V\.?\b/gi,
  /\s*\bN\.?V\.?\b/gi,
  /\s*\bPLC\b\.?/gi,
  /\s*·\s*Permanent\b/gi,
  /\s*·\s*Full-time\b/gi,
];

function cleanCompanyName(name) {
  if (!name) return null;
  let cleaned = name.trim();
  for (const suffix of COMPANY_SUFFIXES) {
    cleaned = cleaned.replace(suffix, '');
  }
  cleaned = cleaned.replace(/[,\s]+$/, '').trim();
  return cleaned || null;
}

function isHospitalityCompany(companyName, title) {
  if (!companyName) return false;
  const text = (companyName + ' ' + (title || '')).toLowerCase();
  return HOSPITALITY_KEYWORDS.some(kw => text.includes(kw));
}

function findHospitalityCompanyFromRawData(rawData) {
  if (!rawData || !rawData.data) return null;
  const data = rawData.data;

  // Check multiple possible fields for experience/positions
  const experiences = data.positions || data.position || data.experience || data.experiences || [];
  const expArray = Array.isArray(experiences) ? experiences : [experiences];

  for (const exp of expArray) {
    const company = exp.companyName || exp.company || exp.companyname || '';
    const title = exp.title || '';
    if (company && isHospitalityCompany(company, title)) {
      return company;
    }
  }
  return null;
}

function getGeoPair(location) {
  if (!location) return 'UK/EU';
  const loc = location.toLowerCase();

  // US
  if (loc.includes('united states') || loc.includes('usa') ||
      loc.includes('california') || loc.includes('florida') || loc.includes('texas') ||
      loc.includes('new york') || loc.includes('colorado') || loc.includes('oregon') ||
      loc.includes('tennessee') || loc.includes('georgia') || loc.includes('ohio') ||
      loc.includes('michigan') || loc.includes('wisconsin') || loc.includes('maine') ||
      loc.includes('indiana') || loc.includes('massachusetts') || loc.includes('virginia') ||
      loc.includes('carolina') || loc.includes('new jersey') || loc.includes('kansas') ||
      loc.includes('alabama') || loc.includes('new mexico') || loc.includes('washington') ||
      loc.includes('new hampshire') || loc.includes('utah') || loc.includes('dallas') ||
      loc.includes('houston') || loc.includes('orlando') || loc.includes('atlanta') ||
      loc.includes('portland') || loc.includes('denver') || loc.includes('missouri') ||
      loc.includes('san diego') || loc.includes('los angeles') || loc.includes('miami') ||
      loc.includes('brooklyn') || loc.includes('cincinnati') || loc.includes('park city') ||
      loc.includes('fort lauderdale') || loc.includes('steamboat') || loc.includes('austin')) {
    return 'US/UK';
  }

  // UK
  if (loc.includes('united kingdom') || loc.includes('england') || loc.includes('scotland') ||
      loc.includes('wales') || loc.includes('london') || loc.includes('birmingham') ||
      loc.includes('manchester') || loc.includes('oxford') || loc.includes('tunbridge') ||
      loc.includes('ryde') || loc.includes('truro') || loc.includes('minster') ||
      loc.includes('ingleton') || loc.includes('st andrews')) {
    return 'UK/EU';
  }

  // Europe (not UK)
  if (loc.includes('france') || loc.includes('paris') || loc.includes('chamonix') || loc.includes('annecy') ||
      loc.includes('spain') || loc.includes('madrid') || loc.includes('marbella') || loc.includes('barcelona') ||
      loc.includes('portugal') || loc.includes('lisbon') || loc.includes('lisboa') || loc.includes('funchal') || loc.includes('madeira') || loc.includes('braga') ||
      loc.includes('italy') || loc.includes('florence') || loc.includes('tuscany') ||
      loc.includes('greece') || loc.includes('athens') ||
      loc.includes('croatia') || loc.includes('pula') || loc.includes('istria') ||
      loc.includes('switzerland') || loc.includes('saanen') || loc.includes('berne') ||
      loc.includes('netherlands') || loc.includes('germany') || loc.includes('austria') ||
      loc.includes('helsinki') || loc.includes('île-de-france')) {
    return 'EU/UK';
  }

  // Canada
  if (loc.includes('canada') || loc.includes('ontario') || loc.includes('toronto') || loc.includes('british columbia')) {
    return 'US/Canada';
  }

  // Australia
  if (loc.includes('australia') || loc.includes('victoria') || loc.includes('new south wales') ||
      loc.includes('melbourne') || loc.includes('sydney') || loc.includes('byron bay') ||
      loc.includes('queensland')) {
    return 'AU/UK';
  }

  // New Zealand
  if (loc.includes('new zealand') || loc.includes('auckland')) {
    return 'NZ/UK';
  }

  // UAE / Middle East
  if (loc.includes('dubai') || loc.includes('abu dhabi') || loc.includes('united arab emirates') ||
      loc.includes('uae')) {
    return 'UAE/UK';
  }

  // Mexico
  if (loc.includes('mexico') || loc.includes('cancún') || loc.includes('tulum') ||
      loc.includes('cabo') || loc.includes('puerto vallarta') || loc.includes('quintana roo') ||
      loc.includes('huatulco') || loc.includes('mérida') || loc.includes('yucatán') ||
      loc.includes('oaxaca') || loc.includes('jalisco') || loc.includes('tijuana') ||
      loc.includes('baja california')) {
    return 'Mexico/US';
  }

  // Colombia / LATAM
  if (loc.includes('colombia') || loc.includes('medellín')) {
    return 'LATAM/US';
  }

  // India / South Asia
  if (loc.includes('india') || loc.includes('delhi') || loc.includes('pakistan') ||
      loc.includes('bangladesh') || loc.includes('dhaka')) {
    return 'APAC/UK';
  }

  // Singapore / Indonesia / Asia
  if (loc.includes('singapore') || loc.includes('indonesia') || loc.includes('jakarta')) {
    return 'APAC/UK';
  }

  // Africa
  if (loc.includes('nigeria') || loc.includes('lagos') || loc.includes('kenya') ||
      loc.includes('nairobi') || loc.includes('kaduna')) {
    return 'UK/Africa';
  }

  // Mauritius
  if (loc.includes('mauritius')) {
    return 'APAC/UK';
  }

  return 'UK/EU';
}

function generateMessage(firstName, geoPair, cleanCompany) {
  const companyLine = cleanCompany
    ? `If useful, I can show ${cleanCompany} where these usually hide.`
    : 'If useful, I can show you where these usually hide.';

  return `Hey ${firstName},

Across the ${geoPair} portfolios we support, we keep seeing the same pattern: 30 to 35% revenue gets lost in pricing blind spots operators don't know they have.

${companyLine}

Open to a quick breakdown?`;
}

async function main() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB\n');

  const leads = await Pipeline.find({}).lean();
  console.log(`Total leads: ${leads.length}\n`);

  let updated = 0;
  let noCompany = [];

  for (const lead of leads) {
    let company = lead.currentCompany;
    let title = lead.currentTitle || lead.headline || '';

    // Check if currentCompany is hospitality-related
    if (!isHospitalityCompany(company, title)) {
      // Try to find from rawData
      const altCompany = findHospitalityCompanyFromRawData(lead.rawData);
      if (altCompany) {
        company = altCompany;
      }
    }

    // Clean the company name
    const cleanedCompany = cleanCompanyName(company);

    // Get geography pair
    const geoPair = getGeoPair(lead.location);

    // Generate message
    const message = generateMessage(lead.firstName, geoPair, cleanedCompany);

    // Update in DB
    await Pipeline.updateOne(
      { _id: lead._id },
      {
        $set: {
          personalizationNotes: message,
          currentCompany: cleanedCompany || lead.currentCompany
        }
      }
    );

    if (!cleanedCompany) {
      noCompany.push(`${lead.firstName} ${lead.lastName} | ${lead.currentCompany || 'N/A'} | ${lead.headline || ''}`);
    }

    updated++;
    if (updated % 20 === 0) console.log(`Updated ${updated}/${leads.length}...`);
  }

  console.log(`\nDone! Updated ${updated} leads.`);

  if (noCompany.length > 0) {
    console.log(`\n${noCompany.length} leads with no clear hospitality company:`);
    noCompany.forEach(l => console.log('  - ' + l));
  }

  // Show sample messages
  console.log('\n=== SAMPLE MESSAGES ===\n');
  const samples = await Pipeline.find({}).limit(10).lean();
  samples.forEach((l, i) => {
    console.log(`--- ${i+1}. ${l.firstName} ${l.lastName} (${l.location}) ---`);
    console.log(`Company: ${l.currentCompany}`);
    console.log(`Message:\n${l.personalizationNotes}\n`);
  });

  process.exit();
}

main().catch(e => { console.error(e); process.exit(1); });
