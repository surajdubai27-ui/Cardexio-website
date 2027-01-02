# CARDEXIO Data Retention & Privacy Map — 2027-01-02

Privacy page (DRAFT) ke claims is map se match hone chahiye — owner approval se pehle
koi claim final nahi. Jo code mein hai wahi yahan likha hai.

## Personal data inventory

| Data | Table/field | Why | Retention |
|---|---|---|---|
| Student name/email/phone | `students` | Account + course access | **UNKNOWN owner rule chahiye** (account deletion policy banti hai to cascade sessions/enrollments delete honge — FK cascade verified schema mein) |
| Password hash | `students.password_hash` (scrypt) | Auth | Account life tak |
| Session tokens | `student_sessions` (SHA-256 hashed) | Login state | Expiry design; logout par delete |
| Support inquiries | `support_inquiries` (name/contact/message) | Support | **UNKNOWN** — owner retention period decide kare |
| Payment records | `payment_subscriptions`, `payment_events`, `payment_ledger` (provider ids, amounts, statuses) | Entitlement + reconciliation | Provider/legal obligations ke hisaab se — owner rule pending; **card data stored hi nahi hota** |
| Admin audit logs | `admin_audit_logs` | Sensitive action trail | UNKNOWN owner rule |
| Rate limit buckets | `rate_limit_buckets` | Abuse prevention | Window-based, purane rows expire hote hain (design) |

## Cookies/analytics

- Sirf auth session cookies (HttpOnly) — koi analytics/tracker nahi hai abhi.
- Agar analytics aaye (owner decision) → consent + privacy update PEHLE, tracker baad mein.

## Third parties (data flows)

PostgreSQL host (provider UNKNOWN-confirm), Vercel (hosting), Cashfree (payments, jab live),
MediaFire (APK download — user wahan jata hai, data sharing user-initiated).
Privacy page mein yahi list plain bhasha mein owner-approved version hoga.

## Open owner questions (legal review)

1. Account deletion par kya hoga (data erase vs anonymise, payment records ka retention legal need)?
2. Support inquiries kitne din rakhen?
3. Privacy contact (data-protection email) — support email hi hoga ya alag?
Priyacy page ke technical words (PostgreSQL/scrypt/HttpOnly) transparency ke liye rakhe gaye hain —
owner review par plain-language summary add ho sakti hai, accuracy kam nahi hogi.
