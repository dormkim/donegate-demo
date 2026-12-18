// PLAT-33535: API returns 429 after 100 requests per minute (demo data for Done Gate).
const LIMIT = 100;
const WINDOW_MS = 60_000;
const hits = new Map();
export function allow(clientId, now = Date.now()) {
  const recent = (hits.get(clientId) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(clientId, recent);
  return recent.length <= LIMIT ? 200 : 429;
}
