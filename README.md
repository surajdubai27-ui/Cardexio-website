# CARDEXIO Official Website

Mobile-first official website, student learning portal, and admin workspace built with **Next.js App Router, TypeScript, PostgreSQL, Drizzle ORM, Zod, and Tailwind CSS**. PostgreSQL is the only datastore; Firebase is not integrated or initialized.

## Requirements

- Node.js 20.9+ (22 LTS recommended)
- PostgreSQL 14+
- npm

## Local setup

1. `npm install` (uses the committed `package-lock.json`)
2. Copy `.env.example` to `.env.local` and set `DATABASE_URL` and `NEXT_PUBLIC_SITE_URL`.
3. Apply the schema: `npm run db:push`
4. (Optional but recommended) Set `ADMIN_EMAIL`, `ADMIN_PASSWORD` (12+ characters), and `ADMIN_NAME`, then run `npm run db:seed` to create the first admin and default public content. Do not commit `.env.local`.
5. Start development: `npm run dev`

Open `http://localhost:3000`. Admin sign-in: `/admin/login`. Student portal: `/learn`.

Android / Termux workflow: install Node.js 22 LTS and PostgreSQL via `pkg install`, run the same `npm install`, `npm run db:push`, `npm run db:seed`, and `npm run dev` commands from this directory. Use a managed PostgreSQL instance with TLS for anything beyond local testing.

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Production server |
| `npm run typecheck` | TypeScript check |
| `npm run lint` | ESLint |
| `npm test` | Vitest unit tests |
| `RUN_DB_TESTS=true npm test` | Unit + local PostgreSQL integration tests |
| `npm run db:push` | Apply additive Drizzle schema to PostgreSQL |
| `npm run db:seed` | Seed neutral defaults and optionally create the first admin |

## Routes

- Public: `/`, `/courses/[slug]`, `/privacy`, `/terms`, `/subscription`, `/refund`, `/cancellation`, `/support`
- Student: `/learn` (registration/login, verified enrollments, lessons)
- Admin: `/admin`, `/admin/login`
- Health: `/api/health` (returns success only when PostgreSQL responds)
- Auth: `/api/auth/{login,logout,session,setup}`, `/api/student/{register,login,logout,session,enrollments}`
- Payments (disabled by default): `/api/payments/{status,create-subscription,webhook}`
- Admin APIs: `/api/admin/*`, including `/api/admin/lessons` and `/api/admin/grants`

## Security model

- Salted scrypt password hashing for admins and students; SHA-256 hashed random session tokens in PostgreSQL; HttpOnly, SameSite=Lax cookies with 7-day expiry and rotation on sign-in.
- PostgreSQL-backed distributed fixed-window rate limiting (`rate_limit_buckets`), failing closed if the database is unavailable. In-memory limiters are not used as a production guarantee.
- Same-origin/CSRF checks (`Origin`, `Referer`, `Sec-Fetch-Site`) on state-changing browser requests.
- Transaction advisory lock and rate limiting on initial admin setup to prevent bootstrap races.
- Generic login errors and equivalent dummy scrypt work for unknown accounts to reduce enumeration.
- Admin mutation audit logs (`admin_audit_logs`) with pseudonymous daily-hashed IP addresses; raw IPs are never stored.
- Strict per-request nonce-based Content-Security-Policy in production via `src/proxy.ts` (`script-src 'self' 'nonce-...' 'strict-dynamic'`, no `'unsafe-inline'` for scripts), plus hardened response headers. `style-src` retains `'unsafe-inline'` for React inline style attributes; all pages render dynamically so every HTML response gets a fresh nonce.
- Host/WAF rate limiting is still recommended at the edge for `/api/auth/login` and `/api/auth/setup`.

## Learning platform and data integrity

Student accounts, lessons, enrollments (`admin_grant` or `verified_payment` only), subscription state, payment ledger, and webhook event deduplication are defined in `src/db/schema.ts`. Browser redirects or query parameters never unlock lessons; `/api/courses/[slug]/lessons` verifies an active enrollment server-side. Active paid membership grants access to all currently published catalog courses; administrator grants can target individual courses via `/api/admin/grants`.

## Cashfree readiness (NOT ACTIVE)

Official Cashfree Subscriptions API `2025-01-01` supports the proposed model: PERIODIC ₹99 monthly plan, `authorization_details.authorization_amount: 1`, and `subscription_first_charge_time` ~7 days later. Webhook signature verification uses `Base64(HMAC-SHA256(x-webhook-timestamp + rawBody, secret))` with a 5-minute replay window and `x-idempotency-header`/event-ID deduplication.

**Payments, AutoPay, and production webhooks are disabled in code.** Sandbox testing requires all `CASHFREE_*` variables plus `CASHFREE_ENABLED=true` and `CASHFREE_ENV=sandbox`. `CASHFREE_ENV=production` is explicitly blocked pending adult account-holder approval. No real charge, mandate, KYC, or live webhook activation has been performed.

## Legal drafts

`/privacy`, `/terms`, `/subscription`, `/refund`, `/cancellation`, and `/support` are drafts marked **DRAFT / OWNER APPROVAL REQUIRED** with explicit placeholders for legal business name, adult account holder, support contacts, address, refund conditions, and jurisdiction. They are not legal advice or verified compliance.

## Content accuracy

The database seeds neutral placeholders only. Add verified courses, lessons, screenshots, prices, support contacts, social links, and redeem information from `/admin`. Review `AEGIS_X_REPORT.md` for the full audit, test evidence, and owner approval gates.
