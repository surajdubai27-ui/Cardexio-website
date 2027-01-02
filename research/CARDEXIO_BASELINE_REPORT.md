# CARDEXIO Baseline Report — 2027-01-02 (Master Execution)

**Method:** Har status actual evidence se liya gaya — `gh api` (GitHub), independent fetch
(production), source inspection, local test runs, fresh browser screenshots.
Sandbox ka TLS egress bahar ki sites ke liye blocked hai (curl/urllib SSL EOF), isliye
production ko independent fetch tool se verify kiya gaya. Koi status bina evidence ke
VERIFIED nahi likha gaya.

**Labels:** VERIFIED = saboot hai · PARTIALLY VERIFIED = aadha saboot · NOT VERIFIED =
test nahi hua · BLOCKED = owner/provider fact chahiye.

## Starting point

| Item | Actual value | Evidence |
|---|---|---|
| Working branch | `arena/6997f8c1-cardexio-website` | `git branch --show-current` |
| Branch HEAD at start | `c54a910` | `git log` |
| `main` HEAD | `e88a5f0` (merge commit of PR #4) | `git ls-remote origin main` |
| PR #4 | **MERGED** 2027-01-02T14:29:31Z, merge commit `e88a5f0`, head `c54a910` | `gh pr view 4` |
| PR #4 size | **51 files, +1390/−19** (V1 audit ka "23 files" claim galat tha — correction neeche) | `gh api pulls/4/files --paginate` |

## PR #4 file classification (51 total — V1 "23 files" ki correction)

V1 report ne commit `eeeb603` (23 files) ko poora PR samajh liya tha. Uske baad
commit `c54a910` (UI audit handoff) mein 28 aur files aayi. Final PR = **51 files**:

| Category | Count | Details |
|---|---|---|
| Source code | 7 | `site-url.ts` (new), `layout.tsx`, `robots.ts`, `sitemap.ts`, `support/page.tsx`, `Footer.tsx`, `api/payments/create-subscription/route.ts` |
| Tests | 1 | `tests/cashfree-remediation.test.ts` |
| Docs | 14 | `cashfree-remediation/` ×10, `research/CARDEXIO_UIUX_RESEARCH_AUDIT.md`, `cardexio-uiux-audit-2027-01-02/*.md`, 2 production txt |
| Screenshots | 27 | remediation 3 + `audit-evidence/ui-audit-2027-01-02/` 12 + `cardexio-uiux-audit-2027-01-02/` 12 |
| ZIP archives | 2 | root `CARDEXIO_UIUX_AUDIT_2027-01-02.zip` + folder copy |

**Duplicate screenshot directories — explanation:** Ek hi 12 screenshots do jagah
rakhe gaye the: canonical evidence folder (`audit-evidence/ui-audit-2027-01-02/`)
aur GitHub-download-friendly handoff folder (`cardexio-uiux-audit-2027-01-02/`,
report + ZIP ke saath). Ye duplication jaan-bujh kar handoff ke liye thi, galti se
nahi — lekin repo hygiene ke hisaab se extra copy hai. Recommendation:
`cardexio-uiux-audit-2027-01-02/` handoff folder ko PR #5 ke baad hata sakte hain
ya sirf ZIP + report rakhen. (Is session mein delete nahi kiya — user work preserve.)

## Baseline table

| Area | Actual status | Evidence | Remaining gap |
|---|---|---|---|
| GitHub | **VERIFIED** | main `e88a5f0`; PR #4 MERGED; CI verify SUCCESS + Vercel SUCCESS on merge | New work is session ki branch par PR #5 banega (merge nahi bina authorization) |
| Production | **PARTIALLY VERIFIED** | Independent fetch: `/robots.txt` + `/sitemap.xml` ab sahi host `cardexio-website.vercel.app` par (pehle dead `cardexio.app`). Canonical fix live hai. | Homepage OG/canonical meta fetch tool se (markdown) verify nahi hua; Vercel env var `NEXT_PUBLIC_SITE_URL` value unknown (env override karega to canonical badlega) |
| Mobile UX | **PARTIALLY VERIFIED** | V2 screenshots 412×915 + 360×800 (browser emulation, prod build): hero CTA ab pehli screen par; scrollspy active tab sahi | Real device test NOT done (notch, keyboard, dhoop) = UNKNOWN |
| Desktop UX | **NOT VERIFIED** (is session) | Prior evidence folders mein desktop captures hain (pre-V2 code) | Fresh desktop screenshots pending |
| Accessibility | **PARTIALLY VERIFIED** | Contrast compute: sampled text colours 4.75–15.5:1 on dark bg (WCAG AA pass). Focus-visible CSS add kiya. aria labels checks code mein. | Screen-reader test, keyboard walk NOT done; full text-class contrast crawl pending |
| Performance | **PARTIALLY VERIFIED (lab only)** | Local prod build: HTML gzip 18.3KB; JS 14 chunks raw 788KB / gzip ~243KB; hero served now 7–31KB WebP (optimization ON). No field data (no CrUX traffic). | Field LCP/INP/CLS p75 UNKNOWN; low-end device test NOT done; TBT lab not run (see V2 correction) |
| Courses | **BLOCKED** | Local + production DB state: 0 published courses (prior verified inventory). Empty state honest copy ab plain language mein. | Owner-admin must publish real courses (provider-approved content) |
| Subscription | **BLOCKED** | `/subscription` discloses proposed ₹1/₹99 + payments DISABLED; membership tiers price null/unverified in DB | Owner must confirm actual plans/prices before any live config |
| Download | **VERIFIED (mechanism)** | Download section live, external MediaFire link from settings; install steps plain | Owner must confirm APK link + min Android version is current |
| Cashfree | **BLOCKED** | Code: sandbox-only, disabled-by-default, production hard-block in `cashfree.ts`; synthetic HTTP 14/14 on current build | Legal identity, contacts, pricing, "Others" objection = owner facts pending → NOT READY for submission |
| Security | **VERIFIED (code-level)** | Nonce CSP (proxy), HttpOnly+SameSite+Lax+Secure cookies, scrypt, fail-closed rate limit, HMAC timingSafeEqual webhook, `npm audit` 0 vulns, secret scan clean | No external pentest (out of scope) |
| Testing | **VERIFIED (local)** | typecheck 0, lint 0, tests 34/34 (28 prior + 6 new UI guards), build 0, synth payment 14/14 — details TEST_EVIDENCE.md | Real-device + field perf tests pending |

## Environment variables (names only — values never printed)

`ADMIN_EMAIL, ADMIN_NAME, ADMIN_PASSWORD, ADMIN_SETUP_TOKEN, ALLOW_INITIAL_ADMIN_SETUP,
CASHFREE_APP_ID, CASHFREE_ENABLED, CASHFREE_ENV, CASHFREE_SECRET_KEY,
CASHFREE_WEBHOOK_SECRET, DATABASE_URL, IP_HASH_SALT, NEXT_PUBLIC_SITE_URL, RUN_DB_TESTS`

## Routes inventory (verified from source tree)

Pages: `/`, `/learn`, `/subscription`, `/support`, `/privacy`, `/terms`, `/refund`,
`/cancellation`, `/courses/[slug]`, `/admin`, `/admin/login`.
APIs: auth (4), student (5), admin (13), payments (3), courses lessons, support-inquiries,
public/site-data, health.

## Production notes

- robots.txt Disallow: `/admin`, `/api/admin`, `/api/student`, `/api/payments`, `/learn` — sahi.
- Sitemap: 7 URLs, sab `cardexio-website.vercel.app` host par — sahi (merge ke baad live).
- Sandbox TLS failure = egress allowlist, site-down ka saboot NAHI. Production up hai (fetch VERIFIED).
