/**
 * Single source of truth for the public canonical site URL.
 *
 * Production evidence (2027-01-02, PUBLIC_CRAWLABILITY_REPORT.md): the live
 * site is served from cardexio-website.vercel.app (the URL submitted to
 * Cashfree), but robots.txt/sitemap.xml/Open Graph pointed at cardexio.app,
 * which did not resolve from an independent fetch. The fallback therefore
 * matches the actually deployed host. NEXT_PUBLIC_SITE_URL still wins when
 * set, so the adult owner can switch to a custom domain by setting that one
 * environment variable (and attaching the domain) — no code change needed.
 */
export const FALLBACK_SITE_URL = "https://cardexio-website.vercel.app";

export function getSiteUrl(): string {
  return (
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || FALLBACK_SITE_URL
  );
}
