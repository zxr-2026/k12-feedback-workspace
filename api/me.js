const { json, methodNotAllowed } = require('./_lib/http');
const { readToken, verify } = require('./_lib/session');
const { findById } = require('./_lib/users');

module.exports = async function handler(req, res) {
  if (req.method !== 'GET') {
    return methodNotAllowed(res, 'GET');
  }

  try {
    const token = readToken(req);
    if (!token) return json(res, 401, { message: '未登录' });

    const payload = verify(token);
    const result = await findById(payload.uid);
    if (result.rowCount === 0) return json(res, 401, { message: '登录状态失效' });

    const user = result.rows[0];
    if (user.status !== 'active') return json(res, 403, { message: '账号不可用' });

    return json(res, 200, {
      user: {
        id: user.id,
        account: user.account,
        role: user.role,
        createdAt: user.created_at,
        lastLoginAt: user.last_login_at
      }
    });
  } catch (error) {
    return json(res, 401, { message: '登录状态失效，请重新登录' });
  }
};
