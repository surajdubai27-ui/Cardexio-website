# CARDEXIO Next Actions — 2027-01-02 (priority order)

## Ek sabse pehli action (owner)

**PR #6 review karke merge authorization do** — is session ke fixes (offer deactivation,
320px hero, tests) tabhi prod par jayenge. Link final report mein hai.

## Uske baad owner pack (order mein)

1. Adult dashboard: merchant identity + "Others" wording note karo (D-01, D-02, D-13)
2. Support contacts Admin Settings mein daalo + test (D-04, D-05)
3. Pehli asal course publish karo admin se (D-06)
4. Plans/prices final karo — ₹1/₹99 ka fate saaf likho (D-07–D-09)
5. Legal pages owner review → placeholders bharo (D-01, D-03, D-11, D-12)
6. Vercel env confirm (D-17) + backup settings confirm (D-18)
7. Domain whitelist + resubmit (adult, dashboard) — remediation register steps

## Agent ke next independent tasks (owner facts ke bina ho sakte hain)

- Refund-event + currency-mismatch synthetic HTTP cases (PAY-013/018 gaps)
- Logout-then-reuse session runtime test; cross-user IDOR runtime test
- Lighthouse throttled lab run (network allow ho to)
- Screen-reader/keyboard walk (manual, device mile to)
- Reconciliation polling design (RQ-13) — implementation sirf approval par
- Webhook version payload mapping review agar dashboard 2026-01-01 dikhaye (D-21)

## Kabhi nahi (bina alag explicit approval)

Live payment enable, KYC submit, prod env/data change, deploy, customer/provider ko message.
