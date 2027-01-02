# CARDEXIO Database Schema & Invariants — 2027-01-02 (src/db/schema.ts inspected)

## Tables (19)

`admin_users, admin_sessions, site_settings, offers, courses, membership_tiers,
app_screenshots, faqs, support_inquiries, admin_audit_logs, rate_limit_buckets,
students, student_sessions, lessons, payment_events, payment_subscriptions,
payment_ledger, enrollments`

## Key invariants (DB-enforced, grep-verified this session)

| Invariant | Constraint |
|---|---|
| Ek email = ek admin / ek student | `email.unique()` dono tables |
| Session token at rest hashed | `student_sessions.id` = SHA-256 hash (PK), FK cascade on student delete |
| Ek provider event sirf ek baar process | `payment_events.provider_event_id UNIQUE NOT NULL` |
| Ek subscription id ek hi row | `payment_subscriptions.provider_subscription_id UNIQUE` |
| Student ko course sirf ek enrollment | `enrollments_student_course_uidx` unique (student, course) |
| Course slug unique; tier code unique | unique constraints |
| Ledger → subscription FK cascade; enrollment→course FK cascade | `.references(..., onDelete: cascade)` |
| Query indexes | subs(student,status), enrollments(student,status), sessions(student), lessons(course), audit(created_at), ledger(subscription) |

## Sensitive fields

- Passwords: scrypt hashes (`password_hash`) — plain kabhi nahi.
- Session tokens: hashed at rest; raw cookie sirf client ke paas.
- Payment tables: provider ids, amounts (paise), statuses — **card data ke liye koi column hi nahi**.
- Support inquiries: name/contact/message (customer jo deta hai) — privacy map mein retention UNKNOWN owner item.

## Query-pattern index check

Real patterns: subscription by student (indexed ✓), by status pending-scan (indexed ✓),
enrollment by student+status (indexed ✓), events by provider id (unique ✓).
Naye indexes is session mein NAHI jode — indiscriminate indexing se bacha gaya.

## Orphan/consistency (local DB, read-only checks this session)

- Synthetic test rows cleanup ke baad: student/enrollment/payment synthetic rows delete VERIFIED.
- Prod DB read-only inspection is session mein nahi hua (owner approval+access chahiye) — UNKNOWN items:
  orphan rows, stuck pending count. Runbook mein safe read-only queries listed hain (owner chalaye).
