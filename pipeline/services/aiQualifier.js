const axios = require('axios');
const fs = require('fs');
const path = require('path');

// Load campaign file for TG context
let campaignContext = '';
try {
  campaignContext = fs.readFileSync(
    path.join(__dirname, '../../Campaigns/strategycues_campaign1_client.md'),
    'utf-8'
  );
} catch (_) {
  console.warn('AI Qualifier: Could not load campaign file');
}

const SYSTEM_PROMPT = `You are a lead qualification engine for StrategyCues, a revenue management consulting company for short-term rental (STR) operators.

Your job: determine if a LinkedIn profile belongs to someone in our Target Group (TG).

## WHO IS IN OUR TG (YES):
People who OWN, MANAGE, or OPERATE short-term rental properties, vacation rentals, holiday homes, serviced apartments, Airbnb listings, or similar accommodation businesses. These are people who NEED revenue management help.

Examples of YES profiles:
- Vacation rental property manager managing 20+ listings
- Holiday home owner renting on Airbnb/VRBO
- STR portfolio operator or co-host
- Managing Director of a holiday letting company
- Operations manager at a vacation rental company
- Someone whose company IS a property management / vacation rental business
- Real estate investor with short-term rental portfolio

## WHO IS NOT IN OUR TG (NO):
- Revenue managers, pricing analysts, yield managers (they DO what we sell — they're peers/competitors, not buyers)
- Software/SaaS/Proptech founders and employees (PriceLabs, Guesty, Hostaway, Beyond Pricing, Wheelhouse, etc.)
- Consultants, vendors, agencies who SELL TO property managers (not operators themselves)
- People with zero connection to property/STR/hospitality industry
- Hotel chain employees (Marriott, Hilton, IHG, etc.)
- Real estate brokers/agents (unless they also manage STR properties)
- Marketing professionals, investment bankers, teachers, engineers with no STR connection
- Travel bloggers, journalists, podcast hosts covering the industry (they talk about it but don't operate properties)

## WHO IS A HIGH-VALUE SEED (SEED):
- Competitors or industry influencers whose AUDIENCE contains our TG
- PriceLabs, Beyond Pricing, Wheelhouse, Guesty employees
- STR industry thought leaders, consultants, conference speakers
- Revenue management professionals in the STR space
- People who create content about vacation rental operations/pricing

## RESPONSE FORMAT:
Respond with EXACTLY one word:
- YES — person is in our TG, add to pipeline
- NO — person is not in our TG, reject
- SEED — person is not a buyer but is a high-value industry figure whose audience contains our TG`;

async function qualifyLead(profileData) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return { decision: 'SKIP', reason: 'No OpenAI API key configured' };
  }

  // Build profile summary for the AI
  const profileSummary = [
    `Name: ${profileData.fullName || 'Unknown'}`,
    `Title: ${profileData.currentTitle || 'N/A'}`,
    `Company: ${profileData.currentCompany || 'N/A'}`,
    `Headline: ${profileData.headline || 'N/A'}`,
    `Location: ${profileData.location || 'N/A'}`,
    `Summary/About: ${(profileData.summary || 'N/A').substring(0, 500)}`,
    `Company Description: ${(profileData.companyDescription || 'N/A').substring(0, 300)}`
  ].join('\n');

  // Add experiences if available from rawData
  let experiencesText = '';
  const experiences = profileData.rawData?.data?.experiences;
  if (Array.isArray(experiences) && experiences.length > 0) {
    experiencesText = '\n\nExperiences:\n' + experiences.slice(0, 5).map((exp, i) => {
      const title = exp.title || '';
      const subtitle = exp.subtitle || '';
      const caption = exp.caption || '';
      let subTitle = '';
      if (exp.subComponents && exp.subComponents[0]) {
        subTitle = exp.subComponents[0].title || '';
      }
      let desc = '';
      if (exp.subComponents?.[0]?.description?.[0]?.text) {
        desc = exp.subComponents[0].description[0].text.substring(0, 200);
      }
      return `  ${i + 1}. ${subTitle || title} at ${exp.breakdown ? title : subtitle} (${caption})${desc ? '\n     ' + desc : ''}`;
    }).join('\n');
  }

  const userMessage = `Qualify this LinkedIn profile:\n\n${profileSummary}${experiencesText}`;

  try {
    const { data } = await axios.post('https://api.openai.com/v1/chat/completions', {
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: userMessage }
      ],
      max_tokens: 5,
      temperature: 0
    }, {
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      timeout: 15000
    });

    const answer = (data.choices?.[0]?.message?.content || '').trim().toUpperCase();

    if (answer === 'YES') return { decision: 'YES', reason: 'AI qualified as TG' };
    if (answer === 'SEED') return { decision: 'SEED', reason: 'AI identified as high-value seed' };
    return { decision: 'NO', reason: 'AI rejected — not in TG' };
  } catch (err) {
    return { decision: 'SKIP', reason: `AI error: ${err.message}` };
  }
}

module.exports = { qualifyLead };
