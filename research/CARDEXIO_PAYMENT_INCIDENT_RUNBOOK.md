# CARDEXIO Payment Incident Runbook — 2027-01-02

Operator = adult owner/admin. Customer ko kabhi OTP/PIN/CVV/password mat maango.
Refund date/settlement ka vaada sirf provider-confirmed status par karo.

| # | Scenario | Customer ko safe jawab | Investigate data | Authoritative source | Access action | Escalation |
|---|---|---|---|---|---|---|
| 1 | Paisa kata, access nahi | "Reference bhejo, hum ledger check karke confirm karenge" | Student email, subscription id, payment id, date/time | payment_ledger + payment_events | Ledger active mile to enrollment verify; na mile to provider se status | Cashfree support (adult) |
| 2 | Provider success, app pending | "Webhook confirm hone tak rukna pad sakta hai" | Same references | Webhook event log | Manual grant sirf admin, audit ke saath — pehle ledger dekho | Provider |
| 3 | App access de raha, provider failed | Admission review hold discuss karo pehle | Ledger vs provider | Ledger (handover mismatch = incident) | Admin review; galat grant ho to enrollment revoke + audit | Cashfree |
| 4 | Duplicate webhook | Kuch nahi karna | — | payment_events dedupe | None | None |
| 5 | Delayed webhook | "Processing hai, thodi der mein dikhega" (time vaada nahi) | Subscription id | Ledger update par | None | Provider status page |
| 6 | Refund lamba pending | "Provider status ke hisaab se update denge" | Payment id | Provider refund status | Refund confirm hone par policy rule | Provider |
| 7 | Renewal fail | "Access tab tak rahega jab tak current period valid hai" (policy rule owner-final) | Subscription id | Ledger | Failed renewal par naya grant nahi | Provider |
| 8 | Cancel kiya, debit unclear | "Cancellation record aur mandate status confirm karke batayenge" | Subscription id, cancel date | Webhook/dahboard mandate status | Future grant band (cancelled state) | Provider |
| 9 | Provider API outage | "Payment abhi try mat karo, thodi der baad" | Error logs | Provider status | Checkout attempts safe pending rahenge | Provider |
| 10 | DB outage webhook par | Webhook 500 → provider retry karega (design); site degraded banner | DB health | payment_events retry par process hogi | Duplicate safe (unique) | DB provider |
| 11 | Galat email par checkout | Sahi account email confirm karke manual transfer sirf admin (audit) | Dono emails, payment id | Ledger | Galat enrollment revoke, sahi par grant | — |

Templates: CARDEXIO_SUPPORT_RESPONSE_TEMPLATES.md. Logs rule: SAFE_LOGGING doc.
