const SEED_API = '/api/seeds';
const PIPE_API = '/api/pipeline';
const CAMP_API = '/api/campaigns';

let enrichTargetId = null;

// ─── LIVE LOGS (SSE) ───────────────────────────────────────────────────────

let logsOpen = false;
let evtSource = null;

function toggleLogs() {
  logsOpen = !logsOpen;
  document.getElementById('logsPanel').classList.toggle('hidden', !logsOpen);
  document.getElementById('logsToggle').classList.toggle('active', logsOpen);

  if (logsOpen && !evtSource) {
    evtSource = new EventSource('/api/logs/stream');
    evtSource.onmessage = (e) => {
      try {
        const { time, level, msg } = JSON.parse(e.data);
        appendLog(time, level, msg);
      } catch (_) {}
    };
    evtSource.onerror = () => {
      appendLog('--', 'ERROR', 'Log connection lost. Reconnecting...');
    };
  }
}

function appendLog(time, level, msg) {
  const body = document.getElementById('logsBody');
  // Only auto-scroll if user is already near the bottom (within 60px)
  const nearBottom = body.scrollHeight - body.scrollTop - body.clientHeight < 60;
  const line = document.createElement('div');
  line.className = `log-line log-${level.toLowerCase()}`;
  line.innerHTML = `<span class="log-time">${esc(time)}</span><span class="log-level">${esc(level)}</span><span class="log-msg">${esc(msg)}</span>`;
  body.appendChild(line);
  if (nearBottom) body.scrollTop = body.scrollHeight;
}

function clearLogs() {
  document.getElementById('logsBody').innerHTML = '';
}
let enrichTargetBtn = null;

async function stopEnrichment() {
  try {
    await fetch('/api/stop', { method: 'POST' });
    showStatus('Stop signal sent — waiting for current operation to finish...', 'info');
  } catch (e) {
    showStatus('Failed to send stop: ' + e.message, 'error');
  }
}

function showStopBtn() { document.getElementById('stopBtn').classList.remove('hidden'); }
function hideStopBtn() { document.getElementById('stopBtn').classList.add('hidden'); }

// ─── CAMPAIGN (auto-load, display only) ─────────────────────────────────────

async function loadCampaign() {
  try {
    const res = await fetch(`${CAMP_API}/active`);
    const { campaign } = await res.json();
    const label = document.getElementById('campaignLabel');
    if (campaign) {
      label.textContent = campaign.clientName || campaign.id;
      label.classList.add('active');
    } else {
      label.textContent = 'No campaign';
    }
  } catch (_) {}
}

// ─── TAB SWITCHER ───────────────────────────────────────────────────────────

function switchTab(tab) {
  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
  document.querySelectorAll('.panel').forEach(p => p.classList.toggle('active', p.id === `panel-${tab}`));
}

// ─── SEEDS ──────────────────────────────────────────────────────────────────

async function loadSeeds() {
  try {
    const res = await fetch(SEED_API);
    const { seeds } = await res.json();
    renderSeeds(seeds);
  } catch (e) {
    showStatus('Failed to load seeds: ' + e.message, 'error');
  }
}

function renderSeeds(seeds) {
  const tbody = document.getElementById('seedsBody');
  if (!seeds || seeds.length === 0) {
    tbody.innerHTML = '<tr><td colspan="10" class="empty">No seed profiles yet. Add one above.</td></tr>';
    return;
  }

  tbody.innerHTML = seeds.map((s, i) => {
    const initials = ((s.firstName?.[0] || '') + (s.lastName?.[0] || '')).toUpperCase() || '?';
    const avatar = s.profilePicture
      ? `<img class="avatar" src="${esc(s.profilePicture)}" alt="" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">`
      : '';
    const placeholder = `<div class="avatar-placeholder" style="${s.profilePicture ? 'display:none' : ''}">${initials}</div>`;

    const relTier = s.relevanceTier || 'unscored';
    const relClass = relTier === 'high' ? 'rel-high' : relTier === 'moderate' ? 'rel-mod' : relTier === 'low' ? 'rel-low' : 'rel-none';
    const relBadge = `<span class="rel-badge ${relClass}" title="${esc(s.relevanceDetails || '')}">${s.relevanceScore || 0}</span>`;

    const enrichBtn = `<button class="btn-enrich" onclick="openEnrichModal('${s._id}', '${esc(s.fullName || 'this seed')}', this)">
      ${s.enriched ? 'Enrich More' : 'Enrich'}
    </button>`;

    const fromBadge = s.addedFrom ? '<span class="badge source-similar">via similar</span>' : '';

    return `
      <tr>
        <td>${i + 1}</td>
        <td>
          <div class="name-cell">
            ${avatar}${placeholder}
            <div>
              <a class="name-link" href="${esc(s.linkedinUrl)}" target="_blank" rel="noopener">
                ${esc(s.fullName || 'Unknown')}
              </a>
              ${fromBadge}
            </div>
          </div>
        </td>
        <td>${esc(s.currentTitle || s.headline || '--')}</td>
        <td>${esc(cleanCompany(s.currentCompany))}</td>
        <td>${esc(s.location || '--')}</td>
        <td class="followers-cell">${formatFollowers(s.followerCount)}</td>
        <td class="score-cell">${relBadge}</td>
        <td><span class="tier-badge tier-${relTier === 'irrelevant' ? 'none' : relTier}">${esc(relTier)}</span></td>
        <td>${s.enriched ? `<span class="badge enriched">Pipeline: ${s.pipelineCount || 0}</span>` : ''}</td>
        <td><div class="actions-cell">${enrichBtn}<button class="btn-delete" onclick="deleteSeed('${s._id}')">Del</button></div></td>
      </tr>`;
  }).join('');
}

