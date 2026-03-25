const { sql } = require('./db');

function toSnake(k) { return k.replace(/([A-Z])/g, '_$1').toLowerCase(); }

function serializeVal(k, v) {
  const col = toSnake(k);
  if (col === 'signals' || col === 'icp_match' || col === 'raw_data') return JSON.stringify(v);
  if (typeof v === 'object' && v !== null && !(v instanceof Date)) return JSON.stringify(v);
  return v;
}

function deserialize(row) {
  if (!row) return null;
  return {
    ...row,
    _id: row.id,
    linkedinUrl:          row.linkedin_url,
    publicIdentifier:     row.public_identifier,
    firstName:            row.first_name,
    lastName:             row.last_name,
    fullName:             row.full_name,
    profilePicture:       row.profile_picture,
    connectionCount:      row.connection_count,
    currentCompany:       row.current_company,
    currentTitle:         row.current_title,
    seedSource:           row.seed_source,
    campaignId:           row.campaign_id,
    compositeScore:       row.composite_score,
    intentTier:           row.intent_tier,
    icpMatch:             typeof row.icp_match === 'string' ? JSON.parse(row.icp_match || '{}') : (row.icp_match || {}),
    signals:              typeof row.signals === 'string' ? JSON.parse(row.signals || '[]') : (row.signals || []),
    personalizationNotes: row.personalization_notes,
    recommendedAngle:     row.recommended_angle,
    engagementType:       row.engagement_type,
    engagementContext:    row.engagement_context,
    intentSource:         row.intent_source,
    seedSourceName:       row.seed_source_name,
    lastScrapedAt:        row.last_scraped_at,
    rawData:              row.raw_data,
    createdAt:            row.created_at
  };
}

class Query {
  constructor(promise) { this._p = promise; }
  sort(_opts) { return this; }
  then(res, rej) { return this._p.then(res, rej); }
  catch(rej) { return this._p.catch(rej); }
}

const Pipeline = {
  find(where = {}) {
    const promise = (async () => {
      const keys = Object.keys(where);
      let rows;
      if (!keys.length) {
        rows = await sql`SELECT * FROM leads ORDER BY composite_score DESC, created_at DESC`;
      } else {
        const col = toSnake(keys[0]);
        const val = where[keys[0]];
        rows = await sql.query(`SELECT * FROM leads WHERE "${col}" = $1 ORDER BY composite_score DESC, created_at DESC`, [val]);
      }
      return rows.map(deserialize);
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
        rows = await sql.query(`SELECT * FROM leads WHERE "${col}" = $1 LIMIT 1`, [val]);
      } else {
        const col0 = toSnake(Object.keys(conds[0])[0]); const val0 = Object.values(conds[0])[0];
        const col1 = toSnake(Object.keys(conds[1])[0]); const val1 = Object.values(conds[1])[0];
        rows = await sql.query(`SELECT * FROM leads WHERE "${col0}" = $1 OR "${col1}" = $2 LIMIT 1`, [val0, val1]);
      }
    } else {
      const col = toSnake(keys[0]);
      const val = where[keys[0]];
      rows = await sql.query(`SELECT * FROM leads WHERE "${col}" = $1 LIMIT 1`, [val]);
    }
    return rows[0] ? deserialize(rows[0]) : null;
  },

  async findById(id) {
    const rows = await sql`SELECT * FROM leads WHERE id = ${parseInt(id)} LIMIT 1`;
    return rows[0] ? deserialize(rows[0]) : null;
  },

  async create(data) {
    const rows = await sql`
      INSERT INTO leads (
        seed_source, campaign_id, source, linkedin_url, public_identifier,
        first_name, last_name, full_name, headline, summary, location,
        profile_picture, connection_count, current_company, current_title,
        signals, composite_score, intent_tier, icp_match,
        personalization_notes, recommended_angle,
        engagement_type, engagement_context, intent_source, seed_source_name,
        last_scraped_at, raw_data
      ) VALUES (
        ${data.seedSource || ''}, ${data.campaignId || null},
        ${data.source || 'intent'}, ${data.linkedinUrl || null},
        ${data.publicIdentifier || null}, ${data.firstName || null},
        ${data.lastName || null}, ${data.fullName || null},
        ${data.headline || null}, ${data.summary || null},
        ${data.location || null}, ${data.profilePicture || null},
        ${data.connectionCount || null}, ${data.currentCompany || null},
        ${data.currentTitle || null}, ${JSON.stringify(data.signals || [])},
        ${data.compositeScore || 0}, ${data.intentTier || 'low'},
        ${JSON.stringify(data.icpMatch || {})},
        ${data.personalizationNotes || null}, ${data.recommendedAngle || null},
        ${data.engagementType || ''}, ${data.engagementContext || ''},
        ${data.intentSource || ''}, ${data.seedSourceName || ''},
        ${data.lastScrapedAt || new Date()},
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
    await sql.query(`UPDATE leads SET ${setStr} WHERE "${whereCol}" = $${entries.length + 1}`, [...vals, whereVal]);
  },

  async findByIdAndUpdate(id, data) {
    const fields = data.$set || data;
    const entries = Object.entries(fields).filter(([k]) => !['_id', 'id'].includes(k));
    if (!entries.length) return null;
    const setStr = entries.map(([k], i) => `"${toSnake(k)}" = $${i + 1}`).join(', ');
    const vals = entries.map(([k, v]) => serializeVal(k, v));
    const rows = await sql.query(
      `UPDATE leads SET ${setStr} WHERE id = $${entries.length + 1} RETURNING *`,
      [...vals, parseInt(id)]
    );
    return rows[0] ? deserialize(rows[0]) : null;
  },

  async findByIdAndDelete(id) {
    await sql`DELETE FROM leads WHERE id = ${parseInt(id)}`;
  },

  async countDocuments(where = {}) {
    const keys = Object.keys(where);
    if (!keys.length) {
      const rows = await sql`SELECT COUNT(*) FROM leads`;
      return parseInt(rows[0].count);
    }
    const col = toSnake(keys[0]);
    const val = where[keys[0]];
    const rows = await sql.query(`SELECT COUNT(*) FROM leads WHERE "${col}" = $1`, [val]);
    return parseInt(rows[0].count);
  }
};

module.exports = Pipeline;
