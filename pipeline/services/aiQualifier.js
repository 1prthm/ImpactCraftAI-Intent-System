const axios = require('axios');
const { getActiveCampaign } = require('./campaign');

const SYSTEM_PROMPT = `You are a lead qualification engine for ImpactCraft, an AI platform that helps B2B SaaS companies detect churn risk and expansion signals across their full customer portfolio.

Your job: classify a LinkedIn profile into YES, NO, or SEED.

## YES — Our exact target group (pipeline):
Three buckets. Person must be at a B2B SaaS company AND fall into one of these:

1. Customer Success leadership:
   - VP of Customer Success, Director of Customer Success, Head of CS
   - Chief Customer Officer (CCO)

2. Revenue leadership:
   - Chief Revenue Officer (CRO), VP of Revenue, Director of Revenue

3. Company executive at a B2B SaaS company:
   - CEO, Founder, Co-Founder (at any size B2B SaaS company)

The company MUST be B2B SaaS (subscription software sold to businesses). If the company is a consultancy, agency, non-software business, B2C app, or physical/offline business — answer NO even if the title matches.

## NO — Not our target:
- Anyone at a non-SaaS company (logistics, manufacturing, retail, hospitality, consulting, agency)
- B2C consumer apps (gaming, social, media, consumer fintech)
- Anyone below Director/VP level (CSMs, Account Managers, CS Managers, Team Leads — not decision makers)
- Sales roles: AE, SDR, BDR, Sales Manager
- Marketing, HR, Legal, Finance professionals
- RevOps/Operations unless VP or Director level at a clear B2B SaaS company
- Government, non-profit, NGO

## SEED — Not a buyer, but their audience is our TG:
- Anyone who posts content about customer success, churn, NRR, revenue retention, expansion revenue
- Employees at CS platforms: Gainsight, ChurnZero, Totango, Planhat, Vitally, Catalyst, Churn360
- CS consultants, advisors, coaches, community builders
- LinkedIn creators/influencers covering CS, RevOps, or B2B SaaS growth topics
- Podcasters or newsletter writers on customer success or SaaS revenue topics

## RESPONSE FORMAT:
Respond with EXACTLY one word: YES, NO, or SEED`;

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

  // Add experiences if available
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
