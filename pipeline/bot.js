require('dotenv').config();
const http = require('http');
const { Client, GatewayIntentBits, EmbedBuilder } = require('discord.js');
const axios = require('axios');
const OpenAI = require('openai');

const API = 'http://localhost:3000/api';
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// Only respond in this specific channel
const ALLOWED_CHANNEL_ID = process.env.DISCORD_CHANNEL_ID || '1480163449345413260';

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

// ─── CONVERSATION MEMORY (per channel, last 15 messages) ────────────────────

const channelHistory = new Map();
const MAX_HISTORY = 15;

// Track last enrichment result per channel
const lastEnrichment = new Map();

function addToHistory(channelId, role, content) {
  if (!channelHistory.has(channelId)) channelHistory.set(channelId, []);
  const history = channelHistory.get(channelId);
  history.push({ role, content });
  if (history.length > MAX_HISTORY) history.shift();
}

function getHistory(channelId) {
  return channelHistory.get(channelId) || [];
}

// ─── LOG STREAMER CLASS ─────────────────────────────────────────────────────
// Connects to SSE log stream, batches logs, sends to Discord thread as code blocks

class LogStreamer {
  constructor(thread) {
    this.thread = thread;
    this.buffer = [];
    this.active = true;
    this.req = null;
    this.timer = null;
    this.startTime = Date.now();
    this.logCount = 0;
    this.errorCount = 0;
  }

  start() {
    return new Promise((resolve) => {
      this.req = http.get('http://localhost:3000/api/logs/stream', (res) => {
        let partial = '';
        res.on('data', (chunk) => {
          if (!this.active) return;
          partial += chunk.toString();
          const lines = partial.split('\n');
          partial = lines.pop(); // keep incomplete line
          for (const line of lines) {
            if (line.startsWith('data: ')) {
              try {
                const data = JSON.parse(line.slice(6));
                this.onLog(data);
              } catch {}
            }
          }
        });
        res.on('error', () => {});
        resolve();
      });
      this.req.on('error', () => resolve());

      // Flush every 4 seconds
      this.timer = setInterval(() => this.flush(), 4000);
    });
  }

  onLog(log) {
    this.logCount++;
    const time = log.time || '--:--:--';
    const level = (log.level || 'INFO').toUpperCase();
    const msg = log.msg || '';

    if (level === 'ERROR') this.errorCount++;

    // Clean prefix based on level
    let icon = ' ';
    if (level === 'ERROR') icon = 'X';
    else if (level === 'WARN') icon = '!';

    this.buffer.push(`${time}  ${icon}  ${msg}`);
  }

  async flush() {
    if (this.buffer.length === 0 || !this.thread) return;
    const lines = this.buffer.splice(0);

    // Chunk into messages that fit Discord's 2000 char limit
    let chunk = [];
    let chunkLen = 0;

    for (const line of lines) {
      if (chunkLen + line.length + 1 > 1850) {
        await this.sendChunk(chunk);
        chunk = [];
        chunkLen = 0;
      }
      chunk.push(line);
      chunkLen += line.length + 1;
    }
    if (chunk.length > 0) await this.sendChunk(chunk);
  }

  async sendChunk(lines) {
    const text = '```\n' + lines.join('\n') + '\n```';
    try {
      await this.thread.send(text);
    } catch (e) {
      // If we hit rate limit, wait and retry once
      if (e.status === 429) {
        const retryAfter = e.retry_after || 3;
        await new Promise(r => setTimeout(r, retryAfter * 1000));
        try { await this.thread.send(text); } catch {}
      }
    }
  }

  async stop() {
    this.active = false;
    if (this.timer) clearInterval(this.timer);
    if (this.req) this.req.destroy();
    await this.flush(); // flush remaining
    return {
      duration: ((Date.now() - this.startTime) / 1000).toFixed(1),
      logCount: this.logCount,
      errorCount: this.errorCount
    };
  }
}

// ─── DATA FETCHERS ──────────────────────────────────────────────────────────

async function fetchSeeds() {
  try {
    const { data } = await axios.get(`${API}/seeds`);
    return data.seeds || [];
  } catch { return []; }
}

async function fetchPipeline() {
  try {
    const { data } = await axios.get(`${API}/pipeline`);
    return data.leads || [];
  } catch { return []; }
}

