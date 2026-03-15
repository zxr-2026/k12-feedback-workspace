const { json, methodNotAllowed } = require('./_lib/http');
const { clearAuthCookie } = require('./_lib/session');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return methodNotAllowed(res, 'POST');
  }

  clearAuthCookie(res);
  return json(res, 200, { message: '已退出登录' });
};
