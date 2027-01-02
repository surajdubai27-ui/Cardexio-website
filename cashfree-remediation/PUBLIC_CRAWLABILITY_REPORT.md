# Phase 3 — Live website / crawler reachability diagnosis

**Tested:** 2027-01-02 · Independent public fetch tool (separate network from this sandbox)
+ sandbox curl attempts (egress-restricted; recorded verbatim in evidence) + local server.

## Route results — production `https://cardexio-website.vercel.app`

| Route | Independent fetch | Content check |
|---|---|---|
| `/` | **200-class success, full HTML text returned (VERIFIED)** | Hero, placeholder offer notice, download, features, "Course Catalog Pending Sync", tiers "Pending App Data", FAQ/support present server-rendered |
| `/privacy` | **VERIFIED reachable** | Draft policy with `[LEGAL BUSINESS NAME]`, `[SUPPORT EMAIL]` etc. placeholders |
| `/terms` | **VERIFIED reachable** | Draft terms with placeholders |
| `/subscription` | **VERIFIED reachable** | "Payments currently DISABLED", proposed ₹1/₹99 disclosure, placeholders |
| `/refund` | **VERIFIED reachable** | Draft, `[REFUND CONDITIONS APPROVED BY OWNER]` |
| `/cancellation` | **VERIFIED reachable** | Draft, UPI pause/revoke instructions |
| `/support` | **VERIFIED reachable** | "Direct support channels are not configured yet" + placeholders |
| `/robots.txt` | **VERIFIED reachable** | `Disallow: /admin, /api/admin, /api/student, /api/payments, /learn`; `Sitemap: https://cardexio.app/sitemap.xml` |
| `/sitemap.xml` | **VERIFIED reachable** | All `<loc>` on `https://cardexio.app` (/, /privacy, /terms, /subscription, /refund, /cancellation, /support; lastmod 2027-01-02T13:29Z) |

Local dev inventory (same code, for reference): all 12 checked routes 200
(`audit-evidence/production-2027-01-02/local-route-inventory.txt`).

## Findings

1. **VERIFIED — live host is publicly reachable now.** All customer-facing routes returned
   full server-rendered content to an independent fetcher without login/protection.
   Content is identical for crawlers and browsers (no bot-specific content; fetcher received
   the same placeholders/text as a browser screenshot shows locally).
2. **VERIFIED — canonical mismatch (proven contributing defect).** Production
   `robots.txt` Sitemap line, all `sitemap.xml` URLs, and the Open Graph image URL pointed
   at `https://cardexio.app`, while the site is served from `cardexio-website.vercel.app`.
   Independent fetch of `https://cardexio.app/` **FAILED** this run, and sandbox DNS could
   not resolve it (`curl: (6) Could not resolve host`). Root cause in code: fallback base URL
   in `layout.tsx`/`robots.ts`/`sitemap.ts` was `https://cardexio.app` while the deployed
   build evidently does not override it to the live host.
3. **Sandbox curl limitation (not a site defect):** `curl` from this sandbox to the Vercel
   host failed TLS (`curl: (35) SSL_ERROR_SYSCALL`) because sandbox egress is allowlist-only.
   Exact attempts saved: `audit-evidence/production-2027-01-02/sandbox-curl-attempts.txt`.
   Do not cite sandbox curl as reachability evidence either way.
4. **UNKNOWN — why Cashfree's crawler failed originally.** The live host fetches fine now.
   Possible causes (timing before deployment ready, submitted URL variant, crawler network)
   cannot be distinguished from here. **STOP — OWNER INPUT:** adult confirms the exact URL
   submitted and may ask Cashfree for the failed-fetch timestamp/URL in the reply (Phase 9 draft).
5. No `noindex` on public pages (robots allows `/`; only admin/api/student-payments/learn
   disallowed — correct). `/learn` has `robots:{index:false}` metadata — intended (private portal).

## Fix applied in PR (code only — NOT deployed)

- New single source `src/lib/site-url.ts`: `getSiteUrl()` = `NEXT_PUBLIC_SITE_URL` if set,
  else fallback `https://cardexio-website.vercel.app` (the live/Cashfree-submitted host).
- `layout.tsx` (metadataBase/OG), `robots.ts`, `sitemap.ts`, and payment return URL now all
  use it — drift impossible. Regression tests VERIFIED (28/28).
- **Caveat:** if production env explicitly sets `NEXT_PUBLIC_SITE_URL=https://cardexio.app`,
  the env still wins after deploy. Adult must either unset/correct that env var in Vercel or
  attach `cardexio.app` DNS to the project — **STOP — OWNER INPUT (canonical host decision)**.

## Exit gate assessment

Independent checks succeed for the Vercel host **except** canonical URLs (outside this
agent's authority to change in production). Status: **NOT FULLY VERIFIED until Phase 8**
(adult-authorized deploy + env confirmation + re-test). Do not claim "fixed/live" for the
canonical defect on production yet.
