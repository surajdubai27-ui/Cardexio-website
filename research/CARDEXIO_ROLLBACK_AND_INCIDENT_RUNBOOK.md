# CARDEXIO Rollback & Incident Runbook — 2027-01-02

Agent rollback kabhi khud nahi chalega — ye runbook owner/operator ke liye hai.

## Rollback checklist (code)

1. **Last known good:** pichhla main commit jiska prod VERIFIED ho (abhi: PR #5 merge `a1f986b` content-level; PR #6 ke baad naya baseline likha jayega).
2. **DB compatibility:** additive-only schema changes → purana code naye schema par chalega. Destructive migration kabhi bina plan ke nahi (migration doc).
3. **Kaun rollback kare:** adult owner (Vercel dashboard deployment promote / git revert + merge). Agent guide karega, credentials owner ke paas.
4. **Customer impact:** rollback window mein payments disabled hi hain (koi live charge risk nahi abhi). Live mode ke baad: pehle webhook pause evaluate karo.
5. **Payment reconciliation rollback ke baad:** ledger rows DB mein rehte hain (code rollback data nahi mitaata); pending subscriptions ki list nikaal kar Cashfree se match karo (Fetch Single Charge polling gap hai — RQ-13).
6. **Webhook retries:** Cashfree retry karta hai kuch events par (provider behaviour); duplicate DB unique se safe hai.
7. **Communication owner:** adult owner users ko support channel se bataye — agent kabhi customer ko message nahi bhejega.

## Incident scenarios (quick actions)

| Scenario | First safe step | Authoritative source |
|---|---|---|
| Paisa kata, access nahi mila | Support reference lo (subscription id/payment id) | payment_ledger + webhook events |
| App access de raha, provider failed dikha raha | Access temporary review hold (admin) | Ledger vs provider status mismatch = incident |
| Duplicate webhook | Kuch mat karo — dedupe hai; log dekho | payment_events unique |
| Webhook delayed | Customer ko "confirm ho raha hai" batao (koi vaada date nahi) | Ledger update hone tak pending |
| DB outage | Site degraded banner par chalegi (VERIFIED); owner provider status dekhe | Backup runbook |
| Galat email par checkout | Support se sahi account par manual grant sirf admin kare (audit log ke saath) | enrollments + audit_logs |
| Refund pending lamba | Provider dashboard status dekho; customer ko confirmed date sirf provider se milne par batao | Provider refund status |

Detail scenarios: CARDEXIO_PAYMENT_INCIDENT_RUNBOOK.md.
