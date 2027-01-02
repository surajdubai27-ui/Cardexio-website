# CARDEXIO Payment Architecture Map — 2027-01-02 (code-verified)

Cashfree **Subscriptions** product (API version 2025-01-01 payload shape), server-side only.
Payments default-DISABLED; production hard-blocked. Koi code is session mein badla nahi
(b sirf guards/tests/UI-truth).

```
Customer (browser)
  │  POST /api/payments/create-subscription   [same-origin, student session, rate-limit 5/hr]
  ▼
Next.js API ──► buildCreateSubscriptionPayload (src/lib/cashfree.ts)
  │              plan constants server-side (CARDEXIO_MONTHLY_PLAN): amounts plan se,
  │              customer ka bheja amount schema mein hai hi nahi (zod: planCode + acceptDisclosure=true)
  │           ► payment_subscriptions row (pending, providerSubscriptionId unique)
  │           ► Cashfree sandbox API (enabled && sandbox hone par hi; warna 503 disabled)
  ▼
Cashfree hosted flow ──► browser redirect back (return URL = getSiteUrl, PR #4)
  │   ⚠️ return/query payment ka saboot NAHI hai
  ▼
Webhook POST /api/payments/webhook  (Cashfree server → raw body)
  │  1) signature verify: HMAC-SHA256(timestamp+rawBody, webhook secret) Base64,
  │     timingSafeEqual, 5-min replay window — DB access se PEHLE
  │  2) payload validate (amount/currency/status strict)
  │  3) payment_events insert (providerEventId UNIQUE = dedupe invariant)
  │  4) transaction: subscription state + ledger + enrollment grant/revoke
  ▼
Entitlement: enrollments table = access source of truth (JS/UI sirf padhta hai)
Status page reads DB only (GET /api/payments/status, read-only, verified)
Refund/cancel: code paths documented in STATE_MACHINE; live refund kabhi test nahi hua
```

## Files & tables

| Layer | Files | Tables |
|---|---|---|
| Create | `api/payments/create-subscription/route.ts`, `lib/cashfree.ts` (payload builder + env gates) | `payment_subscriptions` |
| Webhook | `api/payments/webhook/route.ts`, `lib/payment-events.ts` | `payment_events` (id), `payment_ledger`, `enrollments` |
| Status | `api/payments/status/route.ts` (read-only) | `payment_subscriptions`, `enrollments` |
| Entitlement | `lib/entitlements.ts` | `enrollments` (unique student+course) |
| Env names (values kabhi nahi) | `CASHFREE_ENABLED, CASHFREE_ENV, CASHFREE_APP_ID, CASHFREE_SECRET_KEY, CASHFREE_WEBHOOK_SECRET, NEXT_PUBLIC_SITE_URL` | — |

## Trust boundaries

- Browser kabhi amount/status/userId decide nahi karta (schema + session identity).
- Webhook hi access deta hai; signed event ke bina koi grant path nahi.
- Admin visibility: admin APIs `requireAdminApi` guarded (13/13 routes verified).
- Test vs prod: `CASHFREE_ENV` + enabled flag dono chahiye production call ke liye;
  prod env par hard-block hai code mein (is session mein untouched, diff-verified).
