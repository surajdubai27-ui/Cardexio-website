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

## Deployment and rollback

Deploy as a Next.js Node.js application with persistent PostgreSQL connectivity and TLS. Configure secrets in the host's environment, then run `npm run db:push`, `npm run db:seed`, and `npm run build`. Roll back by redeploying the previous commit and restoring the pre-migration database backup if needed. Do not merge the delivery PR or deploy production without explicit owner approval.

## Owner approval checklist

1. Approve or replace every placeholder in the legal draft pages.
2. Confirm ₹1 authorization refund/trial treatment, ₹99 schedule, refund conditions, cancellation terms, and access grace period.
3. Verify APK download URL, compatibility, courses, lessons, screenshots, prices, support contacts, and redeem code details in `/admin`.
4. Set the production canonical URL and configure WAF/edge rate limiting.
5. Authorize Cashfree sandbox testing, and separately authorize any production activation.