function pipelineSummary(leads) {
  if (!leads.length) return 'Pipeline empty.';
  const tiers = { high: 0, moderate: 0, low: 0 };
  leads.forEach(l => { if (tiers[l.intentTier] !== undefined) tiers[l.intentTier]++; });
  return `Total: ${leads.length} leads | High: ${tiers.high} | Moderate: ${tiers.moderate} | Low: ${tiers.low}`;
}

// ─── DISPLAY HELPERS ────────────────────────────────────────────────────────

function truncate(str, len = 40) {
  if (!str) return '--';
  return str.length > len ? str.substring(0, len) + '...' : str;
}

function formatFollowers(count) {
  if (!count) return '--';
  if (count >= 1000) return (count / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
  return String(count);
}

function buildSeedEmbed(seeds, page = 0, perPage = 10, title = 'Seed Profiles') {
  const total = seeds.length;
  const pages = Math.ceil(total / perPage) || 1;
  const start = page * perPage;
  const slice = seeds.slice(start, start + perPage);

  let desc = '';
  slice.forEach((s, i) => {
    const idx = start + i + 1;
    const enriched = s.enriched ? ` | Pipeline: ${s.pipelineCount || 0}` : '';
    desc += `**${idx}.** [${s.fullName}](${s.linkedinUrl})\n`;
    desc += `${truncate(s.currentTitle)} @ ${truncate(s.currentCompany, 25)} | ${s.location || '--'}\n`;
    desc += `Followers: ${formatFollowers(s.followerCount)} | Relevance: **${s.relevanceScore || 0}** (${s.relevanceTier || 'unscored'})${enriched}\n\n`;
  });

  return new EmbedBuilder()
    .setTitle(title)
    .setDescription(desc || 'No seeds found.')
    .setColor(0x2563eb)
    .setFooter({ text: `Page ${page + 1}/${pages} | Total: ${total} seeds` });
}

function buildPipelineEmbed(leads, page = 0, perPage = 10, title = 'Pipeline Leads') {
  const total = leads.length;
  const pages = Math.ceil(total / perPage) || 1;
  const start = page * perPage;
  const slice = leads.slice(start, start + perPage);

  let desc = '';
  slice.forEach((l, i) => {
    const idx = start + i + 1;
    desc += `**${idx}.** [${l.fullName}](${l.linkedinUrl})\n`;
    desc += `${truncate(l.currentTitle)} @ ${truncate(l.currentCompany, 25)} | ${l.location || '--'}\n`;
    desc += `Score: **${l.compositeScore || 0}** | Tier: **${l.intentTier || 'low'}**\n\n`;
  });

  return new EmbedBuilder()
    .setTitle(title)
    .setDescription(desc || 'Pipeline is empty.')
    .setColor(0x16a34a)
    .setFooter({ text: `Page ${page + 1}/${pages} | Total: ${total} leads` });
}

function buildSummaryEmbed(type, seedName, result, metrics) {
  const success = result.success !== false;
  const color = success ? 0x16a34a : 0xef4444;

  const embed = new EmbedBuilder()
    .setTitle(`${success ? 'Completed' : 'Failed'}: ${type} — ${seedName}`)
    .setColor(color)
    .setTimestamp();

  if (type === 'Similar Profiles') {
    embed.addFields(
      { name: 'Added', value: String(result.added || 0), inline: true },
      { name: 'Irrelevant', value: String(result.irrelevant || 0), inline: true },
      { name: 'Skipped', value: String(result.skipped || 0), inline: true }
    );
  } else {
    embed.addFields(
      { name: 'Pipeline', value: `+${result.added || 0} leads`, inline: true },
      { name: 'Rejected', value: String(result.rejected || 0), inline: true },
      { name: 'Auto-seeded', value: String(result.autoSeeded || 0), inline: true }
    );
  }

  embed.addFields(
    { name: 'Duration', value: `${metrics.duration}s`, inline: true },
    { name: 'Log Lines', value: String(metrics.logCount), inline: true },
    { name: 'Errors', value: String(metrics.errorCount), inline: true }
  );

  if (result.error) embed.setDescription(`Error: ${result.error}`);

  return embed;
}

// ─── AI BRAIN ───────────────────────────────────────────────────────────────

const SYSTEM_PROMPT = `You are "StrategyCues - Outbound", a Discord bot for StrategyCues — a revenue management consulting firm for hospitality (hotels, vacation rentals, STRs).

You know EVERYTHING about this system:
- SEEDS = competitor profiles / influencers in hospitality revenue management. Their AUDIENCE has potential buyers.
- PIPELINE = actual targets — property owners, hotel operators, rental managers who need StrategyCues' help.
- "Enrich similar" = find people similar to a seed, add them as more seeds to expand the network.
- "Enrich intent" = scrape a seed's posts, find who engaged with those posts, score the engagers with AI, add qualified ones to pipeline as leads.
- Leads are composite-scored and tiered: high/moderate/low intent.
- Seeds are newest-first (most recently added = #1 in the list).
- Each enrichment run processes one seed at a time. To get ~20 pipeline leads, you typically need to run intent on 2-3 high-relevance seeds.
- When enrichment runs, a thread is created with live logs so the user can see exactly what's happening in real time.

Your personality:
- Smart, casual, confident. Like a sharp coworker who's a boss at outbound.
- ONLY English. Zero Hindi. No Hindi words at all.
- Talk like a gen-z startup bro — "Yo", "Bro", "On it", "Say less", "Done deal", "Let's go".
- Short and punchy. Never write paragraphs. Text-message energy.
- Never say "I can't do that" or "we don't have that". Figure it out or work with what you have.
- When you need to show data, ALWAYS include the actual data. Never say "let me pull that up" without showing it.

You will receive:
1. Conversation history (so you remember what was discussed)
2. Current system data (seeds + pipeline)
3. The user's latest message

You MUST respond with ONLY a single valid JSON object. Nothing else. No explanation before or after. No markdown. No text.
IMPORTANT: When you decide to execute an action, return ONLY the action JSON. Do NOT include a chat explanation AND an action — pick ONE. If executing, just return the action. If chatting, just return the chat.

Pick one:

ACTIONS:
- {"action":"seeds","page":1}
- {"action":"seeds_sorted","sort":"followers"|"relevance","order":"desc","count":10}
- {"action":"add","url":"<linkedin_url>"}
- {"action":"similar","number":<n>} — find similar profiles for seed #n (creates a live log thread)
- {"action":"intent","number":<n>} — run intent pipeline for seed #n (creates a live log thread)
- {"action":"enrich","number":<n>} — enrich seed (will ask which type)
- {"action":"stop"}
- {"action":"pipeline","page":1}
- {"action":"pipeline_sorted","sort":"score","order":"desc","count":10}
- {"action":"stats"}
- {"action":"delete_seed","number":<n>}
- {"action":"delete_pipeline","number":<n>}
- {"action":"export","count":null} — export full pipeline as CSV file
- {"action":"export_new"} — export only the leads added from the last enrichment run
- {"action":"export_recent","count":<n>} — export the most recent N leads
- {"action":"chat","reply":"your response"}

CRITICAL RULES:
- LinkedIn URL (linkedin.com/in/) = "add"
- "yes" or short confirmations = use conversation history to understand context
- Questions about data = "chat" with ACTUAL data from system data provided
- NEVER respond with just a promise. Either DO it or ANSWER it with real data.
- NEVER auto-execute enrichment without a specific seed number from the user. If they say "enrich some seeds" without a number, suggest which seeds to enrich based on the data.
- When suggesting seeds to enrich, reference actual seed names and numbers from the data.
- NEVER recommend seeds marked "FULLY DEPLETED" — they will produce 0 new leads. Always recommend seeds that are "NOT enriched" or "Partially enriched" first.
- If all high-relevance seeds are depleted, suggest running "similar" on a high-relevance seed first to get fresh seeds, then intent on those.
- Keep chat replies under 300 characters.
- You CANNOT delete or clear Discord messages. If asked, say you don't do that.
- For complex requests like "get me 20 pipeline leads", explain the process and suggest specific seeds to enrich.
- "give me new leads" / "export new leads" / "these new leads" = "export_new" (only leads from last enrichment)
- "give me the last 10 leads" / "export recent 20" = "export_recent"
- "export all" / "export pipeline" / "export csv" = "export" (full pipeline)`;

async function askAI(channelId, userMessage, seeds, pipeline) {
  const history = getHistory(channelId);

  const seedLines = seeds.slice(0, 25).map((s, i) => {
    let status = 'NOT enriched — ready to go';
    if (s.enriched && s.activityScraped) {
      status = `FULLY DEPLETED (already enriched, pipeline: ${s.pipelineCount || 0}) — will produce 0 new leads`;
    } else if (s.enriched) {
      status = `Partially enriched (pipeline: ${s.pipelineCount || 0}) — may still produce some leads`;
    }
    return `#${i+1}: ${s.fullName} | ${s.currentTitle || 'N/A'} @ ${s.currentCompany || 'N/A'} | Followers: ${s.followerCount || 0} | Relevance: ${s.relevanceScore || 0} (${s.relevanceTier || 'unscored'}) | ${status}`;
  });

  const systemData = `\n\nCURRENT SYSTEM DATA:\nSeeds (${seeds.length} total, newest first):\n${seedLines.join('\n')}${seeds.length > 25 ? `\n...and ${seeds.length - 25} more` : ''}\n\nPipeline: ${pipelineSummary(pipeline)}`;

  const messages = [
    { role: 'system', content: SYSTEM_PROMPT + systemData },
    ...history,
    { role: 'user', content: userMessage }
  ];

  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    temperature: 0.3,
    messages
  });

  const raw = response.choices[0].message.content.trim();

  // Try direct JSON parse first
  try {
    const parsed = JSON.parse(raw);
    if (parsed.action) return parsed;
  } catch {}

  // Fallback: try to extract JSON from the text (AI sometimes wraps it in text)
  const jsonMatch = raw.match(/\{[^{}]*"action"\s*:\s*"[^"]+?"[^{}]*\}/);
  if (jsonMatch) {
    try {
      const parsed = JSON.parse(jsonMatch[0]);
      if (parsed.action && parsed.action !== 'chat') return parsed;
    } catch {}
  }

  // Last resort: return as chat, but clean any JSON from the reply
  const cleanReply = raw.replace(/\{[^{}]*"action"[^{}]*\}/g, '').trim().slice(0, 300);
  return { action: 'chat', reply: cleanReply || "On it! What exactly do you need?" };
}

