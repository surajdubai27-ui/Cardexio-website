# CARDEXIO Test Evidence — 2027-01-02 Master Session

Environment: sandbox, Node v22.22.3, embedded PostgreSQL 17.12 (127.0.0.1:5432),
`.env.local` (local DB only). **Ye lab/emulation evidence hai — real-device ya
field (CrUX) evidence nahi hai, aur Cashfree approval ka saboot bilkul nahi hai.**

| # | Command | Result | Time (UTC) | Limitations |
|---|---|---|---|---|
| 1 | `npm run typecheck` (baseline, pre-change) | exit 0 | 14:41 | — |
| 2 | `npm run lint` (baseline) | exit 0 | 14:41 | — |
| 3 | `RUN_DB_TESTS=true npm test` (baseline) | **28/28 pass** (5 files) | 14:41:48 | Local embedded DB |
| 4 | `npm run typecheck` (post-fix) | exit 0 | 14:43 | — |
| 5 | `npm run lint` (post-fix) | exit 0 | 14:43 | — |
| 6 | `RUN_DB_TESTS=true npm test` (post-fix) | **34/34 pass** (6 files, +6 naye `uiux-fixes`) | 14:43:39 | Pehli run mein race-condition ki wajah se 3 naye tests fail hue the (parallel edits same file par); serial re-apply ke baad 6/6 |
| 7 | `npm run build` | exit 0, 17/17 pages generated; saare routes `ƒ` dynamic (nonce CSP), `/robots.txt` `○` static | ~14:44 | Build warnings none |
| 8 | Browser screenshots (prod build :3001, puppeteer-core+chromium emulation 412×915/360×800) | 6 captures OK; hero CTA first-screen VERIFIED dono sizes par; scrollspy Home/Courses/Offer sahi | ~14:44–14:52 | **Emulation hai, real phone nahi** |
| 9 | Synthetic Cashfree HTTP (`synth-http-test.js --cleanup`, fake secret, sandbox env, local prod build) | **14/14 PASS** — invalid sig 401 ×2, ACTIVE grant, dedupe (ledger=1), wrong amount 400, CANCELLED revoke, stale ignored, disabled 503. Cleanup done | ~14:47 | Fake data/secret; **Cashfree approval nahi**; real provider call nahi |
| 10 | Served image check (local prod) | hero WebP w256=7,312B, w384=14,102B, w640=30,958B; cache `public, max-age=14400` | ~14:50 | Optimization ON ke baad; Vercel par bhi same path chalega (plan limits alag) |
| 11 | `npm audit --omit=dev --audit-level=high` | **0 vulnerabilities** | ~14:44 | Dev deps alag se check nahi |
| 12 | Secret pattern scan (src/tests/docs) | CLEAN (sk_live/AKIA/private-key/ghp_ patterns zero) | ~14:52 | Pattern-based; gitleaks full scan nahi |
| 13 | Production independent fetch | robots+sitemap sahi host par (merge live); sandbox TLS blocked (egress, site-down nahi) | 14:41 | Homepage meta tags markdown fetch se verify nahi hote |
| 14 | Contrast compute (python, WCAG formula) | Sampled colours 5.12–15.52:1 on `#050507` — AA pass | ~14:42 | Poori text-class crawl pending; gradient text excluded |

## NOT RUN (honest gaps)

- Lighthouse throttled lab run (LCP/TBT numbers) — pending, isliye koi lab score claim nahi.
- Real-device tests (notch, keyboard, landscape, font-scale, dhoop) — UNKNOWN.
- Screen-reader / keyboard-only walkthrough — pending.
- DB-down par `/support` live test (prior session ka R3) — is session mein bhi NOT RUN.
- Field CWV (CrUX p75) — traffic data nahi, UNKNOWN.
- V1 ke "desktop screenshots" V2 code par refresh nahi hue.

## CI on GitHub (PR #4 merge-time, prior evidence)

`verify` SUCCESS + Vercel SUCCESS (2027-01-02T14:28Z run). PR #5 par naye CI runs
merge se pehle dobara verify honge.
