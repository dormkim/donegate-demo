// PLAT-33525: return 429 after 100 requests per minute per token.
const LIMIT = 100;
const WINDOW_MS = 60_000;
const hits = new Map();

export function checkRateLimit(token, now = Date.now()) {
  const recent = (hits.get(token) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(token, recent);
  return recent.length > LIMIT ? 429 : 200;
}
