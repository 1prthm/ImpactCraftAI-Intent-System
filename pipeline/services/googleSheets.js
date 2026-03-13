const { execFile } = require('child_process');
const { promisify } = require('util');
const exec = promisify(execFile);

const SPREADSHEET_ID = process.env.GOOGLE_SHEET_ID || null;
let enabled = false;

// ─── GWS CLI WRAPPER ────────────────────────────────────────────────────────

async function gws(args) {
  try {
    const { stdout } = await exec('gws', args, { timeout: 15000 });
    return JSON.parse(stdout);
  } catch (err) {
    // Silent fail — don't break the app if sheets sync fails
    if (err.stderr) console.error('[GSheets]', err.stderr.slice(0, 200));
    return null;
  }
}

// ─── INIT ───────────────────────────────────────────────────────────────────

async function init() {
  if (!SPREADSHEET_ID) {
    console.log('[GSheets] No GOOGLE_SHEET_ID in .env — sync disabled.');
    return false;
  }

  // Test connectivity
  try {
    const result = await gws([
      'sheets', 'spreadsheets', 'get',
      '--params', JSON.stringify({ spreadsheetId: SPREADSHEET_ID })
    ]);

    if (result?.properties?.title || result?.spreadsheetId) {
      console.log(`[GSheets] Connected to: "${result.properties?.title || SPREADSHEET_ID}"`);
      enabled = true;

      // Ensure sheets + headers exist
      await ensureSheet('Seeds', ['Date Added', 'Name', 'LinkedIn URL', 'Title', 'Company', 'Location', 'Followers', 'Relevance Score', 'Relevance Tier', 'Source']);
      await ensureSheet('Pipeline', ['Date Added', 'Name', 'LinkedIn URL', 'Title', 'Company', 'Location', 'Composite Score', 'Intent Tier', 'Engagement Type', 'Engagement Context', 'Intent Source', 'Source Seed']);
      await ensureSheet('Final', ['Name', 'LinkedIn URL', 'Title', 'Company', 'Location', 'Composite Score', 'Intent Tier', 'Engagement Type', 'Engagement Context', 'Source Link', 'Source Seed', 'Personalized Message']);

      return true;
    }
  } catch {}

  console.log('[GSheets] Could not connect. Run `gws auth login` first.');
  return false;
}

// ─── ENSURE SHEET + HEADERS ─────────────────────────────────────────────────

async function ensureSheet(sheetName, headers) {
  // Try to read row 1
  const data = await gws([
    'sheets', 'spreadsheets', 'values', 'get',
    '--params', JSON.stringify({
      spreadsheetId: SPREADSHEET_ID,
      range: `'${sheetName}'!A1:Z1`
    })
  ]);

  if (!data || data?.error) {
    // Sheet doesn't exist — create it
    await gws([
      'sheets', 'spreadsheets', 'batchUpdate',
      '--params', JSON.stringify({ spreadsheetId: SPREADSHEET_ID }),
      '--json', JSON.stringify({
        requests: [{ addSheet: { properties: { title: sheetName } } }]
      })
    ]);
  }

  // Check if headers exist
  const existing = data?.values?.[0];
  if (!existing || existing.length === 0) {
    await gws([
      'sheets', 'spreadsheets', 'values', 'update',
      '--params', JSON.stringify({
        spreadsheetId: SPREADSHEET_ID,
        range: `'${sheetName}'!A1`,
        valueInputOption: 'RAW'
      }),
      '--json', JSON.stringify({ values: [headers] })
    ]);
  }
}

// ─── INSERT ROW AT TOP (row 2) ──────────────────────────────────────────────

async function insertAtTop(sheetName, row) {
  if (!enabled) return;

  try {
    // Get sheetId for the tab
    const meta = await gws([
      'sheets', 'spreadsheets', 'get',
      '--params', JSON.stringify({ spreadsheetId: SPREADSHEET_ID })
    ]);

    const sheet = meta?.sheets?.find(s => s.properties?.title === sheetName);
    if (!sheet) return;

    const sheetId = sheet.properties.sheetId;

    // Insert blank row at index 1 (after header)
    await gws([
      'sheets', 'spreadsheets', 'batchUpdate',
      '--params', JSON.stringify({ spreadsheetId: SPREADSHEET_ID }),
      '--json', JSON.stringify({
        requests: [{
          insertDimension: {
            range: { sheetId, dimension: 'ROWS', startIndex: 1, endIndex: 2 },
            inheritFromBefore: false
          }
        }]
      })
    ]);

    // Write data to row 2
    await gws([
      'sheets', 'spreadsheets', 'values', 'update',
      '--params', JSON.stringify({
        spreadsheetId: SPREADSHEET_ID,
        range: `'${sheetName}'!A2`,
        valueInputOption: 'RAW'
      }),
      '--json', JSON.stringify({ values: [row] })
    ]);
  } catch (err) {
    console.error(`[GSheets] Insert failed (${sheetName}):`, err.message);
  }
}

// ─── CLEAR SHEET DATA (keep headers) ────────────────────────────────────────

async function clearSheetData(sheetName) {
  if (!enabled) return;

  await gws([
    'sheets', 'spreadsheets', 'values', 'clear',
    '--params', JSON.stringify({
      spreadsheetId: SPREADSHEET_ID,
      range: `'${sheetName}'!A2:Z`
    })
  ]);
}

// ─── HELPERS ────────────────────────────────────────────────────────────────

