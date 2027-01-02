# CARDEXIO Security Review — 2027-01-02 (code-level, session evidence)

Scope: source inspection + local tests. External pentest nahi hua (out of scope);
koi credential/token/private data is report mein nahi hai.

## Verified controls (evidence ke saath)

| Control | Implementation | Evidence |
|---|---|---|
| CSP | Per-request nonce CSP (`src/proxy.ts`, CSPRNG nonce, strict-dynamic); static security headers next.config (nosniff, DENY frame, referrer, permissions-policy) | code |
| Session cookies | `httpOnly, sameSite=lax, secure(in production)` — admin + student dono | `src/lib/auth.ts`, `student-auth.ts` (grep) |
| Passwords | Salted scrypt (64B key, 16B salt), dummy verify timing ke liye | `src/lib/password.ts` |
| Rate limiting | Fail-closed: DB unavailable ho to auth endpoints block (429/503 path) | `src/lib/rate-limit.ts` + tests |
| Webhook authenticity | HMAC-SHA256 over `timestamp+rawBody`, `crypto.timingSafeEqual` compare; timestamp window | `src/lib/cashfree.ts:257-263` |
| Payment integrity | Amount/currency/status validation, idempotency + dedupe ledger, stale-event guard, entitlements sirf verified webhook se | synth HTTP 14/14 (TEST_EVIDENCE #9) |
| Payment gates | Disabled-by-default; sandbox-only config; **production env par hard-block** | `cashfree.ts` untouched this session (diff zero) |
| Input validation | Zod schemas (validation.ts), length caps forms mein | code + security tests (9 in suite) |
| CSRF | State-changing admin APIs par origin/token checks (request-security) | prior Phase-J evidence + tests |
| Audit logging | Admin/payment events audit table (awaited writes) | prior evidence |
| Error handling | DB-down par safe defaults; visitors ko connection details leak nahi | `site-data.ts` |
| Dependencies | `npm audit --omit=dev --audit-level=high` = **0 vulns** | run ~14:44 UTC |
| Secrets in repo | Pattern scan CLEAN; `.env.local` gitignored; env values kabhi print nahi ki | scan result |
| Public routes | robots disallow `/admin`, `/api/*` sensitive zones (prod VERIFIED) | fetch 14:41 |

## Observations / gaps (not failures, tracked)

1. **All routes `ƒ` dynamic** (nonce CSP ki wajah se): CDN caching nahi milta —
   TTFB/perf tradeoff. Security sahi direction hai; optimization (edge cache
   rules) ek alag design decision hai, owner/security review ke saath.
2. **Privacy page technical accuracy** (scrypt/PostgreSQL/HttpOnly words) legal
   transparency ke liye rakha hai — customer copy rule se exempt, lekin owner
   approval ke time plain-language summary add kar sakte hain.
3. **Legal placeholders public par hain** (`[LEGAL BUSINESS NAME]` ×4,
   `[BUSINESS ADDRESS]` ×4, `[SUPPORT EMAIL]` ×8 legal pages par) — ye DRAFT
   markers hain jab tak owner facts nahi aate. Cashfree submission se PEHLE
   inhe bharna **mandatory** hai (provider ke liye bhi, users ke liye bhi).
4. **PR preview deployments** (Vercel): protection setting is session mein
   verify nahi hui — owner Vercel dashboard mein preview protection ON confirm karein.
5. **Image optimization ON (new)**: Vercel transformed-images quota plan-based
   hai; traffic scale par cost check karein. Security impact: sirf apni `/images` serve hoti hain (`remotePatterns` config maujood hai, koi user-input URL optimize nahi hota).
6. **No analytics trackers** — privacy-positive; consent system tabhi chahiye
   jab analytics add ho (Roadmap S).

## Verdict

Security gate (code-level): **PASS with tracked gaps** (items 3–4 owner actions hain,
code defects nahi). Payments ke liye readiness iska matlab nahi — wo
CASHFREE_READINESS.md mein alag se BLOCKED hai owner facts par.
