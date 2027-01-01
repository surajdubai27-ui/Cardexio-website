# CARDEXIO — AEGIS-X Readiness Report

Evidence labels used throughout: **VERIFIED** = directly observed/tested in this run; **NOT RUN** = not tested; **BLOCKED** = could not proceed due to access, dependency, or approval; **UNKNOWN** = insufficient evidence.

## Repository and delivery

| Item | Value |
| --- | --- |
| Repository | `https://github.com/surajdubai27-ui/Cardexio-website` |
| Baseline `main` SHA | `732fda4ad1add578b1a3513b8352b9ccaf3fa73f` |
| Delivery branch | `arena/6997f8c1-cardexio-website` (platform-pinned feature branch off `main`) |
| Final branch SHA | `d4397e14f6ecb4432d8ae2c9594ab81990988f24` (report-only follow-up commit may follow) |
| Production URL | `https://cardexio-website.vercel.app/` (not deployed by this run) |
| GitHub identity | `surajdubai27-ui` (`push: true`, `admin: true` via platform-managed `GH_TOKEN`) — **VERIFIED** |
| Branch protection on `main` | **BLOCKED** (`403 Resource not accessible by integration` when reading protection API) |
| PR URL | `https://github.com/surajdubai27-ui/Cardexio-website/pull/1` (open, targets `main`, not merged) |

The platform pins this session to branch `arena/6997f8c1-cardexio-website`. Per platform branch rules, all work is committed and pushed on this feature branch (never on `main`), and the PR targets `main`.

## Phase A — Baseline audit

- **VERIFIED**: 56 tracked files at baseline; Next.js 16.4.6 App Router, React 19.2.6, TypeScript 5.9.3, Drizzle ORM 0.45.2, pg 8.20.0, Zod 4.6.7, Tailwind 4.1.17, lucide-react 1.92.0.
- **VERIFIED**: Baseline `npm run typecheck` exit 0; `npm run lint` exit 0; `npm run build` exit **1** — `next/font/google` failed to fetch Cinzel, Plus Jakarta Sans, and JetBrains Mono from `fonts.googleapis.com` in this network environment.
- **VERIFIED**: No lockfile, no tests, no CI test step, no `AEGIS_X_REPORT.md`, no request rate limiting, no same-origin/CSRF checks, no student accounts/lessons/enrollments, no Cashfree integration, no subscription/refund/cancellation pages.
- **VERIFIED**: 4 referenced images absent from `public/images/`: `shadow-hunter-hero.png`, `vip-gift-box.png`, `cardexio-app-icon.png`, `og-preview.png`.
- **VERIFIED**: Placeholder redeem code `[YOUR_REDEEM_CODE]` and unverified tiers remain intentionally neutral (no invented courses, prices, contacts, or business claims).
- **VERIFIED**: CI workflow `.github/workflows/ci.yml` runs typecheck, lint, and build with a placeholder `DATABASE_URL`.

## Phase B — Product and UX

- **VERIFIED**: Replaced `next/font/google` with self-hosted `@fontsource` packages (`cinzel`, `plus-jakarta-sans`, `jetbrains-mono`); build now exits 0 offline. Updated `src/app/globals.css` font tokens.
- **VERIFIED**: Generated and optimized the 4 missing images (total 713 KB after `sharp` optimization, down from 3.8 MB) for low-to-mid-range Android devices.
- **VERIFIED**: Added graceful PostgreSQL-unavailable fallback (`databaseAvailable` flag + safe default content + visitor notice) in `src/lib/site-data.ts` and `src/app/page.tsx`.
- **VERIFIED**: Added skip-to-main-content link, `src/app/error.tsx`, and `src/app/not-found.tsx`.
- **VERIFIED**: Added `/learn` student portal with registration/login, verified course/lesson listing, and logout; linked from Navbar and Footer.

## Phase C — Security

