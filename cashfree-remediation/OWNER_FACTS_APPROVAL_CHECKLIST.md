# Phase 2 — Adult owner facts & approval pack (TEMPLATE — all fields blank on purpose)

**STOP — OWNER INPUT REQUIRED.** This file intentionally contains **no values**.
The adult legal account-holder (18+) must complete a private copy **outside Git/chat**
from their KYC/business documents, then approve the exact text that may be published.
Never send PAN/Aadhaar/bank numbers, OTPs, passwords, or API secrets to the agent or repo.
The minor operator must not fill identity fields from memory/screenshots.

## A. Identity & business facts

| # | Fact to confirm | Adult value (private copy only) | Source document | Approved for public display? (Y/N) | Adult sign-off |
|---|---|---|---|---|---|
| A1 | Exact legal name as on accepted KYC/business documents (exact spelling/capitalization) | | | | |
| A2 | Entity/legal form (e.g. proprietorship, company, LLP) | | | | |
| A3 | Truthful relationship: legal name ↔ "CARDEXIO" brand/trading name | | | | |
| A4 | Business address approved for public display (= Cashfree application address where required) | | | | |
| A5 | Registration/GST status — add GSTIN/number ONLY if documentary proof exists; else confirm "not registered" wording | | | | |
| A6 | Account-holder name exactly as in Cashfree profile (for legal pages) | | | | |

## B. Public support channels (must be monitored by the adult/team)

| # | Channel | Value (private copy) | Test received? (send test, confirm reply) | Approved for public display? | Sign-off |
|---|---|---|---|---|---|
| B1 | Support email | | ☐ | | |
| B2 | Phone / WhatsApp | | ☐ | | |
| B3 | Support hours/response expectation to publish (only if true) | | — | | |

Note: agent mechanism is ready — values entered in Admin → Settings will appear on
`/support` and the footer automatically. Test the inbox/phone before approving.

## C. Products, pricing & access truth (must match app + backend + Cashfree plan)

| # | Item | Adult confirmation |
|---|---|---|
| C1 | Exact list of real, currently sellable products/courses (title + deliverable) | |
| C2 | Per item: one-time or recurring? Exact price in ₹ + unit/period | |
| C3 | Access start/end rules (when access begins, expiry/grace on failed/cancelled payment) | |
| C4 | Proposed ₹1 authorization / ₹99 first debit ≈7 days / ₹99 monthly — is this the actual offer? ₹1 refunded or kept? | |
| C5 | Any taxes/fees included in displayed price? | |
| C6 | Education/business approvals required for this category in Cashfree classification? (Ask Cashfree if unsure; claim no affiliation/accreditation that is not real) | |

## D. Policy wording approvals (adult approves final wording; agent is not a lawyer)

| # | Decision | Adult-approved position |
|---|---|---|
| D1 | Refund eligibility, window, process, timelines | |
| D2 | Cancellation routes + effect on access/future debits + grace period | |
| D3 | Data retention period actually implemented | |
| D4 | Governing jurisdiction / dispute wording | |
| D5 | Privacy processors list (hosting/DB/APK mirror/payment) confirmed accurate | |

## E. Canonical host decision (Phase 3)

| # | Decision | Adult choice |
|---|---|---|
| E1 | Canonical public host: keep `cardexio-website.vercel.app` (current code fallback in PR) OR attach custom domain + set `NEXT_PUBLIC_SITE_URL` | |
| E2 | Exact URL to submit/resubmit to Cashfree (no tracking/query params) | |

## Sign-off

- Adult account-holder name (sign in private copy): ____________________  Date: __________
- "I confirm the values marked approved may be published exactly as written." ☐

**Exit gate:** every public-facing fact above has an authoritative source + adult approval.
Until then affected pages remain DRAFT/BLOCKED and must not be submitted for review.
