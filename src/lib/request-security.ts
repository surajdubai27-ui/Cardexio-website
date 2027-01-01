import crypto from "crypto";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

/**
 * Same-origin / CSRF defense for state-changing requests.
 *
 * Browsers send Origin on cross-site POST/PATCH/DELETE and Sec-Fetch-Site on
 * modern browsers. Requests with no Origin and no Sec-Fetch-Site are treated as
 * non-browser clients (CLI/tests); cross-site browser requests are rejected.
 */
export function isSameOriginRequest(req: NextRequest): boolean {
  const fetchSite = req.headers.get("sec-fetch-site");
  if (fetchSite && fetchSite !== "same-origin" && fetchSite !== "none") {
    return false;
  }

  // Behind a reverse proxy the browser-facing host may appear in any of these.
  const expectedHosts = new Set(
    [
      req.headers.get("x-forwarded-host"),
      req.headers.get("host"),
      req.nextUrl.host,
    ]
      .flatMap((h) => (h ? h.split(",") : []))
      .map((h) => h.trim().toLowerCase())
      .filter(Boolean)
  );

  const origin = req.headers.get("origin");
  if (origin) {
    try {
      const originUrl = new URL(origin);
      if (!expectedHosts.has(originUrl.host.toLowerCase())) return false;
      if (
        originUrl.protocol !== "https:" &&
        !["localhost", "127.0.0.1"].includes(originUrl.hostname)
      ) {
        return false;
      }
    } catch {
      return false;
    }
  }

  const referer = req.headers.get("referer");
  if (referer && !origin) {
    try {
      const refererUrl = new URL(referer);
      if (!expectedHosts.has(refererUrl.host.toLowerCase())) return false;
    } catch {
      return false;
    }
  }

  return true;
}

export function enforceSameOrigin(req: NextRequest): NextResponse | null {
  if (isSameOriginRequest(req)) return null;
  return NextResponse.json(
    { error: "Cross-origin request rejected." },
    { status: 403, headers: { "Cache-Control": "no-store" } }
  );
}

/** Pseudonymous IP hash for rate limits and audit logs; raw IPs are never stored. */
export function hashClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  const ip = (forwarded?.split(",")[0] || req.headers.get("x-real-ip") || "unknown")
    .trim()
    .slice(0, 64);
  const pepper = process.env.IP_HASH_SALT || "cardexio-aegis-x-ip-pepper-v1";
  const day = new Date().toISOString().slice(0, 10);
  return crypto.createHmac("sha256", `${pepper}:${day}`).update(ip).digest("hex");
}

export function noStoreJson(data: unknown, status = 200): NextResponse {
  return NextResponse.json(data, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}
