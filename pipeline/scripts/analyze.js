require("dotenv").config();
const Pipeline = require("../models/Pipeline");
const { pipelineDb } = require("../models/db");
const { hasPropertyRelevance, isVendorNotOperator } = require("../services/filter");
const { getActiveCampaign } = require("../services/campaign");

function waitDb(c) { return c.readyState === 1 ? Promise.resolve() : new Promise(r => c.once("connected", r)); }

waitDb(pipelineDb).then(async () => {
  // Find by partial name match
  const all = await Pipeline.find({});
  console.log("All pipeline leads:");
  all.forEach(l => console.log(" ", l.fullName, "|", l.linkedinUrl));

  const lead = all.find(l => l.fullName && l.fullName.toLowerCase().includes("luis"));
  if (!lead) { console.log("\nLuis not found"); process.exit(0); }

  console.log("\n=== PROFILE ===");
  console.log("Name:", lead.fullName);
  console.log("Title:", lead.currentTitle);
  console.log("Company:", lead.currentCompany);
  console.log("Headline:", lead.headline);
  console.log("Summary:", (lead.summary || "").substring(0, 400));
  console.log("Location:", lead.location);
  console.log("ICP:", JSON.stringify(lead.icpMatch));
  console.log("Score:", lead.compositeScore, "| Tier:", lead.intentTier);

  console.log("\n=== FILTER ANALYSIS ===");
  const campaign = getActiveCampaign();
  console.log("Property:", JSON.stringify(hasPropertyRelevance(lead, campaign)));
  console.log("Vendor:", JSON.stringify(isVendorNotOperator(lead)));

  // Check what keyword matched
  const text = [lead.currentTitle, lead.headline, lead.currentCompany, lead.summary, lead.companyDescription].filter(Boolean).join(" ").toLowerCase();
  const weakMatches = [];
  const weakKws = ['property', 'properties', 'villa', 'villas', 'cottage', 'cottages', 'chalet',
    'airbnb', 'vrbo', 'booking.com', 'host', 'hosting', 'accommodation', 'lodging',
    'occupancy', 'revenue management', 'ota', 'housekeeping', 'check-in', 'checkout', 'turnover',
    'real estate', 'estate agent', 'homes group', 'hospitality', 'travel', 'tourism', 'leisure'];
  for (const kw of weakKws) {
    if (text.includes(kw)) weakMatches.push(kw);
  }
  console.log("\nWeak keyword matches:", weakMatches);

  process.exit(0);
});
