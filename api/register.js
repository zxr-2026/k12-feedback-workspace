const { json, methodNotAllowed } = require('./_lib/http');
const {
  normalizeAccount,
  validPassword,
  findByAccount,
  createUser
} = require('./_lib/users');
const { parseJsonBody } = require('./_lib/body');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return methodNotAllowed(res, 'POST');
  }

  try {
    const body = await parseJsonBody(req);
    const account = normalizeAccount(body.account);
    const password = String(body.password || '');
    const confirmPassword = String(body.confirmPassword || '');

    if (!account) return json(res, 400, { message: '请输入账号' });
    if (!validPassword(password)) return json(res, 400, { message: '密码长度需为6-20位' });
    if (password !== confirmPassword) return json(res, 400, { message: '两次密码输入不一致' });

    const exists = await findByAccount(account);
    if (exists.rowCount > 0) return json(res, 409, { message: '该账号已存在' });

    await createUser(account, password);
    return json(res, 200, { message: '注册成功' });
  } catch (error) {
    console.error('register error', error);
    return json(res, 500, { message: '注册失败，请稍后重试' });
  }
};
