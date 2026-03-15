const jwt = require('jsonwebtoken');
const { parse, serialize } = require('cookie');
const { getRequiredEnv, isProd, JWT_EXPIRES_IN } = require('./config');

const COOKIE_NAME = 'fb_token';
const JWT_SECRET = getRequiredEnv('JWT_SECRET');

function sign(user) {
  return jwt.sign(
    {
      uid: user.id,
      account: user.account,
      role: user.role
    },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN }
  );
}

function verify(token) {
  return jwt.verify(token, JWT_SECRET);
}

function readToken(req) {
  const cookies = parse(req.headers.cookie || '');
  return cookies[COOKIE_NAME] || null;
}

function setAuthCookie(res, token) {
  const cookie = serialize(COOKIE_NAME, token, {
    httpOnly: true,
    secure: isProd(),
    sameSite: 'lax',
    path: '/',
    maxAge: 7 * 24 * 60 * 60
  });
  res.setHeader('Set-Cookie', cookie);
}

function clearAuthCookie(res) {
  const cookie = serialize(COOKIE_NAME, '', {
    httpOnly: true,
    secure: isProd(),
    sameSite: 'lax',
    path: '/',
    maxAge: 0
  });
  res.setHeader('Set-Cookie', cookie);
}

module.exports = {
  COOKIE_NAME,
  sign,
  verify,
  readToken,
  setAuthCookie,
  clearAuthCookie
};
