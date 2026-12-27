# CARDEXIO Source Audit

## Selected architecture

PostgreSQL only. Firebase client initialization, Firebase environment detection, and Firebase dashboard status have been removed from the website source. The Android application is not modified by this website archive.

## Changes made

- Removed the optional Firebase status helper and its UI/API references.
- Added a PostgreSQL-only README and deployment guide.
- Added `.env.example` with placeholders only.
- Added `.gitignore` rules for local env files, credentials, databases, archives, and build output.
- Changed Drizzle configuration to read `DATABASE_URL` from `.env.local` or `.env` rather than using a hardcoded local database URL.
- Added `db:push` and `db:seed` npm scripts.
- Added dotenv loading at the database module boundary so the seed command can read `.env.local` before requiring `DATABASE_URL`.

## Static checks performed

- `package.json` and `tsconfig.json` parse as valid JSON.
- All relative and `@/` local imports found by the static scan resolve to project files.
- No Firebase integration code or Firebase environment variable references remain under `src/`.
- No binary files or environment files were present in the uploaded source archive.

## Checks not completed

The dependency installation attempt timed out in this environment. Therefore `npm run typecheck`, `npm run lint`, and `npm run build` have **not** been run successfully. Do not treat this archive as production-build-verified until those commands pass on a machine with npm registry access and a valid PostgreSQL `DATABASE_URL` available for the build environment.

## Production items still required

- Supply a managed PostgreSQL database URL through the hosting provider's secret environment settings.
- Create the initial admin using the documented seed workflow; never commit admin credentials.
- Add rate limiting at the hosting/WAF layer for admin login and setup endpoints before public launch.
- Verify APK download details, support contacts, courses, prices, screenshots, redeem-code details, privacy policy, and terms before publishing.
