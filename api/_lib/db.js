const { Pool } = require('pg');
const { getRequiredEnv } = require('./config');

const connectionString = getRequiredEnv('DATABASE_URL');

const pool = new Pool({
  connectionString,
  ssl: { rejectUnauthorized: false }
});

async function query(text, params = []) {
  return pool.query(text, params);
}

module.exports = { query };