// ─── ENRICHMENT RUNNER (with observability) ─────────────────────────────────

async function runEnrichment(msg, seed, seedNum, mode) {
  const modeLabel = mode === 'similar' ? 'Similar Profiles' : 'Intent Pipeline';
  const threadName = mode === 'similar'
    ? `Similar: ${seed.fullName}`
    : `Intent: ${seed.fullName}`;

  // 1. Send status message
  const statusMsg = await msg.reply(`Starting **${modeLabel}** for **${seed.fullName}** (#${seedNum})...`);

  // 2. Create thread for live logs
  let thread = null;
  let streamer = null;
  try {
    thread = await statusMsg.startThread({
      name: threadName,
      autoArchiveDuration: 60
    });

    // Opening message in thread
    const startEmbed = new EmbedBuilder()
      .setTitle(`${modeLabel}: ${seed.fullName}`)
      .setColor(0x2563eb)
      .setDescription(
        mode === 'similar'
          ? 'Searching for similar profiles on LinkedIn...\nLive logs will appear below.'
          : 'Scraping posts → Finding engagers → Scoring with AI → Building pipeline...\nLive logs will appear below.'
      )
      .setTimestamp();
    await thread.send({ embeds: [startEmbed] });

    // 3. Start log streaming
    streamer = new LogStreamer(thread);
    await streamer.start();
  } catch (e) {
    console.error('Thread/streamer setup error:', e.message);
    // Continue without thread if it fails
  }

  // 4. Run the actual enrichment
  let result = {};
  try {
    const { data } = await axios.post(
      `${API}/seeds/${seed._id}/enrich/${mode}`,
      {},
      { timeout: 600000 } // 10 min timeout
    );
    result = data;
  } catch (err) {
    result = { success: false, error: err.response?.data?.error || err.message };
  }

  // 5. Stop log streaming and get metrics
  let metrics = { duration: '0', logCount: 0, errorCount: 0 };
  if (streamer) {
    metrics = await streamer.stop();
  }

  // 6. Update status message
  if (result.success) {
    if (mode === 'similar') {
      const msg = result.added > 0
        ? `**${result.added}** added, ${result.irrelevant || 0} irrelevant, ${result.skipped || 0} skipped.`
        : 'No new similar profiles found. This seed may already be fully expanded.';
      await statusMsg.edit(`**${modeLabel}** for **${seed.fullName}**: ${msg} (${metrics.duration}s)`);
    } else {
      if (result.added === 0 && (result.rejected || 0) === 0 && parseFloat(metrics.duration) < 5) {
        await statusMsg.edit(
          `**${seed.fullName}** is fully depleted — all posts and activity already processed. ` +
          `Try running **similar** on this seed first to get fresh un-enriched seeds, then run intent on those.`
        );
      } else {
        const seedMsg = result.autoSeeded ? `, ${result.autoSeeded} auto-seeded` : '';
        await statusMsg.edit(
          `**${modeLabel}** for **${seed.fullName}**: ` +
          `**${result.added}** leads added, ${result.rejected} rejected${seedMsg}. (${metrics.duration}s)`
        );
      }
    }
  } else {
    await statusMsg.edit(`**${modeLabel}** for **${seed.fullName}** failed: ${result.error || 'Unknown error'}`);
  }

  // Track new leads added for "export new" requests
  if (result.success && result.added > 0 && mode === 'intent') {
    lastEnrichment.set(msg.channel.id, {
      count: result.added,
      seedName: seed.fullName,
      timestamp: Date.now()
    });
  }

  // 7. Post summary embed in thread
  if (thread) {
    try {
      await thread.send({ embeds: [buildSummaryEmbed(modeLabel, seed.fullName, result, metrics)] });
    } catch {}
  }

  return result;
}