function cleanCompany(name) {
  if (!name) return '';
  if (/^(Full-time|Part-time|Self-employed|Freelance|Contract|Internship)/i.test(name.trim())) return '';
  let clean = name.replace(/\s*·\s*(Full-time|Part-time|Self-employed|Freelance|Contract|Internship|Seasonal|Apprenticeship).*$/i, '').trim();
  if (/^\d+\s*(yr|mo)/i.test(clean)) return '';
  return clean;
}

function buildFinalRow(lead) {
  return [
    lead.fullName || '',
    lead.linkedinUrl || '',
    lead.currentTitle || lead.headline || '',
    cleanCompany(lead.currentCompany),
    lead.location || '',
    lead.compositeScore || 0,
    lead.intentTier || 'low',
    lead.engagementType || '',
    lead.engagementContext || '',
    lead.intentSource || lead.sourceLink || '',
    lead.seedSourceName || lead.sourceSeed || '',
    lead.personalizationNotes || lead.personalizedMessage || ''
  ];
}

// ─── PUBLIC API ─────────────────────────────────────────────────────────────

async function pushSeed(seed) {
  await insertAtTop('Seeds', [
    new Date().toISOString().slice(0, 16).replace('T', ' '),
    seed.fullName || '',
    seed.linkedinUrl || '',
    seed.currentTitle || seed.headline || '',
    cleanCompany(seed.currentCompany),
    seed.location || '',
    seed.followerCount || 0,
    seed.relevanceScore || 0,
    seed.relevanceTier || 'unscored',
    seed.addedFrom || 'manual'
  ]);
}

async function pushPipelineLead(lead, sourceSeedName) {
  await insertAtTop('Pipeline', [
    new Date().toISOString().slice(0, 16).replace('T', ' '),
    lead.fullName || '',
    lead.linkedinUrl || '',
    lead.currentTitle || lead.headline || '',
    cleanCompany(lead.currentCompany),
    lead.location || '',
    lead.compositeScore || 0,
    lead.intentTier || 'low',
    lead.engagementType || '',
    lead.engagementContext || '',
    lead.intentSource || '',
    sourceSeedName || lead.seedSourceName || ''
  ]);
}

async function pushFinalLead(lead) {
  await insertAtTop('Final', buildFinalRow(lead));
}

// ─── SYNC FINAL SHEET (clear + rewrite) ─────────────────────────────────────

async function syncFinalSheet(leads) {
  if (!enabled) {
    console.log('[GSheets] Not enabled — run init() first.');
    return;
  }

  // Clear existing data (keep headers)
  await clearSheetData('Final');

  if (!leads || leads.length === 0) {
    console.log('[GSheets] No final leads to sync.');
    return;
  }

  const finalRows = leads.map(l => buildFinalRow(l));

  await gws([
    'sheets', 'spreadsheets', 'values', 'update',
    '--params', JSON.stringify({
      spreadsheetId: SPREADSHEET_ID,
      range: `'Final'!A2`,
      valueInputOption: 'RAW'
    }),
    '--json', JSON.stringify({ values: finalRows })
  ]);

  console.log(`[GSheets] Synced ${finalRows.length} leads to Final sheet.`);
}

// ─── BULK SYNC (push all existing DB data) ─────────────────────────────────

async function bulkSync(seeds, pipelineLeads, finalLeads) {
  if (!enabled) {
    console.log('[GSheets] Not enabled — run init() first.');
    return;
  }

  // Build Seeds rows
  const seedRows = seeds.map(s => [
    (s.createdAt ? new Date(s.createdAt) : new Date()).toISOString().slice(0, 16).replace('T', ' '),
    s.fullName || '',
    s.linkedinUrl || '',
    s.currentTitle || s.headline || '',
    cleanCompany(s.currentCompany),
    s.location || '',
    s.followerCount || 0,
    s.relevanceScore || 0,
    s.relevanceTier || 'unscored',
    s.addedFrom || 'manual'
  ]);

  // Build Pipeline rows (no personalization column)
  const pipelineRows = pipelineLeads.map(l => [
    (l.createdAt ? new Date(l.createdAt) : new Date()).toISOString().slice(0, 16).replace('T', ' '),
    l.fullName || '',
    l.linkedinUrl || '',
    l.currentTitle || l.headline || '',
    cleanCompany(l.currentCompany),
    l.location || '',
    l.compositeScore || 0,
    l.intentTier || 'low',
    l.engagementType || '',
    l.engagementContext || '',
    l.intentSource || '',
    l.seedSourceName || ''
  ]);

  // Append all seed rows at once (after header row)
  if (seedRows.length > 0) {
    await gws([
      'sheets', 'spreadsheets', 'values', 'update',
      '--params', JSON.stringify({
        spreadsheetId: SPREADSHEET_ID,
        range: `'Seeds'!A2`,
        valueInputOption: 'RAW'
      }),
      '--json', JSON.stringify({ values: seedRows })
    ]);
    console.log(`[GSheets] Synced ${seedRows.length} seeds.`);
  }

  // Append all pipeline rows at once
  if (pipelineRows.length > 0) {
    await gws([
      'sheets', 'spreadsheets', 'values', 'update',
      '--params', JSON.stringify({
        spreadsheetId: SPREADSHEET_ID,
        range: `'Pipeline'!A2`,
        valueInputOption: 'RAW'
      }),
      '--json', JSON.stringify({ values: pipelineRows })
    ]);
    console.log(`[GSheets] Synced ${pipelineRows.length} pipeline leads.`);
  }

  // Sync Final sheet if finalLeads provided
  if (finalLeads && finalLeads.length > 0) {
    await syncFinalSheet(finalLeads);
  }
}

module.exports = { init, pushSeed, pushPipelineLead, pushFinalLead, bulkSync, syncFinalSheet };