- **VERIFIED**: `src/lib/password.ts` — salted scrypt (64-byte key, 16-byte salt), `verifyDummyPassword` for timing normalization.
- **VERIFIED**: `src/lib/request-security.ts` — `Origin`/`Referer`/`Sec-Fetch-Site` same-origin checks (proxy-host aware), pseudonymous daily-hashed IP helper, `noStoreJson`.
- **VERIFIED**: `src/lib/rate-limit.ts` — PostgreSQL-backed distributed fixed-window adapter (`rate_limit_buckets`) with atomic upsert, injectable adapter interface, and fail-closed behavior if DB is unavailable. Applied to admin login, admin setup, admin mutations, student login/registration, support inquiries, and payment setup.
- **VERIFIED**: `src/app/api/auth/login/route.ts` — IP + email rate limits, generic errors, dummy scrypt work, session rotation on sign-in, audit logging.
- **VERIFIED**: `src/app/api/auth/setup/route.ts` — rate limit, same-origin check, PostgreSQL `pg_advisory_xact_lock` transaction to prevent concurrent bootstrap races, audit logging.
- **VERIFIED**: `src/lib/auth.ts` — `requireAdminApi(req)` enforces same-origin and rate limits on admin mutations; all admin API routes pass `req`.
- **VERIFIED**: `src/lib/audit.ts` + audit calls on 13 admin mutation success paths (`admin_audit_logs`).
- **VERIFIED**: `next.config.ts` — production CSP (`script-src 'self' 'unsafe-inline'` pending nonce migration), `frame-ancestors 'none'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `Cache-Control: no-store` on `/api/*`.
- **VERIFIED**: Secret scan of source, `.env.example`, working tree status, and git history filenames found no committed secrets or env/key files. `npm audit --omit=dev --audit-level=high`: 0 vulnerabilities.
- **BLOCKED / LIMITATION**: Host/WAF edge rate limiting cannot be configured from the repository; required before public launch. CSP remains non-nonce strict due to Next.js inline bootstrap scripts.

## Phase D — Database and learning platform

Additive schema in `src/db/schema.ts` applied locally via `npm run db:push` (exit 0); no existing tables, columns, or rows dropped or modified.

New tables: `admin_audit_logs`, `rate_limit_buckets`, `students`, `student_sessions`, `lessons`, `payment_events`, `payment_subscriptions`, `payment_ledger`, `enrollments` with foreign keys, unique constraints, and indexes.

- **VERIFIED**: Student auth routes `/api/student/{register,login,logout,session,enrollments}` with HttpOnly session cookies and rotation.
- **VERIFIED**: `/api/courses/[slug]/lessons` checks active enrollment server-side before returning lessons; browser claims cannot unlock content.
- **VERIFIED**: `/lib/entitlements.ts` — `grantVerifiedEnrollment` accepts only `admin_grant` or `verified_payment`; `revokeEnrollment`, `getActiveEnrollmentCourseIds`, `getEnrolledCoursesWithLessons`.
- **VERIFIED**: Admin endpoints `/api/admin/lessons` and `/api/admin/grants` with audit logging.
- **BLOCKED**: Real production data migration — intentionally not run.

## Phase E — Cashfree readiness (disabled by default)

Official Cashfree documentation consulted during this run:
- Subscriptions FAQs (`https://www.cashfree.com/docs/payments/subscription/faq`) — confirms `authorization_details.authorization_amount: 1` and `subscription_first_charge_time` for trial + initial authorization.
- Create Subscription (`https://cashfree.com/docs/api-reference/payments/latest/subscription/mandate/create`) — `x-api-version: 2025-01-01`, `plan_type: PERIODIC`, `plan_interval_type: MONTH`, `subscription_first_charge_time` ISO 8601.
- Subscription Webhook HMAC (`https://www.cashfree.com/docs/api-reference/payments/latest/subscription/webhook-signature`) and Payment Gateway Webhooks (`https://www.cashfree.com/docs/api-reference/payments/latest/webhooks/overview`) — `Base64(HMAC-SHA256(x-webhook-timestamp + rawBody, secret))`, 5-minute replay window, `x-idempotency-header` dedup, Subscriptions webhooks configured separately.
- UPI AutoPay Rules (`https://www.cashfree.com/docs/payments/subscription/upi-autopay`) — email + mobile required, Cashfree sends pre-debit notification at least 24 hours before each debit.

**Feasibility finding:** the desired ₹1 authorization + ₹99 first debit ~7 days later + ₹99 monthly recurring model is supported by the current documented API; no commercial-model change was made. ₹1 refund vs trial-fee treatment requires adult account-holder approval (implemented as `authorization_amount_refund: false`, explicitly flagged as a pending decision).

- **VERIFIED**: `src/lib/cashfree.ts` — strict allowlisted plan, payload builder, HMAC signature verification over raw body, state machine (`pending`, `authorized`, `active`, `on_hold`, `failed`, `cancelled`, `expired`), entitlement decision mapping, sandbox-only fetch gate; production env hard-blocked.
- **VERIFIED**: `src/lib/payment-events.ts` — signature verification first, atomic event dedup, state transition, ledger insert, entitlement grant/revoke strictly from verified state.
- **VERIFIED**: `/api/payments/{status,create-subscription,webhook}`; disabled by default (local smoke test returned 503 for webhook when unconfigured).
- **NOT RUN**: Cashfree sandbox API calls with real sandbox credentials — **BLOCKED** (credentials and adult approval not available). No live transaction, mandate, or production webhook activation was performed.

## Phase F — Legal and trust drafts

- **VERIFIED**: `/privacy`, `/terms`, `/subscription`, `/refund`, `/cancellation`, `/support` all render through `LegalPageShell` with **DRAFT / OWNER APPROVAL REQUIRED** notice, explicit placeholders (`[LEGAL BUSINESS NAME]`, `[ADULT ACCOUNT HOLDER NAME]`, `[SUPPORT EMAIL]`, `[BUSINESS ADDRESS]`, `[REFUND CONDITIONS APPROVED BY OWNER]`, etc.), no fabricated registration/GSTIN/contacts, and clear disclosure of proposed ₹1 / ₹99 / 7-day / monthly charges and disabled status.
- **BLOCKED**: Legal approval by the adult account holder (`SURJEET KUMAR`) — text is a draft, not legal advice or verified compliance.

## Phase G — Tests run and exact outcomes

All commands executed in the current workspace against local PostgreSQL 17.12:

| Command | Exit | Summary |
| --- | --- | --- |
| `npm install` | 0 | Dependencies installed from `package.json` |
| `npm run typecheck` | 0 | No TypeScript errors |
| `npm run lint` | 0 | No ESLint errors/warnings |
| `RUN_DB_TESTS=true npm test` | 0 | 4 files, **22 tests passed** (security 9, Cashfree 7, legal 3, DB integration 3) |
| `npm run build` | 0 | Production build succeeded, all routes compiled |
| `npm audit --omit=dev --audit-level=high` | 0 | 0 vulnerabilities |

Local HTTP smoke checks against `npm run dev` (exit 0 for all assertions): `/api/health` 200; `/`, `/privacy`, `/terms`, `/subscription`, `/refund`, `/cancellation`, `/support`, `/learn`, `/admin/login` 200; `/api/public/site-data` 200; `/api/student/session` 200; `/api/student/enrollments` and `/api/payments/status` 401 unauthenticated; `/api/payments/webhook` 503 when disabled; cross-origin `/api/auth/login` 403; invalid admin login 401; valid seeded admin login 200; `/api/admin/overview` 200 with session cookie; logout 200 and subsequent `/api/admin/overview` 401.

**NOT RUN / BLOCKED**: Cashfree sandbox transaction test (credentials + adult approval unavailable); Vercel production deployment (approval required); host/WAF rate-limit verification; browser-based responsive UI test suite (no headless browser installed).

## Phase H — Documentation

- **VERIFIED**: Updated `README.md`, `DEPLOYMENT.md`, `.env.example`; created this `AEGIS_X_REPORT.md`. All environment variables documented with placeholders only. No secrets in docs or report.

## Known limitations and security caveats

- Distributed rate limiting depends on the single PostgreSQL database; if a separate edge limiter is desired for high-scale/serverless traffic, implement the `RateLimitAdapter` interface (e.g. Redis/Upstash) or host WAF rules.
- Production CSP uses `'unsafe-inline'` for scripts because of Next.js App Router bootstrap requirements.
- Admin and student cookies set `secure` when `NODE_ENV === "production"`; ensure production is served over HTTPS.
- Webhook processing requires the Subscriptions webhook to be configured under the Cashfree Subscriptions tab, not the main gateway webhooks tab.
- No production database migration, webhook activation, or live payment was executed.

## Owner approval gates (adult legal account holder: SURJEET KUMAR)

1. Approve legal draft copy and replace all `[...]` placeholders (legal name, address, support email/phone, jurisdiction, refund conditions, ₹1 refund/trial decision, access grace period).
2. Approve the commercial schedule (₹1 authorization, ₹99 first debit after 7 days, ₹99 monthly recurring) and authorize sandbox testing.
3. Separately authorize any production Cashfree activation, webhook registration, KYC/declarations, and deployment to `https://cardexio-website.vercel.app/`.
4. Add host/WAF rate limiting before public launch; verify APK URL, courses, lessons, prices, screenshots, support contacts, and redeem code in `/admin`.

## Phase J — Final release readiness review

| Check | Status |
| --- | --- |
| Feature branch pushed and remotely verified | VERIFIED (`d4397e14f6ecb4432d8ae2c9594ab81990988f24` matches local HEAD and `git ls-remote`) |
| PR exists and targets `main` | VERIFIED (`https://github.com/surajdubai27-ui/Cardexio-website/pull/1`, open, base `main`, not merged) |
| `main` unchanged | VERIFIED (`732fda4ad1add578b1a3513b8352b9ccaf3fa73f`) |
| Typecheck passed | VERIFIED |
| Lint passed | VERIFIED |
| Automated tests passed | VERIFIED (22/22 unit + local DB integration) |
| Production build passed | VERIFIED |
| DB-backed tests run | VERIFIED (local PostgreSQL only; NOT RUN against production) |
| Cashfree sandbox tested | BLOCKED (credentials + adult approval) |
| Legal pages approved by adult account holder | BLOCKED (owner approval) |
| All environment variables documented | VERIFIED |
| Secrets absent from Git history and artifacts | VERIFIED |
| Production deployment avoided | VERIFIED |
| Live payments and AutoPay still disabled | VERIFIED |

**Final status: BLOCKED BY OWNER APPROVAL** — engineering implementation and local verification are complete; production deployment, legal finalization, and live payment activation require explicit adult account-holder approval and credentials.
