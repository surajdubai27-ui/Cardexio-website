# CARDEXIO Safe Logging & Monitoring — 2027-01-02

## Current state (verified code)

- Webhook errors: generic console.error (message only) — payload/secret log nahi hota ✓
- Admin sensitive actions: `admin_audit_logs` (prior verified) — kon, kab, kya change.
- Payment transitions: `payment_ledger` + `payment_events` rows = investigation trail.
- Koi monitoring vendor/analytics nahi hai (privacy-positive; visibility kam).

## Redaction rules (jo hamesha follow honge)

Kabhi log mat karo: secrets, webhook signatures, passwords, OTPs, full phone/email
jahan zaroorat nahi, raw webhook payload (personal data ho sakta hai).
Safe references: provider subscription id, payment id (last bytes), event outcome enum
(processed/duplicate/stale_event), student id (internal).

## Proposed signals (incremental, bina naya paid vendor — owner approval par)

Dashboard/SQL checks se shuru karo (admin panel me count dikhana future work hai):
1. Order-create failures spike (503/429 counts)
2. Webhook invalid-signature attempts
3. Stuck pending subscriptions (status=pending purane > 1 din) — query ready hai
4. Duplicate/stale event counts
5. Admin auth failures (401s)
6. DB-down degraded banner frequency (health endpoint exists: `/api/health`)

## Alert starting point (manual, pehle)

Har hafte owner 10-minute check: pending stuck list + invalid webhook count.
Alert automate karna ho to Vercel/DB provider ke built-in alerts pehle dekho —
naya vendor tabhi jab owner approve kare (Roadmap S).
