# CARDEXIO Master Decision Register — 2027-01-02 (single source of truth)

Rule: blank field = guessed fact NAHI. Status ya to VERIFIED (evidence) ya
OWNER ACTION REQUIRED / UNKNOWN.

| ID | Decision/fact | Evidence needed | Owner | Impact if unresolved | Status | Next action |
|---|---|---|---|---|---|---|
| D-01 | Legal identity/entity | Documents (dashboard) | Adult | Cashfree RQ-01 fail; legal pages blank | **OWNER ACTION** | Checklist Step 1 |
| D-02 | Merchant eligibility (18+, India) | Dashboard KYC flow | Adult | Account hi nahi banna chahiye minor ke naam | **OWNER ACTION** | Adult khud dashboard |
| D-03 | Public business address | Approved display text | Adult | RQ-04 contact fail | **OWNER ACTION** | Step 2 |
| D-04 | Support email (monitored) | Mailbox test | Adult | RQ-04 fail | **OWNER ACTION** | Admin Settings |
| D-05 | Support phone/WhatsApp | Number + test message | Adult | RQ-04 fail | **OWNER ACTION** | Admin Settings |
| D-06 | Actual courses/products | Publish via admin | Adult/Admin | RQ-02 fail; catalog empty | **OWNER ACTION** | Pehli course publish |
| D-07 | Plans/pricing details | Approved numbers | Adult | RQ-05/RQ-06 fail | **OWNER ACTION** | Step 3 |
| D-08 | Recurring plan approved? | Explicit yes/no | Adult | Subscription sale blocked | **UNCONFIRMED** | Step 3 mein saaf likho |
| D-09 | ₹1/₹99 proposal fate | Approve/change/cancel | Adult | Disclosure final nahi ho sakta | **UNCONFIRMED** | Step 3 |
| D-10 | Live offer/redeem code | Code policy + dates | Adult | Offer UI deactivated (sahi hai abhi) | **NONE LIVE (honest)** | Step 4 |
| D-11 | Refund/cancellation final terms | Owner-approved text | Adult | Policies DRAFT | **OWNER ACTION** | Legal review |
| D-12 | Terms/privacy approval | Sign-off | Adult | DRAFT markers rahenge | **OWNER ACTION** | Review + approve |
| D-13 | Cashfree "Others" wording | Redacted dashboard text | Adult | Remediation row O5 khaali | **UNKNOWN** | Screenshot/text bhejo |
| D-14 | Website review result | Dashboard status | Provider | Approval unknown | **UNKNOWN** | Dashboard dekho |
| D-15 | Gateway live enabled? | Dashboard | Provider/Adult | Live charges impossible abhi | **UNKNOWN** | Dashboard |
| D-16 | Mandate capability | Dashboard | Provider | Recurring blocked | **UNKNOWN** | Dashboard |
| D-17 | Vercel prod env (`NEXT_PUBLIC_SITE_URL`) | Dashboard value (agent ko mat bhejo, bas sahi hai confirm karo) | Adult | Canonical galat ho sakta hai | **OWNER ACTION** | Haan/nahi confirm |
| D-18 | Backup/recovery settings | Provider dashboard | Adult | Restore untested risk | **UNKNOWN** | Backup runbook checklist |
| D-19 | Production deploy approval (PR #6) | Explicit "merge karo" | Adult | Fixes prod par nahi jayenge | **AWAITING** | PR #6 review |
| D-20 | PR merge approval (future PRs) | Per-PR explicit | Adult | — | Standing rule | Har PR alag approval |
| D-21 | Webhook version selected (2025 vs 2026-01-01) | Dashboard setting | Adult | Payload mismatch risk | **UNKNOWN** | Provider Q#3 |
| D-22 | Education certificate applicability | Provider confirmation | Adult | KYC extra document | **OPEN QUESTION** | Provider Q#2 |
| D-23 | Analytics (rakhen ya nahi) | Decision | Adult | Abhi tracker zero (safe default) | **OPEN** | Roadmap S |
| D-24 | Brand calls (gold restraint, caps) | Owner taste | Adult | P3 polish stuck | OPEN P3 | Brand review |
