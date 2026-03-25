const { neon } = require('@neondatabase/serverless');

const sql = neon(process.env.DATABASE_URL);

sql`SELECT 1`.then(() => console.log('Connected to Neon PostgreSQL')).catch(err => console.error('Neon DB error:', err.message));

module.exports = { sql };
