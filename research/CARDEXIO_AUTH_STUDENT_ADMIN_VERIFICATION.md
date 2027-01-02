# CARDEXIO Auth / Student / Admin Verification — 2027-01-02

Methods: source sweep + runtime tests on local prod build (synthetic student, cleaned up).
Real student accounts kabhi access nahi kiye gaye.

## Student flows (AUTH-001..010)

| ID | Check | Result | Evidence |
|---|---|---|---|
| AUTH-001 | Anon student-only content blocked | PASS | `/api/student/enrollments` anon → 401 (runtime) |
| AUTH-002 | Student own content | PASS | Register synthetic → enrollments 200 `courses:[]` |
| AUTH-003 | Dusre student ka data | PASS by design | Queries session student.id se scoped hain (code); cross-user test pending |
| AUTH-004 | Student → admin API blocked | **PASS (runtime)** | Student cookie + `/api/admin/overview` → 401 |
| AUTH-005 | Admin role server-side | PASS | 13/13 admin routes `requireAdminApi` (source sweep + test guard) |
| AUTH-006 | Session expiry | PARTIALLY | Expiry design code mein; timed expiry test pending |
| AUTH-007 | Logout invalidation | PARTIALLY | deleteAdminSessionByToken / student equivalent code mein; runtime logout-then-reuse test pending |
| AUTH-008 | Password reset | N/A-UNKNOWN | Reset flow implementation status: koi reset route promoted nahi hai (route list dekho) — agar chahiye to owner decision ke saath bane |
| AUTH-009 | Rate limits auth routes | PASS | Fail-closed limiter (prior tests + code) |
| AUTH-010 | No secret in client bundle | PASS | Secret scan clean; env server-only |

## Registration/login behaviour

- Duplicate email → "An account with this email already exists" (enumeration tradeoff:
  helpful UX vs info leak — rate limited hai; documented risk, accepted design).
- Passwords scrypt hashed; dummy-verify timing-safe path (prior verified).
- Cookies: HttpOnly + SameSite=Lax + Secure(production) dono auth systems par.

## Entitlements (source of truth)

`enrollments` table. Grant sirf verified webhook (ACTIVE) ya admin grant se.
Pending payment ≠ access (synth VERIFIED). Direct URL access lessons API par bhi
entitlement check hoti hai (`/api/courses/[slug]/lessons` — prior verified).
Expired/cancelled → enrollment revoke (synth VERIFIED for cancel).

## Admin dashboard

Entry `/admin/login` + `/admin`; role guard server-side; sensitive writes audit-logged
(prior Phase-J). Gap: publishing workflow mein "owner-verified" label ki kami —
admin koi bhi fact publish kar sakta hai; governance doc dekho (CARDEXIO_ADMIN_CONTENT_GOVERNANCE).
