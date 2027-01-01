import { NextRequest, NextResponse } from "next/server";

/**
 * Per-request nonce-based Content Security Policy (Next.js 16 proxy).
 *
 * Next.js reads the CSP header on the *request* to extract `nonce-{value}` and
 * attaches that nonce to framework runtime scripts, RSC payload scripts, and
 * route chunks. `strict-dynamic` allows trusted nonced scripts to load
 * additional chunks without host allowlists or `unsafe-inline`.
 *
 * All pages render dynamically (root layout `dynamic = "force-dynamic"`), so
 * every HTML response receives a fresh CSPRNG nonce.
 */
export function proxy(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const isDev = process.env.NODE_ENV === "development";

  const csp = [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${isDev ? " 'unsafe-eval'" : ""}`,
    // React inline style attributes and self-hosted font CSS require this;
    // inline styles cannot execute JavaScript.
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self' data:",
    // Dev-only HMR websocket origins; production stays strictly 'self'.
    `connect-src 'self'${isDev ? " ws://127.0.0.1:* ws://localhost:*" : ""}`,
    "form-action 'self'",
    "base-uri 'self'",
    "object-src 'none'",
    "frame-ancestors 'none'",
  ].join("; ");

  const requestHeaders = new Headers(request.headers);
  // Remove any upstream/incoming CSP so Next.js sees only our nonce header.
  requestHeaders.delete("content-security-policy");
  requestHeaders.delete("content-security-policy-report-only");
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("content-security-policy", csp);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set("Content-Security-Policy", csp);
  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|images|api|robots.txt|sitemap.xml|favicon.ico).*)",
  ],
};
