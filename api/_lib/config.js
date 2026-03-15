const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

function getRequiredEnv(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing env: ${name}`);
  }
  return value;
}

function isProd() {
  return process.env.NODE_ENV === 'production';
}

module.exports = {
  getRequiredEnv,
  isProd,
  JWT_EXPIRES_IN
};
