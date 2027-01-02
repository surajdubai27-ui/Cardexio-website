# CARDEXIO Payment State Machine — 2027-01-02 (code-derived, synthetic-verified)

Provider states hamare codes mein Cashfree Subscriptions (2025-01-01) ke status values se
map hote hain. Jo naam provider somethings aur deta hai, wo yahan invent nahi kiya gaya.

## Subscription lifecycle (payment_subscriptions.status)

```
pending ──(valid webhook ACTIVE/payment success)──► active ──► course access granted (enrollments)
   │                                                    │
   │                                                    ├──(CANCELLED event)──► cancelled ──► enrollment revoked
   └──(payment failed/declined event)──► (failed path: koi grant nahi)
```

- **pending:** create-subscription ne row banayi; Cashfree checkout/mandate complete nahi.
  Access: **koi nahi** (enrollment nahi banti).
- **active:** verified webhook (signature + amount + currency match) ke baad hi.
  Access: enrollments row(s) active; ledger mein 1 entry per provider event.
- **cancelled:** CANCELLED event valid signature ke saath → enrollment revoked.
  Baad mein aaya stale ACTIVE event (`stale_event`) state ko wapas nahi laata (synth VERIFIED).
- **failed/declined:** koi grant nahi; customer ko non-sensitive guidance.

## Event ordering rules (code-enforced)

1. Duplicate (same providerEventId) → `duplicate`, DB unique constraint bhi rokta hai.
2. Stale (purana event naye final state ke baad) → `stale_event`, no state change.
3. Unknown subscription → `unknown_subscription`, 200 (provider retry band), koi grant nahi.
4. Amount/currency mismatch → 400 `invalid_payload`, koi state change nahi.
5. Invalid signature → 401, DB touch hi nahi hota (verify pehle).

## Refund/cancellation (documented, live-untested)

- Cancellation event → subscription cancelled + enrollment revoke (policy-approved rule ke hisaab se;
  grace period owner-pending hai — code default values owner approval ke bina final nahi).
- Refund: provider REFUND_STATUS webhook aane par ledger/enrollment update hona chahiye;
  synthetic refund-event HTTP test **pending** hai (PAY-018 PARTIALLY). Live refund kabhi issue nahi kiya.
- Customer cancellation route: subscription page disclosure + support (owner-approved
  final route/wording pending hai plans ke saath).

## Reconciliation

- Authoritative source: signed webhook + `payment_ledger` rows.
- Manual stuck-pending detection: `payment_subscriptions.status='pending'` query se mil sakta hai
  (admin/SQL). Automated polling (RQ-13) abhi code mein nahi — documented gap.
- Log safety: ledger mein provider ids + amounts; card data kabhi store nahi hota (schema mein field hi nahi).
