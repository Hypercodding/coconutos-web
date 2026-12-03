import 'server-only';

/**
 * Simple per-IP sliding-window limiter, in memory.
 *
 * NOTE: on Vercel each serverless instance has its own memory, so this only slows down abuse
 * that lands on one warm instance. Move it to a shared store (e.g. Upstash Redis with
 * @upstash/ratelimit) before relying on it. The function signature can stay the same.
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;
const hits = new Map<string, number[]>();

export function rateLimit(
  key: string,
  max = MAX_HITS,
  windowMs = WINDOW_MS,
): { ok: boolean; retryAfterMs: number } {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= max) {
    hits.set(key, recent);
    return { ok: false, retryAfterMs: windowMs - (now - recent[0]!) };
  }
  recent.push(now);
  hits.set(key, recent);
  // Keep the map from growing without bound on a long-lived instance.
  if (hits.size > 10_000) {
    for (const [k, v] of hits) if (!v.some((t) => now - t < windowMs)) hits.delete(k);
  }
  return { ok: true, retryAfterMs: 0 };
}

/** Test helper. */
export function resetRateLimit() {
  hits.clear();
}
