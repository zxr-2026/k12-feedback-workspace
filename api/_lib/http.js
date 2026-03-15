function json(res, status, payload) {
  res.status(status).setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

function methodNotAllowed(res, allow) {
  res.setHeader('Allow', allow);
  return json(res, 405, { message: 'Method Not Allowed' });
}

module.exports = { json, methodNotAllowed };
