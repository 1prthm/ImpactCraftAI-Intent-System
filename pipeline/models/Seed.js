const { sql } = require('./db');

// ─── Helpers ────────────────────────────────────────────────────────────────

function toSnake(k) { return k.replace(/([A-Z])/g, '_$1').toLowerCase(); }

function serializeVal(k, v) {
  const col = toSnake(k);
  if (col === 'raw_data' || (typeof v === 'object' && v !== null && !(v instanceof Date))) return JSON.stringify(v);
  return v;
}

function deserialize(row) {
  if (!row) return null;
  return {
    ...row,
    _id: row.id,
    linkedinUrl:      row.linkedin_url,
    publicIdentifier: row.public_identifier,
    firstName:        row.first_name,
    lastName:         row.last_name,
    fullName:         row.full_name,
    profilePicture:   row.profile_picture,
    connectionCount:  row.connection_count,
    followerCount:    row.follower_count,
    currentCompany:   row.current_company,
    currentTitle:     row.current_title,
    campaignId:       row.campaign_id,
    addedFrom:        row.added_from,
    relevanceScore:   row.relevance_score,
    relevanceTier:    row.relevance_tier,
    relevanceDetails: row.relevance_details,
    enrichedAt:       row.enriched_at,
    pipelineCount:    row.pipeline_count,
    similarPage:      row.similar_page,
    activityScraped:  row.activity_scraped,
    lastScrapedAt:    row.last_scraped_at,
    rawData:          row.raw_data,
    createdAt:        row.created_at
  };
}

// Thenable query wrapper — allows .sort() chaining
class Query {
  constructor(promise) { this._p = promise; }
  sort(_opts) { return this; }
  then(res, rej) { return this._p.then(res, rej); }
  catch(rej) { return this._p.catch(rej); }
}

// ─── Model ──────────────────────────────────────────────────────────────────

