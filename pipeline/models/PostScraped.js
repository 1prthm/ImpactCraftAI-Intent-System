const { sql } = require('./db');

function toSnake(k) { return k.replace(/([A-Z])/g, '_$1').toLowerCase(); }

function deserialize(row) {
  if (!row) return null;
  return {
    ...row,
    _id: row.id,
    postUrn:         row.post_urn,
    postLink:        row.post_link,
    postText:        row.post_text,
    seedSource:      row.seed_source,
    reactionsUrn:    row.reactions_urn,
    commentsUrn:     row.comments_urn,
    engagersScraped: row.engagers_scraped,
    scrapedAt:       row.scraped_at,
    engagerCount:    row.engager_count,
    reactionCount:   row.reaction_count,
    commentCount:    row.comment_count
  };
}

const PostScraped = {
  async find(where = {}) {
    const keys = Object.keys(where);
    let rows;
    if (!keys.length) {
      rows = await sql`SELECT * FROM posts_scraped ORDER BY scraped_at DESC`;
    } else {
      const col = toSnake(keys[0]);
      const val = where[keys[0]];
      rows = await sql.query(`SELECT * FROM posts_scraped WHERE "${col}" = $1 ORDER BY scraped_at DESC`, [val]);
    }
    return rows.map(deserialize);
  },

  async findOne(where) {
    const keys = Object.keys(where);
    const col = toSnake(keys[0]);
    const val = where[keys[0]];
    const rows = await sql.query(`SELECT * FROM posts_scraped WHERE "${col}" = $1 LIMIT 1`, [val]);
    return rows[0] ? deserialize(rows[0]) : null;
  },

  async create(data) {
    const rows = await sql`
      INSERT INTO posts_scraped (
        post_urn, post_link, post_text, seed_source,
        reactions_urn, comments_urn, engagers_scraped,
        engager_count, reaction_count, comment_count
      ) VALUES (
        ${data.postUrn || null}, ${data.postLink || null},
        ${data.postText || null}, ${data.seedSource || null},
        ${data.reactionsUrn || null}, ${data.commentsUrn || null},
        ${data.engagersScraped || false},
        ${data.engagerCount || 0}, ${data.reactionCount || 0}, ${data.commentCount || 0}
      )
      ON CONFLICT (post_urn) DO NOTHING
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
    const vals = entries.map(([, v]) => v);
    await sql.query(`UPDATE posts_scraped SET ${setStr} WHERE "${whereCol}" = $${entries.length + 1}`, [...vals, whereVal]);
  },

  async findByIdAndUpdate(id, data) {
    const fields = data.$set || data;
    const entries = Object.entries(fields).filter(([k]) => !['_id', 'id'].includes(k));
    if (!entries.length) return null;
    const setStr = entries.map(([k], i) => `"${toSnake(k)}" = $${i + 1}`).join(', ');
    const vals = entries.map(([, v]) => v);
    const rows = await sql.query(
      `UPDATE posts_scraped SET ${setStr} WHERE id = $${entries.length + 1} RETURNING *`,
      [...vals, parseInt(id)]
    );
    return rows[0] ? deserialize(rows[0]) : null;
  },

  // upsert: INSERT ... ON CONFLICT (post_urn) DO UPDATE SET ...
  async findOneAndUpdate(where, data, opts = {}) {
    const postUrn = where.postUrn || data.postUrn;
    if (!postUrn) return null;
    const fields = data.$set || data;
    const rows = await sql`
      INSERT INTO posts_scraped (
        post_urn, post_link, post_text, seed_source,
        reactions_urn, comments_urn, engagers_scraped,
        engager_count, reaction_count, comment_count
      ) VALUES (
        ${fields.postUrn || postUrn}, ${fields.postLink || null},
        ${fields.postText || null}, ${fields.seedSource || null},
        ${fields.reactionsUrn || null}, ${fields.commentsUrn || null},
        ${fields.engagersScraped || false},
        ${fields.engagerCount || 0}, ${fields.reactionCount || 0}, ${fields.commentCount || 0}
      )
      ON CONFLICT (post_urn) DO UPDATE SET
        post_link        = EXCLUDED.post_link,
        post_text        = EXCLUDED.post_text,
        seed_source      = EXCLUDED.seed_source,
        reactions_urn    = EXCLUDED.reactions_urn,
        comments_urn     = EXCLUDED.comments_urn,
        engagers_scraped = EXCLUDED.engagers_scraped,
        engager_count    = EXCLUDED.engager_count,
        reaction_count   = EXCLUDED.reaction_count,
        comment_count    = EXCLUDED.comment_count
      RETURNING *
    `;
    return rows[0] ? deserialize(rows[0]) : null;
  }
};

module.exports = PostScraped;
