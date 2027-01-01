# CARDEXIO Official Website — Deployment Guide

## Architecture

Next.js App Router + PostgreSQL + Drizzle ORM. Admin and student sessions are stored in PostgreSQL. **Firebase is not integrated, initialized, or required.**

## Environment variables

Required:
```env
DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/DATABASE?sslmode=require
NEXT_PUBLIC_SITE_URL=https://your-production-domain.example
```

Initial admin via CLI seed (set temporarily, then remove from the host's environment after seeding):
```env
ADMIN_EMAIL=owner@example.com
ADMIN_PASSWORD=use-a-unique-password-at-least-12-characters
ADMIN_NAME=CARDEXIO Owner
```

Optional security/payments (all placeholders; never commit real values):
```env
ADMIN_SETUP_TOKEN=replace-with-a-long-random-secret
ALLOW_INITIAL_ADMIN_SETUP=false
IP_HASH_SALT=replace-with-a-long-random-string
CASHFREE_ENABLED=false
CASHFREE_ENV=sandbox
CASHFREE_APP_ID=
CASHFREE_SECRET_KEY=
CASHFREE_WEBHOOK_SECRET=
```

Never commit `.env`, `.env.local`, database URLs, passwords, or provider secrets.

## Database setup and additive migration

```bash
npm ci
npm run db:push
npm run db:seed
npm run build
```

`npm run db:push` applies the additive AEGIS-X tables (`admin_audit_logs`, `rate_limit_buckets`, `students`, `student_sessions`, `lessons`, `payment_events`, `payment_subscriptions`, `payment_ledger`, `enrollments`) and indexes without dropping existing tables or columns. **Always take a database backup before running any migration.** Rollback is a manual, deliberate removal of only the additive tables after verifying no application writes depend on them; never drop production data or `public` tables.

Health check: `GET /api/health` verifies PostgreSQL connectivity.

## Cashfree sandbox setup (authorization gate)

1. Obtain adult account-holder approval for legal copy, ₹1 authorization treatment, ₹99 first debit after 7 days, ₹99 monthly recurring, refund/cancellation terms, and sandbox testing.
2. Configure sandbox credentials in the hosting provider's secret settings (`CASHFREE_ENABLED=true`, `CASHFREE_ENV=sandbox`, `CASHFREE_APP_ID`, `CASHFREE_SECRET_KEY`, `CASHFREE_WEBHOOK_SECRET`, `IP_HASH_SALT`).
3. In the Cashfree sandbox dashboard, register the **Subscriptions** webhook (`POST /api/payments/webhook`) under **Developers > Webhooks > Subscriptions** with API version `2025-01-01` and subscribe to subscription status/payment events. Main payment-gateway webhooks do not receive subscription events.
4. Test with sandbox UPI Autopay only. Verify signed webhooks, duplicate delivery, and entitlement grant/revoke. Never use production credentials or create real mandates.

`CASHFREE_ENV=production` is blocked in `src/lib/cashfree.ts` until explicit adult approval and separate deployment authorization.

## Admin and student access

- Admin: `/admin`, `/admin/login`. Prefer the CLI seed workflow for the first admin; keep `ALLOW_INITIAL_ADMIN_SETUP=false`.
- Student: `/learn`. Registration requires name, email, and a 10+ character password; mobile number is required before UPI AutoPay.
- Add host/WAF rate limiting for `/api/auth/login`, `/api/auth/setup`, and `/api/payments/webhook` before public launch.

## Production deployment procedure (requires explicit owner approval)

1. **Approve the PR and legal/payment gates** in `AEGIS_X_REPORT.md`. Do not merge or deploy without adult account-holder approval.
2. **Back up the production PostgreSQL database** (e.g. `pg_dump --format=custom --file=backup-$(date +%F).dump "$DATABASE_URL"`). Store the backup outside the repository; never commit it.
3. **Merge the reviewed PR into `main`** after checking the CI `verify` job and PR diff.
4. **Configure host environment secrets** (`DATABASE_URL`, `NEXT_PUBLIC_SITE_URL`, `IP_HASH_SALT`, optional `ADMIN_SETUP_TOKEN`; keep `CASHFREE_ENABLED=false` and `ALLOW_INITIAL_ADMIN_SETUP=false`). Never set real Cashfree keys in a public repo or client-side `NEXT_PUBLIC_*` variable.
5. **Apply additive schema once** against the production database from a trusted admin machine using the same `DATABASE_URL`: `npm ci && npm run db:push`. Then, only if no admin exists yet, run `npm run db:seed` with temporary `ADMIN_EMAIL`/`ADMIN_PASSWORD`, and remove those variables from the host afterwards.
6. **Deploy on Vercel (or equivalent Node.js host)**: import/connect the repository, set the environment variables above, use build command `npm run build` and Node.js 22. Confirm the deployment uses the Node.js runtime (not static export) so `src/proxy.ts` nonce CSP and PostgreSQL work.
7. **Post-deploy verification**:
   - `GET /api/health` returns `{"ok":true}`.
   - `GET /` returns `200` and the `Content-Security-Policy` header includes a fresh `'nonce-...'` and `'strict-dynamic'` with **no** `'unsafe-inline'` in `script-src`.
   - `GET /privacy`, `/terms`, `/subscription`, `/refund`, `/cancellation`, `/support`, `/learn`, `/admin/login` return `200`.
   - Cross-origin POST to `/api/auth/login` returns `403`; unauthenticated `/api/admin/overview` returns `401`.
   - `GET /api/payments/webhook` POST returns `503` while payments are disabled.
   - Configure edge/WAF rate limits for `/api/auth/login`, `/api/auth/setup`, `/api/student/register`, and `/api/payments/webhook`.

## Rollback plan

**Application rollback (no schema change):**
- In Vercel, open the deployment history and promote the previous healthy production deployment (or redeploy the previous `main` commit). No database change is needed because the additive tables are backward compatible with the prior application code, which ignores them.
- For a code-level revert, create a revert commit on a new branch/PR from `main` (never force-push or reset `main`).

**Database rollback (only if the additive migration must be undone):**
- Take a fresh `pg_dump` backup first. Rollback deletes the new tables and **all data in them**, so confirm no student, enrollment, or payment records need preservation.
- After stopping application writes (application rolled back), drop only the additive tables in dependency order:
  `enrollments`, `payment_ledger`, `payment_subscriptions`, `payment_events`, `lessons`, `student_sessions`, `students`, `rate_limit_buckets`, `admin_audit_logs`.
- Never drop or alter pre-existing tables (`admin_users`, `admin_sessions`, `site_settings`, `offers`, `courses`, `membership_tiers`, `app_screenshots`, `faqs`, `support_inquiries`).

**Payment rollback (if sandbox was enabled):**
- Set `CASHFREE_ENABLED=false` in host secrets and redeploy; remove the Subscriptions webhook endpoint in the Cashfree dashboard. Do not delete or cancel live mandates without the adult account holder's explicit instruction and a documented customer-notification plan.

## Owner approval checklist

1. Approve or replace every placeholder in the legal draft pages.
2. Confirm ₹1 authorization refund/trial treatment, ₹99 schedule, refund conditions, cancellation terms, and access grace period.
3. Verify APK download URL, compatibility, courses, lessons, screenshots, prices, support contacts, and redeem code details in `/admin`.
4. Set the production canonical URL and configure WAF/edge rate limiting.
5. Authorize Cashfree sandbox testing, and separately authorize any production activation.
