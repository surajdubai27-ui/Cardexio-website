# CARDEXIO — AEGIS-X Readiness Report (Phase J Final Verification)

Evidence labels used throughout: **VERIFIED** = directly observed/tested in this run; **NOT RUN** = not tested; **BLOCKED** = could not proceed due to access, dependency, or approval; **UNKNOWN** = insufficient evidence.

## Repository and delivery

| Item | Value |
| --- | --- |
| Repository | `https://github.com/surajdubai27-ui/Cardexio-website` |
| Original baseline `main` SHA | `732fda4ad1add578b1a3513b8352b9ccaf3fa73f` |
| Current `main` SHA | `73ad09d073e5ef49c4c39c165fc57eb0603c6aff` (owner merged PR #1 at `2027-01-01T06:39:34Z`) |
| Delivery branch | `arena/6997f8c1-cardexio-website` (platform-pinned feature branch) |
| Branch SHA before Phase J | `a8db4096101aa18cdcbc3f17a519ebcf907dc46d` (now on `main` via PR #1 merge) |
| Phase J branch SHA | final push SHA shown in the Phase J PR head / handoff |
| Production URL | `https://cardexio-website.vercel.app/` (not deployed by this run) |
| GitHub identity | `surajdubai27-ui` (`push: true`, `admin: true` via platform-managed `GH_TOKEN`) — **VERIFIED** |
| PR #1 checks | `verify` success, `Vercel Preview Comments` success — **VERIFIED** |
| Branch protection on `main` | **BLOCKED** (`403 Resource not accessible by integration` when reading protection API) |
| PR #1 | `https://github.com/surajdubai27-ui/Cardexio-website/pull/1` — **merged by the repository owner** (not by this agent) |
| Phase J PR | new PR from `arena/6997f8c1-cardexio-website` targeting `main`, open, not merged (URL in final handoff) |

The platform pins this session to branch `arena/6997f8c1-cardexio-website`. All Phase J work is committed and pushed on this feature branch only (never pushed to `main`), with a new PR targeting `main`.

## Phase A — Baseline audit (carried forward)

- **VERIFIED**: 56 tracked files at baseline; Next.js 16.4.6 App Router, React 19.2.6, TypeScript 5.9.3, Drizzle ORM 0.45.2, pg 8.20.0, Zod 4.6.7, Tailwind 4.1.17, lucide-react 1.92.0.
- **VERIFIED**: Baseline `npm run typecheck` exit 0; `npm run lint` exit 0; `npm run build` exit **1** (`next/font/google` could not fetch Cinzel, Plus Jakarta Sans, JetBrains Mono).
- **VERIFIED**: No lockfile, tests, CI test step, `AEGIS_X_REPORT.md`, rate limiting, same-origin checks, student/lesson/enrollment layer, Cashfree integration, or subscription/refund/cancellation pages.
- **VERIFIED**: 4 referenced images absent from `public/images/`. Placeholder redeem code `[YOUR_REDEEM_CODE]` and unverified tiers intentionally neutral.

## Phase B — Product and UX

- **VERIFIED**: Self-hosted `@fontsource` packages replace `next/font/google`; build succeeds offline.
- **VERIFIED**: Generated and optimized the 4 missing images (713 KB total, down from 3.8 MB).
- **VERIFIED**: `databaseAvailable` graceful fallback in `src/lib/site-data.ts`, `src/app/page.tsx`, and `getPublishedCourseBySlug` (Phase J hardening).
- **VERIFIED**: Skip link, `src/app/error.tsx`, `src/app/not-found.tsx`, and `/learn` student portal with dynamic brand/APK settings (Phase J fix).

## Phase C — Security (including Phase J CSP upgrade)

- **VERIFIED**: `src/lib/password.ts` — salted scrypt (64-byte key, 16-byte salt), `verifyDummyPassword` for timing normalization.
- **VERIFIED**: `src/lib/request-security.ts` — `Origin`/`Referer`/`Sec-Fetch-Site` same-origin checks (proxy-host aware), daily-hashed IP pseudonymization, `noStoreJson`.
- **VERIFIED**: `src/lib/rate-limit.ts` — PostgreSQL-backed distributed fixed-window adapter (`rate_limit_buckets`), atomic upsert, injectable `RateLimitAdapter`, fail-closed on DB outage. Applied to admin login/setup/mutations, student login/registration (per-IP 10/hour after Phase J fix), support inquiries, and payment setup.
- **VERIFIED**: `src/app/api/auth/login/route.ts` — IP + email limits, generic errors, dummy scrypt work, session rotation, audit logging.
- **VERIFIED**: `src/app/api/auth/setup/route.ts` — rate limit, same-origin check, `pg_advisory_xact_lock` bootstrap race protection, audit logging.
- **VERIFIED**: `src/lib/auth.ts` — `requireAdminApi(req)` enforces same-origin + rate limits on mutations; all admin routes pass `req`. Audit writes are awaited (`await recordAdminAudit`) for reliability in serverless (Phase J fix).
- **VERIFIED**: `src/proxy.ts` + `src/app/layout.tsx` (`dynamic = "force-dynamic"`) — **strict per-request nonce CSP** replaces the previous `'unsafe-inline'` script-src caveat:
  - `script-src 'self' 'nonce-{random}' 'strict-dynamic'` (plus `'unsafe-eval'` only in development for React dev tooling), **no `'unsafe-inline'` in `script-src`**.
  - `style-src 'self' 'unsafe-inline'` remains intentionally for React inline style attributes (CSS cannot execute JavaScript).
  - `default-src 'self'`, `img-src 'self' data: blob:`, `font-src 'self' data:`, `connect-src 'self'`, `form-action 'self'`, `base-uri 'self'`, `object-src 'none'`, `frame-ancestors 'none'`.
  - Matcher excludes `_next/static`, `_next/image`, `images`, `api`, `robots.txt`, `sitemap.xml`, `favicon.ico`; `next.config.ts` retains static security headers and `Cache-Control: no-store` on `/api/*`.
  - **VERIFIED in production server (`npm run start`)**: for `/`, `/privacy`, `/learn`, `/admin/login`, each response's HTML `<script>` nonce matched its own `Content-Security-Policy` header nonce, nonces differed per request, and `script-src` contained no `'unsafe-inline'`. Build output shows `ƒ Proxy (Middleware)` and all pages dynamic.
- **VERIFIED**: Secret scan of source, `.env.example`, working tree, and git history filenames found no committed secrets. `npm audit --omit=dev --audit-level=high`: 0 vulnerabilities.
- **BLOCKED / LIMITATION**: Host/WAF edge rate limiting cannot be configured from the repository; required before public launch. `src/proxy.ts` trust assumption: reverse proxy sets/overwrites `x-forwarded-host`.

## Phase D — Database and learning platform

Additive schema in `src/db/schema.ts` applied locally via `npm run db:push` (exit 0); no existing tables, columns, or rows dropped or modified. New tables: `admin_audit_logs`, `rate_limit_buckets`, `students`, `student_sessions`, `lessons`, `payment_events`, `payment_subscriptions`, `payment_ledger`, `enrollments` with FKs, unique constraints, and indexes.

- **VERIFIED**: Student auth routes `/api/student/{register,login,logout,session,enrollments}` with HttpOnly session cookies and rotation.
- **VERIFIED**: `/api/courses/[slug]/lessons` checks active enrollment server-side; browser redirects/query params cannot unlock lessons.
- **VERIFIED**: `src/lib/entitlements.ts` — `grantVerifiedEnrollment` accepts only `admin_grant` or `verified_payment`; `revokeEnrollment`, `getActiveEnrollmentCourseIds`, `getEnrolledCoursesWithLessons`.
- **VERIFIED**: Admin endpoints `/api/admin/lessons` and `/api/admin/grants` with audit logging.
- **BLOCKED**: Production database migration — intentionally not run.

## Phase E — Cashfree readiness (disabled by default)

Official documentation verified in this run: Subscriptions FAQs (`cashfree.com/docs/payments/subscription/faq`), Create Subscription (`.../subscription/mandate/create`), UPI AutoPay Rules (`.../subscription/upi-autopay`), Subscription Webhook HMAC (`.../subscription/webhook-signature`), Payment Gateway Webhooks (`.../webhooks/overview`). API version `2025-01-01`.

**Feasibility finding:** the desired ₹1 authorization + ₹99 first debit ~7 days later + ₹99 monthly recurring model is supported by the documented API. No commercial-model change was made. `plan_max_cycles` is intentionally omitted (per docs, blank keeps mandate active until expiry/cancellation) and `subscription_expiry_time` is set 10 years ahead (Phase J fix). `authorization_amount_refund: false` remains a pending adult-owner decision.

- **VERIFIED**: `src/lib/cashfree.ts` — allowlisted plan, strict payload builder (10-digit Indian mobile for UPI AutoPay, HTTPS return URL, +7-day IST first charge), `isAllowedWebhookAmountPaise` (₹1 / ₹99 / status-only ₹0), raw-body HMAC-SHA256 verification with 5-minute replay window, state machine, entitlement decision mapping, sandbox-only fetch gate; production env hard-blocked.
- **VERIFIED**: `src/lib/payment-events.ts` — signature verified first; provider status, currency (INR), and amount validated **before** inserting `payment_events`; atomic event dedup; stale/out-of-order events recorded as `ignored` with **no** state/entitlement change; ledger entry; entitlement grant/revoke strictly from verified state.
- **VERIFIED**: `/api/payments/{status,create-subscription,webhook}` — idempotent create (existing pending/authorized/active subscription returns existing state without a second provider call; cleans up pending row on provider error), disabled by default (webhook returned 503 in local smoke check).
- **VERIFIED (local, synthetic/mocked provider, no live calls)**: 22 automated tests including local PostgreSQL webhook integration — invalid signature, valid ACTIVE event → grant + ledger, duplicate event, invalid amount/currency, CANCELLED event → revoke, stale ACTIVE event ignored with no re-grant, 2 ledger rows.
- **BLOCKED**: Real Cashfree sandbox API calls with sandbox credentials — credentials and adult approval unavailable. No live transaction, mandate, KYC, or production webhook activation performed.

## Phase F — Legal and trust draft review (Phase J)

**VERIFIED**: All 6 pages (`/privacy`, `/terms`, `/subscription`, `/refund`, `/cancellation`, `/support`) render via `LegalPageShell` with **DRAFT / OWNER APPROVAL REQUIRED** banner, no fabricated business/registration/GSTIN/contact details, clear disclosure of proposed ₹1 / ₹99 / 7-day / monthly amounts and **DISABLED** payment status. Automated legal-page tests verify drafts and placeholders.

**Unresolved owner decisions / placeholders (exact list — BLOCKED pending adult account holder SURJEET KUMAR):**
1. `[LEGAL BUSINESS NAME]` — legal operator name (no formal registration currently claimed).
2. `[ADULT ACCOUNT HOLDER NAME]` — confirm SURJEET KUMAR as named legal account holder.
3. `[BUSINESS ADDRESS]` — verified business/contact address.
4. `[SUPPORT EMAIL]` — verified support email.
5. `[SUPPORT PHONE]` — verified WhatsApp/phone number.
6. `[NOT REGISTERED / APPROVED DETAIL PENDING]` — business registration / GSTIN status statement.
7. `[LEGAL JURISDICTION APPROVED BY OWNER]` (Terms) and `[LEGAL JURISDICTION AND RIGHTS APPROVED BY OWNER]` (Privacy) — governing law and statutory rights.
8. `[DATA RETENTION PERIOD APPROVED BY OWNER]` — retention/deletion commitments actually implemented.
9. `[₹1 REFUND OR TRIAL FEE DECISION APPROVED BY OWNER]` — whether the ₹1 authorization charge is refunded automatically (`authorization_amount_refund: true`) or retained as a trial fee (`false`, current code default).
10. `[REFUND CONDITIONS APPROVED BY OWNER]` — refund eligibility, window, and processing rules.
11. `[ACCESS GRACE PERIOD APPROVED BY OWNER]` — access duration after cancellation/expiry/failed debit.
12. Confirmation of the commercial schedule (₹1 authorization, ₹99 first debit ~7 days later, ₹99 monthly recurring) and authorization of sandbox testing.

No legal decision was made by this run; pages are drafts and not legal advice or verified compliance.

## Phase G — Tests run and exact outcomes (Phase J final run)

| Command | Exit | Summary |
| --- | --- | --- |
| `npm ci --no-audit --no-fund` | 0 | Installed from committed lockfile |
| `npm run typecheck` | 0 | No TypeScript errors |
| `npm run lint` | 0 | No ESLint errors/warnings |
| `RUN_DB_TESTS=true npm test` | 0 | 4 files, **22 tests passed** (security 9, Cashfree 7, legal 3, local PostgreSQL integration 3) |
| `npm run build` | 0 | Production build succeeded; all pages dynamic + `ƒ Proxy (Middleware)` |
| `npm audit --omit=dev --audit-level=high` | 0 | 0 vulnerabilities |

Local HTTP smoke checks: `/api/health` 200; `/`, `/privacy`, `/terms`, `/subscription`, `/refund`, `/cancellation`, `/support`, `/learn`, `/admin/login` 200; `/api/public/site-data` 200; `/api/student/session` 200; `/api/student/enrollments` & `/api/payments/status` 401; `/api/payments/webhook` 503 when disabled; cross-origin `/api/auth/login` 403; invalid admin login 401; seeded admin login 200; `/api/admin/overview` 200 with cookie; logout 200 then 401.

**NOT RUN / BLOCKED**: Cashfree sandbox transaction (credentials + adult approval), Vercel production deployment (approval), host/WAF rate-limit verification, headless-browser responsive UI suite (no browser installed).

## Phase H — Documentation and handoff

- **VERIFIED**: Updated `README.md` (nonce CSP, routes, security, Cashfree disabled), `DEPLOYMENT.md` (step-by-step Vercel production procedure + application, additive DB, and payment rollback plans), `.env.example` (placeholders only), `.github/workflows/ci.yml` (`npm ci` + unit tests), and this `AEGIS_X_REPORT.md`. No secrets in docs or report.

## Phase J — Final release readiness review (2027-01-01)

| Check | Status |
| --- | --- |
| PR #1 status | VERIFIED: merged by repository owner at `2027-01-01T06:39:34Z` into `main` as `73ad09d`; this agent did not merge it |
| Phase J delivery | VERIFIED: committed/pushed on feature branch only; new PR targeting `main`, not merged (URL in final handoff) |
| `main` state | VERIFIED: `73ad09d` (only change is the owner's PR #1 merge; Phase J did not push to `main`) |
| CI `verify` check on PR #1 | VERIFIED (success) |
| Typecheck / lint / unit+DB tests / build / prod audit | VERIFIED (exit 0; 22/22 tests; 0 vulnerabilities) |
| Nonce-based CSP without `script-src 'unsafe-inline'` | VERIFIED (production server header + HTML nonce match on 4 routes) |
| Cashfree webhook signature, state machine, ledger, entitlement logic | VERIFIED (unit + local DB integration with synthetic data) |
| Cashfree sandbox API / real webhook delivery | BLOCKED (credentials + adult approval) |
| Legal pages finalized | BLOCKED (12 unresolved owner decisions) |
| Production deployment | BLOCKED (owner approval; deliberately avoided) |
| Host/WAF edge rate limiting | BLOCKED (host-level configuration) |
| All environment variables documented | VERIFIED |
| Secrets absent from Git history and artifacts | VERIFIED |
| Live payments and AutoPay still disabled | VERIFIED |

**Final status: BLOCKED BY OWNER APPROVAL** — safe engineering work and local/production-build verification are complete; legal finalization, Cashfree sandbox/live activation, host WAF configuration, and production deployment require explicit adult account-holder approval.
