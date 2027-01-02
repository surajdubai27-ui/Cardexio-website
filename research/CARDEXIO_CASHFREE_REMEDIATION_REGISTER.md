# CARDEXIO Cashfree Remediation Register — 2027-01-02

Har row: provider wording (hu-ba-hu jab mile) → interpretation (labelled) →
evidence → correction → test. Dashboard ka exact "Others" text abhi unavailable hai —
miley to wahi yahan paste hoga, summary nahi.

| ID | Provider exact wording | Interpretation (labelled) | Route/code | Current evidence | Owner input needed | Correction | Test/evidence | Submit by | Status |
|---|---|---|---|---|---|---|---|---|---|
| O1 | (prior cycle) website not reachable/canonical mismatch | Reviewer submitted URL par sahi site nahi mili | robots/sitemap/OG | Prod robots+sitemap ab sahi host (VERIFIED fetch) | Vercel env `NEXT_PUBLIC_SITE_URL` confirm | getSiteUrl unification (PR #4, LIVE) | Prod fetch | Adult (dashboard) | **FIXED-V (code live)**; resubmit pending adult |
| O2 | (prior) legal name missing | RQ-01 mandatory check | Footer/legal/support | `[LEGAL BUSINESS NAME]` ×4 | Adult legal name + approval | Footer + support par publish | Fetch screenshot | Adult | **BLOCKED** |
| O3 | (prior) contact details missing | RQ-04 email+phone mandatory | Support page/footer | Settings blank → placeholders | Monitored email + phone/WhatsApp | Admin Settings → mailto/wa.me live | Tap test | Adult | **BLOCKED** (mechanism ready) |
| O4 | (prior) pricing/products missing | RQ-02/RQ-05/RQ-06 | Courses/membership/subscription | 0 courses, null prices | Asal catalog + plans approve | Publish via admin; disclosure final | Prod fetch | Adult | **BLOCKED** |
| O5 | **"Others"** — exact text UNKNOWN | Pata nahi — guess nahi karenge | Dashboard | Koi evidence nahi | Redacted screenshot ya exact text | Text milne par row bharenge | — | Adult | **UNKNOWN** |
| O6 (new, BHEEM) | — (systemic) | Domain whitelisting live checkout se pehle mandatory | Dashboard > Developers > Whitelisting | Code ready | Adult whitelist request (site ready hone par) | Submit `cardexio-website.vercel.app` | Dashboard approval (~24h) | Adult | OPEN |
| O7 (new, BHEEM) | — | Education category par UGC/CBSE/AICTE cert maang sakte hain | Dashboard KYC category | Category = education (assumed) | Account manager se confirm | Document agar mange to dashboard | — | Adult | OPEN QUESTION |
| O8 (new, BHEEM) | — | Webhook version 2026-01-01 current; code 2025-01-01 payload par | Subscriptions webhook settings | Code synth VERIFIED 2025-01-01 shape par | Dashboard mein selected version dekho | Version align; payload mapping review agar mismatch | Sandbox webhook test | Adult+agent | OPEN |
| O9 (new, BHEEM) | — | Subscription webhooks ka replay nahi hota — polling fallback chahiye | `/api/payments/*` | Polling code nahi | Live se pehle design decision | Fetch-single-charge reconciliation job (future PR) | Synthetic tests | Agent (design) / Adult (approve) | OPEN P2 |

## Resubmission checklist (adult, §23.6)

- [ ] Merchant identity sach hai; submitted domain = `cardexio-website.vercel.app` (ya custom domain jo attach ho)
- [ ] Public pages anonymous accessible (VERIFIED dobara)
- [ ] Products genuinely available + sahi describe; prices INR mein exact
- [ ] Recurring terms (agar koi) approved amounts ke saath visible
- [ ] Support monitored; policies approved aur asal practice se match
- [ ] Har dashboard issue individually answered (O1–O5 + naya jo dikhe)
Agent resubmit NAHI karega; approval guarantee koi nahi deta.
