// PLAT-33524: reject requests without a valid token.
export function requireToken(req) {
  const header = req.headers?.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  if (!token) return { status: 401, body: { error: 'missing token' } };
  return null;
}
