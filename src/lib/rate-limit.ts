import { db } from "@/db";
import { sql } from "drizzle-orm";

export interface RateLimitResult {
  allowed: boolean;
  hits: number;
  limit: number;
  retryAfterSeconds: number;
  /** True when the backing store was unavailable and the request failed closed. */
  degraded: boolean;
}

export interface RateLimitAdapter {
  consume(
    key: string,
    limit: number,
    windowMs: number
  ): Promise<RateLimitResult>;
}

/**
 * Distributed PostgreSQL-backed fixed-window counter. Suitable for horizontally
 * scaled / serverless Next.js deployments that share one PostgreSQL database.
 * Fails closed if the database is unavailable so auth endpoints cannot be
 * bypassed by taking the limiter offline.
 */
export const postgresRateLimitAdapter: RateLimitAdapter = {
  async consume(key, limit, windowMs) {
    try {
      const result = await db.execute(sql`
        INSERT INTO rate_limit_buckets (key, hits, window_start, updated_at)
        VALUES (${key}, 1, now(), now())
        ON CONFLICT (key) DO UPDATE SET
          hits = CASE
            WHEN rate_limit_buckets.window_start <
              (now() - (${windowMs}::double precision * interval '1 millisecond'))
            THEN 1
            ELSE rate_limit_buckets.hits + 1
          END,
          window_start = CASE
            WHEN rate_limit_buckets.window_start <
              (now() - (${windowMs}::double precision * interval '1 millisecond'))
            THEN now()
            ELSE rate_limit_buckets.window_start
          END,
          updated_at = now()
        RETURNING hits, window_start
      `);

      const row = (result.rows as Array<{ hits: number | string }>)[0];
      const hits = Number(row?.hits ?? 1);
      const allowed = hits <= limit;
      return {
        allowed,
        hits,
        limit,
        retryAfterSeconds: allowed ? 0 : Math.max(1, Math.ceil(windowMs / 1000)),
        degraded: false,
      };
    } catch {
      return {
        allowed: false,
        hits: 0,
        limit,
        retryAfterSeconds: 60,
        degraded: true,
      };
    }
  },
};

let activeAdapter: RateLimitAdapter = postgresRateLimitAdapter;

/** Allows tests or future Redis deployment to inject another adapter. */
export function setRateLimitAdapter(adapter: RateLimitAdapter): void {
  activeAdapter = adapter;
}

export async function consumeRateLimit(
  key: string,
  limit: number,
  windowMs: number
): Promise<RateLimitResult> {
  return activeAdapter.consume(key.slice(0, 200), limit, windowMs);
}

export function rateLimitHeaders(result: RateLimitResult): Record<string, string> {
  return {
    "Cache-Control": "no-store",
    "X-RateLimit-Limit": String(result.limit),
    "X-RateLimit-Remaining": String(Math.max(0, result.limit - result.hits)),
    ...(result.allowed
      ? {}
      : { "Retry-After": String(result.retryAfterSeconds) }),
  };
}
