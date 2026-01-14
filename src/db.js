const { Pool } = require('pg');
const url = process.env.DATABASE_URL;

const pool = new Pool({
  connectionString: url || undefined,
  host: process.env.PGHOST || undefined,
  port: process.env.PGPORT ? parseInt(process.env.PGPORT) : undefined,
  user: process.env.PGUSER || undefined,
  password: process.env.PGPASSWORD || undefined,
  database: process.env.PGDATABASE || undefined,
});

module.exports = {
  query: (text, params) => pool.query(text, params),
  pool,
};