async function addSeed() {
  const input = document.getElementById('seedInput');
  const btn = document.getElementById('seedBtn');
  const url = input.value.trim();
  if (!url) return showStatus('Enter a LinkedIn URL.', 'error');

  btn.disabled = true;
  btn.innerHTML = '<span class="spinner"></span>Scraping...';
  showStatus('Scraping profile...', 'info');

  try {
    const res = await fetch(SEED_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ linkedinUrl: url })
    });
    const data = await res.json();
    if (!data.success) {
      showStatus(data.error || 'Failed.', 'error');
    } else {
      input.value = '';
      showStatus(`Seed added: ${data.seed.fullName || url}`, 'ok');
      await loadSeeds();
    }
  } catch (e) {
    showStatus('Error: ' + e.message, 'error');
  } finally {
    btn.disabled = false;
    btn.innerHTML = '+ Add Seed';
  }
}

async function deleteSeed(id) {
  if (!confirm('Delete this seed?')) return;
  try {
    await fetch(`${SEED_API}/${id}`, { method: 'DELETE' });
    await loadSeeds();
  } catch (e) {
    showStatus('Delete failed: ' + e.message, 'error');
  }
}

// ─── ENRICH MODAL ───────────────────────────────────────────────────────────

function openEnrichModal(seedId, seedName, btn) {
  enrichTargetId = seedId;
  enrichTargetBtn = btn;
  document.getElementById('enrichModalSeed').textContent = seedName;
  document.getElementById('enrichModal').classList.remove('hidden');
}

function closeEnrichModal() {
  document.getElementById('enrichModal').classList.add('hidden');
  enrichTargetId = null;
  enrichTargetBtn = null;
}

async function runEnrich(mode) {
  const id = enrichTargetId;
  const btn = enrichTargetBtn;
  closeEnrichModal();
  if (!id) return;
  const modeLabel = mode === 'similar' ? 'Finding similar profiles' : 'Mining intent signals';

  if (btn) {
    btn.disabled = true;
    btn.innerHTML = `<span class="spinner"></span>${mode === 'similar' ? 'Similar...' : 'Intent...'}`;
  }
  showStopBtn();
  showStatus(`${modeLabel}...`, 'info');

  try {
    const res = await fetch(`${SEED_API}/${id}/enrich/${mode}`, { method: 'POST' });
    const data = await res.json();

    if (!data.success) {
      showStatus(data.error || 'Enrichment failed.', 'error');
    } else if (mode === 'similar') {
      showStatus(`${data.added} relevant seeds added, ${data.irrelevant || 0} irrelevant, ${data.skipped || 0} skipped.`, 'ok');
      await loadSeeds();
    } else {
      const seedMsg = data.autoSeeded ? `, ${data.autoSeeded} auto-seeded` : '';
      showStatus(`${data.added} leads added to pipeline, ${data.rejected} rejected${seedMsg}.`, 'ok');
      await loadSeeds();
      await loadPipeline();
    }
  } catch (e) {
    showStatus('Error: ' + e.message, 'error');
  } finally {
    hideStopBtn();
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = 'Enrich More';
    }
  }
}

// ─── PIPELINE ───────────────────────────────────────────────────────────────

async function loadPipeline() {
  try {
    const res = await fetch(PIPE_API);
    const { leads } = await res.json();
    allPipelineLeads = leads || [];
    renderPipeline(leads);
    renderStats(leads);
    document.getElementById('pipelineCount').textContent = leads?.length ? `(${leads.length})` : '';
  } catch (e) {
    showStatus('Failed to load pipeline: ' + e.message, 'error');
  }
}