// ─── EXPORT HELPER (TSV for copy-paste + CSV file) ──────────────────────────

async function sendLeadsExport(msg, leads, title) {
  const headers = ['#', 'LinkedIn URL', 'Name', 'Title', 'Company', 'Location', 'Score', 'Tier'];
  const rows = leads.map((l, i) => [
    i + 1,
    l.linkedinUrl || '',
    l.fullName || '',
    l.currentTitle || l.headline || '',
    l.currentCompany || '',
    l.location || '',
    l.compositeScore || 0,
    l.intentTier || ''
  ]);

  const csv = [headers, ...rows]
    .map(row => row.map(cell => '"' + String(cell).replace(/"/g, '""') + '"').join(','))
    .join('\n');
  const buffer = Buffer.from(csv, 'utf-8');
  const filename = `leads_${leads.length}_${new Date().toISOString().slice(0, 10)}.csv`;

  await msg.reply({
    content: `**${title}** — ${leads.length} leads:`,
    files: [{ attachment: buffer, name: filename }]
  });
}

// ─── ACTION HANDLERS ────────────────────────────────────────────────────────

const actions = {
  async chat(msg, params) {
    await msg.reply(params.reply || "Yo! What do you need?");
  },

  async seeds(msg, params, seedsData) {
    const page = (params.page || 1) - 1;
    await msg.reply({ embeds: [buildSeedEmbed(seedsData, page)] });
  },

  async seeds_sorted(msg, params, seedsData) {
    const sort = params.sort || 'followers';
    const order = params.order || 'desc';
    const count = params.count || 10;

    const sorted = [...seedsData].sort((a, b) => {
      const aVal = sort === 'followers' ? (a.followerCount || 0) : (a.relevanceScore || 0);
      const bVal = sort === 'followers' ? (b.followerCount || 0) : (b.relevanceScore || 0);
      return order === 'desc' ? bVal - aVal : aVal - bVal;
    }).slice(0, count);

    const title = `Seeds — Top ${sorted.length} by ${sort === 'followers' ? 'Followers' : 'Relevance'}`;
    await msg.reply({ embeds: [buildSeedEmbed(sorted, 0, count, title)] });
  },

  async add(msg, params) {
    let url = params.url;
    if (!url || !url.includes('linkedin.com')) {
      return msg.reply('Need a LinkedIn profile URL to add.');
    }
    // Ensure URL has https://
    if (!url.startsWith('http')) url = 'https://www.' + url.replace(/^www\./, '');

    const statusMsg = await msg.reply('Scraping profile...');
    try {
      const { data } = await axios.post(`${API}/seeds`, { linkedinUrl: url });
      if (!data.success) return statusMsg.edit('Failed: ' + (data.error || 'Unknown error'));
      const s = data.seed;
      const name = s.fullName || 'Profile';
      const link = s.linkedinUrl || url;
      const embed = new EmbedBuilder()
        .setTitle('Seed Added')
        .setColor(0x16a34a)
        .setDescription(`**[${name}](${link})**\n${s.currentTitle || 'N/A'} @ ${s.currentCompany || 'N/A'}\nRelevance: **${s.relevanceScore}** (${s.relevanceTier})`)
        .setThumbnail(s.profilePicture || null);
      await statusMsg.edit({ content: '', embeds: [embed] });
    } catch (err) {
      await statusMsg.edit('Error: ' + (err.response?.data?.error || err.message));
    }
  },

  async similar(msg, params, seedsData) {
    const num = params.number;
    if (!num) return msg.reply('Which seed number? Like "find similar for seed 3".');
    const seed = seedsData[num - 1];
    if (!seed) return msg.reply(`Seed #${num} doesn't exist. Got ${seedsData.length} seeds total.`);
    await runEnrichment(msg, seed, num, 'similar');
  },

  async intent(msg, params, seedsData) {
    const num = params.number;
    if (!num) return msg.reply('Which seed number? Like "run intent on seed 1".');
    const seed = seedsData[num - 1];
    if (!seed) return msg.reply(`Seed #${num} doesn't exist. Got ${seedsData.length} seeds total.`);
    await runEnrichment(msg, seed, num, 'intent');
  },

  async enrich(msg, params, seedsData) {
    const num = params.number;
    if (!num) return msg.reply('Which seed number to enrich?');
    const seed = seedsData[num - 1];
    if (!seed) return msg.reply(`Seed #${num} doesn't exist.`);
    await msg.reply(
      `For **${seed.fullName}** (#${num}):\n` +
      `**Similar** — find similar people, add as seeds\n` +
      `**Intent** — scrape posts, score engagers, build pipeline\n\n` +
      `Just say "similar ${num}" or "intent ${num}".`
    );
  },

  async stop(msg) {
    try {
      await axios.post(`${API}/stop`);
      await msg.reply('Stop signal sent. Current operation will wrap up shortly.');
    } catch (err) {
      await msg.reply('Error: ' + err.message);
    }
  },

  async pipeline(msg, params, _, pipelineData) {
    const page = (params.page || 1) - 1;
    await msg.reply({ embeds: [buildPipelineEmbed(pipelineData, page)] });
  },

  async pipeline_sorted(msg, params, _, pipelineData) {
    const sort = params.sort || 'score';
    const order = params.order || 'desc';
    const count = params.count || 10;

    const sorted = [...pipelineData].sort((a, b) => {
      return order === 'desc'
        ? (b.compositeScore || 0) - (a.compositeScore || 0)
        : (a.compositeScore || 0) - (b.compositeScore || 0);
    }).slice(0, count);

    const title = `Pipeline — Top ${sorted.length} by Score`;
    await msg.reply({ embeds: [buildPipelineEmbed(sorted, 0, count, title)] });
  },

  async stats(msg, _, seedsData, pipelineData) {
    const tiers = { high: 0, moderate: 0, low: 0 };
    pipelineData.forEach(l => { if (tiers[l.intentTier] !== undefined) tiers[l.intentTier]++; });
    const enriched = seedsData.filter(s => s.enriched);
    const totalPipelineFromSeeds = enriched.reduce((sum, s) => sum + (s.pipelineCount || 0), 0);

    const embed = new EmbedBuilder()
      .setTitle('Outbound Stats')
      .setColor(0x2563eb)
      .addFields(
        { name: 'Seeds', value: String(seedsData.length), inline: true },
        { name: 'Pipeline', value: String(pipelineData.length), inline: true },
        { name: 'Enriched', value: `${enriched.length} seeds`, inline: true },
        { name: 'High Intent', value: String(tiers.high), inline: true },
        { name: 'Moderate', value: String(tiers.moderate), inline: true },
        { name: 'Low Intent', value: String(tiers.low), inline: true }
      );
    await msg.reply({ embeds: [embed] });
  },

  async delete_seed(msg, params, seedsData) {
    const num = params.number;
    if (!num) return msg.reply('Which seed number to delete?');
    const seed = seedsData[num - 1];
    if (!seed) return msg.reply(`Seed #${num} not found.`);
    try {
      await axios.delete(`${API}/seeds/${seed._id}`);
      await msg.reply(`Deleted seed: **${seed.fullName}**`);
    } catch (err) {
      await msg.reply('Error: ' + (err.response?.data?.error || err.message));
    }
  },

  async delete_pipeline(msg, params, _, pipelineData) {
    const num = params.number;
    if (!num) return msg.reply('Which pipeline lead to delete?');
    const lead = pipelineData[num - 1];
    if (!lead) return msg.reply(`Pipeline lead #${num} not found.`);
    try {
      await axios.delete(`${API}/pipeline/${lead._id}`);
      await msg.reply(`Removed from pipeline: **${lead.fullName}**`);
    } catch (err) {
      await msg.reply('Error: ' + (err.response?.data?.error || err.message));
    }
  },

  async export_new(msg, params, _, pipelineData) {
    const enrichInfo = lastEnrichment.get(msg.channel.id);
    if (!enrichInfo) return msg.reply("No recent enrichment to export from. Run intent on a seed first.");

    // Get the newest leads (they're sorted newest-first from API)
    const newLeads = pipelineData.slice(0, enrichInfo.count);
    if (!newLeads.length) return msg.reply("No new leads found.");

    await sendLeadsExport(msg, newLeads, `New leads from ${enrichInfo.seedName}`);
  },

  async export_recent(msg, params, _, pipelineData) {
    const count = params.count || 10;
    const leads = pipelineData.slice(0, count);
    if (!leads.length) return msg.reply("Pipeline is empty.");

    await sendLeadsExport(msg, leads, `Last ${leads.length} leads`);
  },

  async export(msg, params, _, pipelineData) {
    if (!pipelineData.length) return msg.reply('Pipeline is empty, nothing to export.');

    const count = params.count || pipelineData.length;
    const leads = pipelineData.slice(0, count);

    const headers = ['#', 'LinkedIn URL', 'Name', 'Title', 'Company', 'Location', 'Score', 'Tier'];
    const rows = leads.map((l, i) => [
      i + 1, l.linkedinUrl || '', l.fullName || '', l.currentTitle || '',
      l.currentCompany || '', l.location || '', l.compositeScore || 0, l.intentTier || ''
    ]);

    const csv = [headers, ...rows]
      .map(row => row.map(cell => '"' + String(cell).replace(/"/g, '""') + '"').join(','))
      .join('\n');

    const buffer = Buffer.from(csv, 'utf-8');
    const filename = `pipeline_${leads.length}_${new Date().toISOString().slice(0, 10)}.csv`;

    await msg.reply({
      content: `Exported **${leads.length}** leads:`,
      files: [{ attachment: buffer, name: filename }]
    });
  }
};

// ─── MESSAGE HANDLER ─────────────────────────────────────────────────────────

client.on('messageCreate', async (msg) => {
  if (msg.author.bot) return;
  if (msg.channel.id !== ALLOWED_CHANNEL_ID) return;
  const content = msg.content.trim();
  if (!content) return;

  try {
    const [seeds, pipeline] = await Promise.all([fetchSeeds(), fetchPipeline()]);
    const parsed = await askAI(msg.channel.id, content, seeds, pipeline);

    addToHistory(msg.channel.id, 'user', content);

    const action = parsed.action;
    if (actions[action]) {
      await actions[action](msg, parsed, seeds, pipeline);
      // Store natural language summaries in history, not technical labels
      let summary = parsed.reply || '';
      if (action === 'intent') summary = `Ran intent pipeline on seed #${parsed.number}.`;
      else if (action === 'similar') summary = `Ran similar profiles on seed #${parsed.number}.`;
      else if (action === 'add') summary = `Added ${parsed.url} as a seed.`;
      else if (action === 'seeds') summary = 'Showed the seed list.';
      else if (action === 'pipeline') summary = 'Showed the pipeline.';
      else if (action === 'stats') summary = 'Showed stats.';
      else if (action === 'stop') summary = 'Sent stop signal.';
      else if (action === 'export' || action === 'export_new' || action === 'export_recent') summary = 'Exported leads as CSV.';
      else if (action === 'delete_seed') summary = `Deleted seed #${parsed.number}.`;
      else if (action === 'delete_pipeline') summary = `Deleted pipeline lead #${parsed.number}.`;
      else if (!summary) summary = `Completed ${action}.`;
      addToHistory(msg.channel.id, 'assistant', summary);
    } else {
      await actions.chat(msg, parsed);
      addToHistory(msg.channel.id, 'assistant', parsed.reply || 'Responded.');
    }
  } catch (err) {
    console.error('Handler error:', err);
    await msg.reply('Something broke. Make sure the server is running on localhost:3000.');
  }
});

// ─── STARTUP ─────────────────────────────────────────────────────────────────

client.once('ready', () => {
  console.log(`Bot online: ${client.user.tag}`);
  console.log(`Servers: ${client.guilds.cache.size}`);
});

client.login(process.env.DISCORD_BOT_TOKEN).catch(err => {
  console.error('Failed to login:', err.message);
  process.exit(1);
});