const Seed = {
  find(where = {}, projection = null) {
    const promise = (async () => {
      let rows;
      const keys = Object.keys(where);
      if (!keys.length) {
        rows = await sql`SELECT * FROM seeds ORDER BY created_at DESC`;
      } else if (keys[0] === '$or') {
        const conds = where.$or.filter(c => Object.keys(c).length);
        if (!conds.length) {
          rows = await sql`SELECT * FROM seeds ORDER BY created_at DESC`;
        } else if (conds.length === 1) {
          const col = toSnake(Object.keys(conds[0])[0]);
          const val = Object.values(conds[0])[0];
          rows = await sql.query(`SELECT * FROM seeds WHERE "${col}" = $1 ORDER BY created_at DESC`, [val]);
        } else {
          const col0 = toSnake(Object.keys(conds[0])[0]); const val0 = Object.values(conds[0])[0];
          const col1 = toSnake(Object.keys(conds[1])[0]); const val1 = Object.values(conds[1])[0];
          rows = await sql.query(`SELECT * FROM seeds WHERE "${col0}" = $1 OR "${col1}" = $2 ORDER BY created_at DESC`, [val0, val1]);
        }
      } else {
        const col = toSnake(keys[0]);
        const val = where[keys[0]];
        rows = await sql.query(`SELECT * FROM seeds WHERE "${col}" = $1 ORDER BY created_at DESC`, [val]);
      }
      const result = rows.map(deserialize);
      if (projection && typeof projection === 'object') {
        const fields = Object.keys(projection);
        return result.map(r => {
          const obj = { _id: r._id, id: r.id };
          fields.forEach(f => { if (r[f] !== undefined) obj[f] = r[f]; });
          return obj;
        });
      }
      return result;
    })();
    return new Query(promise);
  },

  async findOne(where) {
    const keys = Object.keys(where);
    let rows;
    if (keys[0] === '$or') {
      const conds = where.$or.filter(c => Object.keys(c).length);
      if (!conds.length) return null;
      if (conds.length === 1) {
        const col = toSnake(Object.keys(conds[0])[0]);
        const val = Object.values(conds[0])[0];
        rows = await sql.query(`SELECT * FROM seeds WHERE "${col}" = $1 LIMIT 1`, [val]);
      } else {
        const col0 = toSnake(Object.keys(conds[0])[0]); const val0 = Object.values(conds[0])[0];
        const col1 = toSnake(Object.keys(conds[1])[0]); const val1 = Object.values(conds[1])[0];
        rows = await sql.query(`SELECT * FROM seeds WHERE "${col0}" = $1 OR "${col1}" = $2 LIMIT 1`, [val0, val1]);
      }
    } else {
      const col = toSnake(keys[0]);
      const val = where[keys[0]];
      rows = await sql.query(`SELECT * FROM seeds WHERE "${col}" = $1 LIMIT 1`, [val]);
    }
    return rows[0] ? deserialize(rows[0]) : null;
  },

  async findById(id) {
    const rows = await sql`SELECT * FROM seeds WHERE id = ${parseInt(id)} LIMIT 1`;
    return rows[0] ? deserialize(rows[0]) : null;
  },

  async create(data) {
    const rows = await sql`
      INSERT INTO seeds (
        linkedin_url, public_identifier, first_name, last_name, full_name,
        headline, summary, location, profile_picture, connection_count,
        follower_count, current_company, current_title, campaign_id,
        added_from, relevance_score, relevance_tier, relevance_details,
        enriched, enriched_at, pipeline_count, similar_page,
        activity_scraped, last_scraped_at, raw_data
      ) VALUES (
        ${data.linkedinUrl || null}, ${data.publicIdentifier || null},
        ${data.firstName || null}, ${data.lastName || null}, ${data.fullName || null},
        ${data.headline || null}, ${data.summary || null}, ${data.location || null},
        ${data.profilePicture || null}, ${data.connectionCount || null},
        ${data.followerCount || null}, ${data.currentCompany || null},
        ${data.currentTitle || null}, ${data.campaignId || null},
        ${data.addedFrom || null}, ${data.relevanceScore || 0},
        ${data.relevanceTier || 'unscored'}, ${data.relevanceDetails || null},
        ${data.enriched || false}, ${data.enrichedAt || null},
        ${data.pipelineCount || 0}, ${data.similarPage || 0},
        ${data.activityScraped || false}, ${data.lastScrapedAt || new Date()},
        ${data.rawData ? JSON.stringify(data.rawData) : null}
      )
      ON CONFLICT (linkedin_url) DO NOTHING
      RETURNING *
    `;
    return rows[0] ? deserialize(rows[0]) : null;
  },

  async updateOne(where, update) {
    const whereKey = Object.keys(where)[0];
    const whereCol = toSnake(whereKey);
    const whereVal = where[whereKey];
    const fields = update.$set || update;
    const entries = Object.entries(fields).filter(([k]) => !['_id', 'id'].includes(k));
    if (!entries.length) return;
    const setStr = entries.map(([k], i) => `"${toSnake(k)}" = $${i + 1}`).join(', ');
    const vals = entries.map(([k, v]) => serializeVal(k, v));
    await sql.query(`UPDATE seeds SET ${setStr} WHERE "${whereCol}" = $${entries.length + 1}`, [...vals, whereVal]);
  },

  async findByIdAndUpdate(id, data) {
    const fields = data.$set || data;
    const entries = Object.entries(fields).filter(([k]) => !['_id', 'id'].includes(k));
    if (!entries.length) return null;
    const setStr = entries.map(([k], i) => `"${toSnake(k)}" = $${i + 1}`).join(', ');
    const vals = entries.map(([k, v]) => serializeVal(k, v));
    const rows = await sql.query(
      `UPDATE seeds SET ${setStr} WHERE id = $${entries.length + 1} RETURNING *`,
      [...vals, parseInt(id)]
    );
    return rows[0] ? deserialize(rows[0]) : null;
  },

  async findByIdAndDelete(id) {
    await sql`DELETE FROM seeds WHERE id = ${parseInt(id)}`;
  },

  async countDocuments(where = {}) {
    const keys = Object.keys(where);
    if (!keys.length) {
      const rows = await sql`SELECT COUNT(*) FROM seeds`;
      return parseInt(rows[0].count);
    }
    const col = toSnake(keys[0]);
    const val = where[keys[0]];
    const rows = await sql.query(`SELECT COUNT(*) FROM seeds WHERE "${col}" = $1`, [val]);
    return parseInt(rows[0].count);
  }
};

module.exports = Seed;