function renderStats(leads) {
  const bar = document.getElementById('statsBar');
  if (!leads || leads.length === 0) { bar.innerHTML = ''; return; }

  const tiers = { high: 0, moderate: 0, low: 0 };
  for (const l of leads) {
    if (tiers[l.intentTier] !== undefined) tiers[l.intentTier]++;
  }

  bar.innerHTML = `
    <span class="stat">Total: <b>${leads.length}</b></span>
    <span class="stat tier-high">High: <b>${tiers.high}</b></span>
    <span class="stat tier-moderate">Moderate: <b>${tiers.moderate}</b></span>
    <span class="stat tier-low">Low: <b>${tiers.low}</b></span>
  `;
}

function renderPipeline(leads) {
  const tbody = document.getElementById('pipelineBody');
  if (!leads || leads.length === 0) {
    tbody.innerHTML = '<tr><td colspan="8" class="empty">Pipeline empty. Enrich a seed to find leads.</td></tr>';
    return;
  }

  tbody.innerHTML = leads.map((l, i) => {
    const initials = ((l.firstName?.[0] || '') + (l.lastName?.[0] || '')).toUpperCase() || '?';
    const avatar = l.profilePicture
      ? `<img class="avatar" src="${esc(l.profilePicture)}" alt="" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">`
      : '';
    const placeholder = `<div class="avatar-placeholder" style="${l.profilePicture ? 'display:none' : ''}">${initials}</div>`;

    const tierClass = l.intentTier ? `tier-${l.intentTier}` : '';
    const tierLabel = (l.intentTier || 'low');

    return `
      <tr>
        <td>${i + 1}</td>
        <td>
          <div class="name-cell">
            ${avatar}${placeholder}
            <a class="name-link" href="${esc(l.linkedinUrl)}" target="_blank" rel="noopener">
              ${esc(l.fullName || 'Unknown')}
            </a>
          </div>
        </td>
        <td>${esc(l.currentTitle || l.headline || '--')}</td>
        <td>${esc(cleanCompany(l.currentCompany))}</td>
        <td>${esc(l.location || '--')}</td>
        <td class="score-cell"><span class="score ${tierClass}">${l.compositeScore || 0}</span></td>
        <td><span class="tier-badge ${tierClass}">${tierLabel}</span></td>
        <td><button class="btn-delete" onclick="deletePipeline('${l._id}')">Del</button></td>
      </tr>`;
    // tier-none fallback

  }).join('');
}

// ─── CSV EXPORT ──────────────────────────────────────────────────────────────

let allPipelineLeads = [];

async function exportCSV() {
  const countInput = document.getElementById('exportCount');
  const count = parseInt(countInput.value) || allPipelineLeads.length;

  if (allPipelineLeads.length === 0) {
    showStatus('No leads to export.', 'error');
    return;
  }

  const toExport = allPipelineLeads.slice(0, count);
  const headers = ['#', 'LinkedIn URL', 'Name', 'Title', 'Company', 'Location', 'Score', 'Tier'];
  const rows = toExport.map((l, i) => [
    i + 1,
    l.linkedinUrl || '',
    l.fullName || '',
    l.currentTitle || l.headline || '',
    cleanCompany(l.currentCompany),
    l.location || '',
    l.compositeScore || 0,
    l.intentTier || ''
  ]);

  const csvContent = [headers, ...rows]
    .map(row => row.map(cell => '"' + String(cell).replace(/"/g, '""') + '"').join(','))
    .join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `pipeline_export_${toExport.length}_${new Date().toISOString().slice(0,10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  showStatus(`Exported ${toExport.length} leads to CSV.`, 'ok');
}

async function deletePipeline(id) {
  if (!confirm('Remove from pipeline?')) return;
  try {
    await fetch(`${PIPE_API}/${id}`, { method: 'DELETE' });
    await loadPipeline();
  } catch (e) {
    showStatus('Delete failed: ' + e.message, 'error');
  }
}

// ─── UTILS ──────────────────────────────────────────────────────────────────

function showStatus(msg, type) {
  const el = document.getElementById('statusMsg');
  el.textContent = msg;
  el.className = `status-msg ${type}`;
  if (type === 'ok') setTimeout(() => el.classList.add('hidden'), 5000);
}

function esc(str) {
  if (!str) return '';
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function formatFollowers(count) {
  if (!count) return '--';
  if (count >= 1000) return (count / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
  return String(count);
}

function cleanCompany(name) {
  if (!name) return '--';
  // If the whole string starts with "Full-time" or similar, it's not a company name
  if (/^(Full-time|Part-time|Self-employed|Freelance|Contract|Internship|Seasonal|Apprenticeship)/i.test(name.trim())) return '--';
  // Strip "· Full-time" etc suffixes
  let clean = name.replace(/\s*·\s*(Full-time|Part-time|Self-employed|Freelance|Contract|Internship|Seasonal|Apprenticeship).*$/i, '').trim();
  // If what remains is a duration like "3 yrs 7 mos"
  if (/^\d+\s*(yr|mo)/i.test(clean)) return '--';
  return clean || '--';
}

// Boot
loadCampaign();
loadSeeds();
loadPipeline();
