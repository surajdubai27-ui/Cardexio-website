# CARDEXIO Official Website

A mobile-first official website and admin workspace built with **Next.js App Router, PostgreSQL, Drizzle ORM, and server-side admin sessions**. This project intentionally uses PostgreSQL only. It does not initialize or connect to Firebase.

## Requirements

- Node.js 20.9 or newer (use a current supported LTS release)
- PostgreSQL 14 or newer
- npm

## Local setup

1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env.local` and set `DATABASE_URL`.
3. Apply the schema: `npm run db:push`
4. (Optional) Set `ADMIN_EMAIL`, `ADMIN_PASSWORD` (12+ characters), and `ADMIN_NAME`, then run `npm run db:seed` to create the initial admin and default public content.
5. Start development: `npm run dev`

Open `http://localhost:3000`. Admin sign-in is at `/admin/login`.

## Scripts

- `npm run dev` - development server
- `npm run build` - production build
- `npm run start` - production server
- `npm run lint` - ESLint
- `npm run typecheck` - TypeScript check
- `npm run db:push` - apply Drizzle schema to PostgreSQL
- `npm run db:seed` - seed defaults and optionally create the first admin

## Deployment

Deploy as a **Next.js Node.js application** on a host that supports persistent PostgreSQL connections. Configure `DATABASE_URL` and `NEXT_PUBLIC_SITE_URL` in the host's environment settings, then run `npm run db:push` and `npm run db:seed` once against the production database. Do not commit `.env.local` or any database credentials. Use a managed PostgreSQL provider with TLS and connection limits suitable for serverless deployments.

The application health endpoint is `/api/health`; it returns success only when PostgreSQL can execute a simple query.

## Admin security notes

- Admin passwords are stored as salted scrypt hashes.
- Session tokens are random, stored hashed in PostgreSQL, and sent in HttpOnly, SameSite=Lax cookies.
- `ADMIN_SETUP_TOKEN` is optional and protects the one-time HTTP setup endpoint. Prefer creating the initial admin through the seed script. Keep `ALLOW_INITIAL_ADMIN_SETUP` disabled in production.
- Use a strong unique admin password and restrict database access. Add host-level rate limiting/WAF protection to `/api/auth/login` and `/api/auth/setup` before exposing the admin login publicly.

## Content accuracy

The database seeds neutral placeholders only. Add verified courses, screenshots, prices, support contacts, social links, and redeem information from the admin workspace. The website does not claim to validate or redeem codes in the Android app. Review `/privacy` and `/terms` for your actual legal and operational practices before launch.
