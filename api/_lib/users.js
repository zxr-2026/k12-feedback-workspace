const bcrypt = require('bcryptjs');
const { query } = require('./db');

function normalizeAccount(account) {
  return String(account || '').trim();
}

function validPassword(password) {
  const v = String(password || '');
  return v.length >= 6 && v.length <= 20;
}

async function findByAccount(account) {
  return query(
    `SELECT id, account, password_hash, role, status, created_at, last_login_at
     FROM users
     WHERE lower(account) = lower($1)
     LIMIT 1`,
    [account]
  );
}

async function findById(id) {
  return query(
    `SELECT id, account, role, status, created_at, last_login_at
     FROM users
     WHERE id = $1
     LIMIT 1`,
    [id]
  );
}

async function createUser(account, password) {
  const passwordHash = await bcrypt.hash(password, 10);
  return query(
    `INSERT INTO users (account, password_hash, role, status)
     VALUES ($1, $2, 'teacher', 'active')
     RETURNING id, account, role, status, created_at, last_login_at`,
    [account, passwordHash]
  );
}

async function verifyPassword(input, passwordHash) {
  return bcrypt.compare(input, passwordHash);
}

async function updateLastLogin(id) {
  return query('UPDATE users SET last_login_at = NOW() WHERE id = $1', [id]);
}

module.exports = {
  normalizeAccount,
  validPassword,
  findByAccount,
  findById,
  createUser,
  verifyPassword,
  updateLastLogin
};
