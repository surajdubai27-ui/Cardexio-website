# CARDEXIO Backend Architecture — 2027-01-02 (Next.js + PostgreSQL + Drizzle; Supabase out of scope)

## Stack (package.json verified)

Next.js (App Router, React), PostgreSQL via `pg` + Drizzle ORM, zod validation,
lucide icons, fontsource self-hosted fonts. Koi second DB/auth/storage nahi — aur zaroorat ka saboot bhi nahi mila.

## Runtime map

| Layer | Implementation | Trust notes |
|---|---|---|
| Proxy/middleware | `src/proxy.ts` — per-request nonce CSP on every HTML response | Isi liye saare HTML routes `ƒ` dynamic (cache tradeoff documented) |
| Pages | Server components + `getPublicSiteData()` (DB → safe defaults fallback) | DB-down par bhi 200 (VERIFIED this session) |
| Student auth | Custom: scrypt passwords, hashed session tokens (SHA-256 at rest), HttpOnly+SameSite=Lax+Secure cookies | `lib/student-auth.ts` |
| Admin auth | Alag session system, `requireAdminApi` har admin route par (13/13 VERIFIED) | UI hiding ≠ authz; server guard hai |
| Rate limiting | DB-backed buckets, fail-closed degraded mode | `lib/rate-limit.ts` |
| Payments | Cashfree Subscriptions server-only (`lib/cashfree.ts`), webhook raw-body verify | Dekho PAYMENT_ARCHITECTURE |
| Media | `public/images` + Next image optimization (ON now) | Koi upload-to-storage flow nahi |
| Background jobs | Koi cron/queue nahi | Reconciliation polling abhi nahi (gap RQ-13) |
| Logging | `admin_audit_logs` table (admin/payment sensitive actions), generic console errors | Monitoring vendor nahi (plan: SAFE_LOGGING doc) |

## Connection safety

- `DATABASE_URL` sirf server env; client bundle mein kabhi nahi (secret scan + code structure).
- Drizzle prepared queries (SQL injection surface minimal; zod input validation upar).
- Pool: `pg` Pool in `db/index.ts`; serverless par Vercel+Postgres pooling provider-side
  settings owner confirm kare (backup doc mein UNKNOWN item).
- Transactions: payment-events multi-table updates transaction mein (prior Phase-J verified;
  is session mein code untouched).

## Roles (authorisation model)

Unauthenticated visitor < Student < Admin. Webhook identity = Cashfree server (HMAC verified,
koi user session nahi). Support operator jaisa alag role nahi hai — admin hi support-inquiry
rows dekhta hai (admin guard). Role matrix detail: AUTH_STUDENT_ADMIN_VERIFICATION.md.
