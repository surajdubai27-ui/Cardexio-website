# CARDEXIO Official Website - Deployment Guide

## Architecture

This project uses **Next.js App Router + PostgreSQL + Drizzle ORM**. Admin authentication and sessions are managed by the website using PostgreSQL. **Firebase is not integrated, initialized, or required by this project.** No Firebase credentials should be added to this repository or deployment environment.

## Required environment variables

```env
DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/DATABASE?sslmode=require
NEXT_PUBLIC_SITE_URL=https://your-production-domain.example
```

For first-admin creation through the seed script, also configure these temporarily or in a secure deployment environment:

```env
ADMIN_EMAIL=owner@example.com
ADMIN_PASSWORD=use-a-unique-password-at-least-12-characters
ADMIN_NAME=CARDEXIO Owner
```

Never commit `.env`, `.env.local`, database URLs, passwords, or setup tokens. `.env.example` contains names and placeholders only.

## Database setup

```bash
npm install
npm run db:push
npm run db:seed
npm run build
```

Run schema push and seed once against the intended database. The seed script is designed to avoid duplicate default records and creates the first admin only when valid `ADMIN_EMAIL` and `ADMIN_PASSWORD` values are present.

## Admin access

- Admin page: `/admin`
- Login page: `/admin/login`
- Prefer the CLI seed workflow for the first admin.
- The optional HTTP setup endpoint requires `ADMIN_SETUP_TOKEN` unless open setup is explicitly enabled. Keep `ALLOW_INITIAL_ADMIN_SETUP` unset or `false` in production.
- Configure rate limiting at the hosting/WAF layer for login and setup endpoints before public launch.

## Deployment requirements

Deploy on a Node.js host with PostgreSQL connectivity. Set `DATABASE_URL` and `NEXT_PUBLIC_SITE_URL` in the provider's environment settings. Use a managed PostgreSQL database with TLS. Confirm the provider's connection limits and configure pooling if the host uses serverless functions.

Health check: `GET /api/health` verifies PostgreSQL connectivity.

## Owner configuration still required

1. Enter verified courses, screenshots, membership prices, benefits, and support details in `/admin`.
2. Replace the placeholder redeem code and activate the offer only after verifying the real code and its conditions. Code redemption itself remains in the Android app; this website does not independently unlock courses.
3. Verify the APK download URL and Android compatibility before advertising them.
4. Review `/privacy` and `/terms` against the real service and applicable legal requirements.
5. Set the production canonical URL before launch.
