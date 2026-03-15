const { json, methodNotAllowed } = require('./_lib/http');
const {
  normalizeAccount,
  findByAccount,
  verifyPassword,
  updateLastLogin
} = require('./_lib/users');
const { parseJsonBody } = require('./_lib/body');
const { sign, setAuthCookie } = require('./_lib/session');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return methodNotAllowed(res, 'POST');
  }

  try {
    const body = await parseJsonBody(req);
    const account = normalizeAccount(body.account);
    const password = String(body.password || '');

    if (!account || !password) {
      return json(res, 400, { message: '请填写账号和密码' });
    }

    const result = await findByAccount(account);
    if (result.rowCount === 0) {
      return json(res, 401, { message: '账号或密码错误' });
    }

    const user = result.rows[0];
    const ok = await verifyPassword(password, user.password_hash);
    if (!ok) return json(res, 401, { message: '账号或密码错误' });
    if (user.status !== 'active') return json(res, 403, { message: '该账号已被禁用' });

    const token = sign(user);
    setAuthCookie(res, token);
    await updateLastLogin(user.id);

    return json(res, 200, {
      message: '登录成功',
      user: { id: user.id, account: user.account, role: user.role }
    });
  } catch (error) {
    console.error('login error', error);
    return json(res, 500, { message: '登录失败，请稍后重试' });
  }
};
