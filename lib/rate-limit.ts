// Basic fixed-window, in-memory rate limiter keyed by client IP.
//
// State lives in the server process, so on serverless hosts (Vercel) each
// instance keeps its own counts and they reset on cold starts. That's enough
// to blunt casual abuse; swap in a shared store (e.g. Upstash Redis) if the
// site starts seeing real spam.

type Window = { count: number; resetAt: number };

export function createRateLimiter({
  limit,
  windowMs,
}: {
  limit: number;
  windowMs: number;
}) {
  const windows = new Map<string, Window>();

  return function check(key: string) {
    const now = Date.now();

    // Drop expired windows so the map can't grow without bound.
    if (windows.size > 5000) {
      for (const [k, w] of windows) {
        if (w.resetAt <= now) windows.delete(k);
      }
    }

    let w = windows.get(key);
    if (!w || w.resetAt <= now) {
      w = { count: 0, resetAt: now + windowMs };
      windows.set(key, w);
    }
    w.count++;

    return {
      allowed: w.count <= limit,
      retryAfterSeconds: Math.ceil((w.resetAt - now) / 1000),
    };
  };
}

export function getClientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}

export const quoteRequestLimiter = createRateLimiter({
  limit: 5,
  windowMs: 10 * 60 * 1000,
});
