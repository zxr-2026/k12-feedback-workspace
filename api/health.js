const { json } = require('./_lib/http');

module.exports = async function handler(_req, res) {
  return json(res, 200, { ok: true, time: new Date().toISOString() });
};
