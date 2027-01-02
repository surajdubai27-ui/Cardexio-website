# CARDEXIO Cashfree Official Requirements Matrix — checked 2027-01-02

Har requirement official Cashfree source se li gayi hai. Date checked: 2027-01-02.
Dashboard instruction official docs se takraye to conflict record karo, guess mat karo.

| # | Requirement (apne shabd) | Official source | CARDEXIO mapping | Evidence state | Gap / remediation |
|---|---|---|---|---|---|
| RQ-01 | Website par **registered legal name visible** ho (footer ya Contact page) — new simplified flow ka mandatory check #1 | Account FAQs, cashfree.com/docs/help/account/faq [1] | Footer/support/legal pages par `[LEGAL BUSINESS NAME]` placeholder | **FAIL (owner-blocked)** | Adult legal name approve kare → footer+support par publish |
| RQ-02 | **Products/services listed** aur chosen business category/MCC se match; banned/high-risk items nahi — mandatory check #2 | Accounts FAQ [1] | 0 published courses; honest empty state | **FAIL (owner-blocked)** | Asal courses publish karo ya category se match rakho; khaali catalog review mein weak rahega |
| RQ-03 | Refund Policy page initial KYC approval ke liye **hard blocker nahi** (new flow); banking partners baad mein maang sakte hain | Account FAQs [1] | Refund page hai (DRAFT placeholders) | PARTIAL | Achhi practice ke liye rakhna hai; final terms owner-approved hone par |
| RQ-04 | Activation ke liye website live + sections: **T&C, About us, Contact us (1 email + valid phone), Privacy policy, Registered business name** | Onboarding FAQs [3] | T&C/Privacy/About sections hain; contact+legal name blanks | **FAIL (owner-blocked)** | Owner pack Steps 1–2 |
| RQ-05 | Conditional: refund policy, product/pricing (business model par) | Onboarding FAQs [3] | Subscription model → pricing pages chahiye | **FAIL (owner-blocked)** | Plans/prices final karo |
| RQ-06 | **Domain whitelisting mandatory** live checkout se pehle (Payment Gateway > Developers > Whitelisting); site par Contact/T&C/Refunds pages + products + **INR pricing**; ~24h review | Whitelist docs (fetched full) [4] | Code ready; domain `cardexio-website.vercel.app` | NOT DONE (owner dashboard action) | Adult whitelist request kare jab site ready ho; line-of-business match |
| RQ-07 | Merchant **18+**, Indian citizen/resident ya India business entity; legal contract ki capacity | Cashfree T&C [2] | Project user minor hai — merchant account eligible adult hi kholega | **BLOCKED (adult owner)** | Spec §1.4 gate |
| RQ-08 | Documents business-type par depend karte hain (Individual: PAN+Aadhaar+bank; Proprietorship: 2 existence proofs per RBI KYC MD — GST/Udyam auto-fetch ya upload) | Onboarding/Account FAQs [1][3] | Dashboard state UNKNOWN | UNKNOWN | Adult dashboard mein jo mange wahi de; IDs repo mein kabhi nahi |
| RQ-09 | Beneficial Owners (>10%) identify, kam se kam ek BO ka PAN/ID verify | Account FAQs [1] | — | BLOCKED (adult) | Dashboard |
| RQ-10 | Education line-of-business par kabhi kabhi **UGC/ICSE/CBSE/AICTE certificate** maanga ja sakta hai | Onboarding FAQs [3] (line-of-business table) | Category education hai | **OPEN QUESTION** (provider questions mein) | Dashboard/account manager se confirm — agent guess nahi karega |
| RQ-11 | Production credentials sirf onboarding+KYC complete hone ke baad | Onboarding FAQs [3] | Env gates code mein (sandbox/disabled) | Aligned | Live keys dashboard approval ke baad hi env mein |
| RQ-12 | Webhook: raw body par **HMAC-SHA256(timestamp+rawBody)** Base64, headers `x-webhook-signature/timestamp`, ~5 min replay window recommended | Subscription Webhook HMAC docs [web search 1] + Payloads&Signatures [3] | Code exactly yehi karta hai + timingSafeEqual + 5min window | **PASS (code+synth)** | Dashboard mein webhook version/env align (RQ-14) |
| RQ-13 | Subscription webhooks alag config (Subscriptions tab); **replay/resend support nahi** — status ke liye Fetch Single Charge polling fallback | Subscriptions FAQ [5] | Webhook endpoint POST only; polling API code mein nahi | **GAP P2** | Reconciliation polling (Fetch charge) future work — live mode se pehle design karo |
| RQ-14 | Webhook version **2026-01-01 current**; 2025-01-01 purana payload structure deta hai; sandbox+prod mein same version rakho | Subscriptions FAQ [5] | Code 2025-01-01 payload par bana hai | **OPEN** | Dashboard mein jo version selected hai owner confirm kare; mismatch ho to payload mapping review |
| RQ-15 | Duplicate events process mat karo (provider khud kehta hai) | Subscriptions v1 docs [2] | DB unique + dedupe + stale guard | **PASS (synth)** | — |

## Sources (exact)
- [1] https://www.cashfree.com/docs/help/account/faq — Account FAQs
- [2] https://www.cashfree.com/tnc/ — Terms & Conditions (18+ clause)
- [3] https://www.cashfree.com/docs/help/onboarding-related/onboarding-faqs — Onboarding FAQs
- [4] https://www.cashfree.com/docs/payments/online/go-live/whitelist — Whitelist Your Website or App (poora fetch kiya)
- Webhook HMAC: https://www.cashfree.com/docs/api-reference/payments/latest/subscription/webhook-signature
- Subscriptions FAQ (version/replay): https://www.cashfree.com/docs/payments/subscription/faq
