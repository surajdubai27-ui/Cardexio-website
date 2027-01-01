# CARDEXIO — Cashfree Merchant Approval Readiness Audit

**Date:** 2027-01-01 · **Auditor:** Arena agent session · **Branch:** `arena/6997f8c1-cardexio-website`
**Scope:** Public website pages, legal/trust pages, support contacts, courses/prices, and the
Cashfree Subscriptions integration (synthetic tests only).

> **Readiness verdict: NOT READY to submit for Cashfree merchant approval yet.**
> The engineering integration is verified with synthetic tests and payments are safely
> disabled. Submission is blocked by owner-only facts that must never be invented:
> legal business identity, adult account-holder details, verified support contacts,
> published courses/prices, and finalized legal pages. See Sections B–D.
>
> **This report does NOT claim Cashfree approval.** Approval is official only when
> Cashfree confirms it in writing to the account holder.

## Evidence labels used

- **VERIFIED** — directly tested/observed in this run.
- **NOT RUN** — not tested in this run.
- **BLOCKED** — access, dependency, or approval blocker.
- **UNKNOWN** — insufficient evidence available to this audit.

## Evidence environment (important caveat)

All testing was performed locally: dev server `http://127.0.0.1:3000`, a local production
build on `127.0.0.1:3001`, and an embedded local PostgreSQL. **No production deployment was
inspected** (production host/domain: **UNKNOWN**). Screenshots in `audit-evidence/screenshots/`
are genuine captures of the local site on 2027-01-01; one file (synthetic course) contains
clearly-labelled local test data that was deleted after capture. No live Cashfree, MediaFire,
bank, or identity systems were contacted with real credentials. No real business detail was
invented anywhere in this audit.

---

## A. Verified completed items

### A1. Page inventory — every public route audited (VERIFIED, this run)

| Route | HTTP | Content state |
|---|---|---|
| `/` | 200 | Hero, offer, download, features, courses, membership, preview, about/FAQ/support, footer. |
| `/privacy` | 200 | Draft policy, implementation-accurate data description, 4 owner placeholders. |
| `/terms` | 200 | Draft terms, 3 owner placeholders, no registration/GST claim. |
| `/subscription` | 200 | Proposed ₹1 / ₹99-after-7-days / ₹99-monthly disclosure, states **payments DISABLED**. |
| `/refund` | 200 | Draft; conditions + ₹1 treatment explicitly unapproved. |
| `/cancellation` | 200 | Draft; UPI-app pause/revoke + support route described. |
| `/support` | 200 | Contact page; direct channels shown as not-yet-configured placeholders. |
| `/learn` | 200 | Student portal (sign-in/create account), noindex. |
| `/courses/[slug]` | 404 for unknown slug | Template verified visually with a synthetic local course (see A6). |
| `/admin/login`, `/admin` | 200 / redirect | Auth-gated; login verified on local production build. |
| `/robots.txt`, `/sitemap.xml`, `/api/health` | 200 | Present; disallow admin/api/learn. |

Security headers on page responses **VERIFIED**: nonce-based CSP (`script-src 'self'
'nonce-…' 'strict-dynamic'`, no `unsafe-inline` in script-src), `X-Frame-Options: DENY`,
`X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Cache-Control: no-store`.

### A2. Code quality gates (VERIFIED, this run, after audit edits)

- `npm run typecheck` — exit 0.
- `npm run lint` — exit 0 (after converting new internal links to `next/link`).
- `RUN_DB_TESTS=true npm test` — **22/22 tests passed** (4 files: cashfree, db-integration, legal-pages, security).
- `npm run build` — succeeds (all pages dynamic due to per-request CSP nonce; `ƒ Proxy (Middleware)`).
- `npm audit --omit=dev --audit-level=high` — **0 vulnerabilities**.
- Secret scan of tracked files — clean. `.env.local` is not tracked (only `.env.example`).

### A3. Cashfree integration — synthetic verification (VERIFIED, this run)

Design (from code + official Cashfree docs verified in prior phases): `POST /pg/subscriptions`,
API version `2025-01-01`, PERIODIC ₹99/month, `authorization_amount=1`, first charge ≈7 days
after authorization, HMAC-SHA256 signature over `timestamp + rawBody`, 5-minute replay window,
`x-idempotency-header` dedupe, entitlements granted **only** from verified webhooks.

New **HTTP-level synthetic test** against a local production server with a fake sandbox
secret and fake local rows: **14/14 checks passed** —

1. Invalid signature → 401. 2. Missing signature headers → 401. 3. Valid signed `ACTIVE`
event → processed, subscription state `active`. 4. Enrollment granted only after that event.
5. Ledger row written (1). 6. Duplicate event (same idempotency header) → `duplicate`,
ledger still 1 (idempotency). 7. Signed event with invalid amount (₹500) → 400, nothing
poisoned. 8. Valid signed `CANCELLED` → processed, enrollment revoked. 9. Stale `ACTIVE`
after `CANCELLED` → `stale_event`, enrollment stays revoked. 10. Default (disabled) server →
webhook returns 503 and grants nothing.

All synthetic rows were deleted afterwards (DB counts verified back to 0 students/courses/
payments). **Live sandbox mandate creation: NOT RUN** — no sandbox credentials exist in this
environment and outbound access is restricted to an allowlist; the payload builder itself is
covered by unit tests (`tests/cashfree.test.ts`, part of the 22/22).

Payments are disabled by default and **production Cashfree is hard-blocked in code**
(`getCashfreeEnvStatus` refuses production) pending adult approval — VERIFIED by code + test 10.

### A4. Support form — end-to-end (VERIFIED, this run)

Synthetic inquiry submitted via `POST /api/support-inquiries` → HTTP 201, row stored in DB,
then deleted. The form works. **Direct email/WhatsApp contacts: NOT CONFIGURED** (DB values
are null; site shows an honest "pending configuration" notice instead of fake contacts).

### A5. Subscription transparency on the site (VERIFIED)

- `/subscription` discloses amounts, timing, frequency, PDN (≥24h pre-debit notice), failed-
  payment handling, cancellation routes, and merchant-of-record placeholders.
- Audit edit this run: homepage membership section now links directly to that disclosure,
  and a **Subscription** link was added to desktop nav, mobile drawer, and footer navigation
  (footer already had it). Dead in-page anchors on non-home pages (`/learn`) fixed to `/#…`.

### A6. Screenshots captured (VERIFIED — genuine captures, 2027-01-01)

17 files in `audit-evidence/screenshots/` (see index at end). Desktop 1280×900 and mobile
390×844 viewports, HTTP status recorded per capture. `synthetic-course-detail-desktop.jpg`
uses a synthetic local-test course, deleted after capture. `admin-login-desktop.jpg` was
captured from the local **production build** (the dev server's HMR websocket is blocked by
the strict CSP `connect-src`, a dev-only artifact; production login verified working with
session check 200). A dev-only CSP fix was applied (`ws://` origins only when
`NODE_ENV=development`; production CSP unchanged).

### A7. No fabrication found (VERIFIED)

- DB seed contains **0 courses**, tiers flagged `isVerified=false` with no prices/benefits,
  offer code is the literal `[YOUR_REDEEM_CODE]` placeholder with an on-page notice.
- Legal pages contain exactly 12 explicit owner placeholders and no invented GSTIN, email,
  phone, address, or registration number (also enforced by `tests/legal-pages.test.ts`).
- No fake reviews, ratings, customer counts, or income claims anywhere (grep-verified).

### A8. Gmail check (VERIFIED existence; BLOCKED as support channel)

A Gmail inbox is connected to this session and can send/receive (10 messages; **no Cashfree
or merchant correspondence found**, search complete). However it is a personal inbox in the
minor operator's name, not a business support mailbox. It was **not** published as the
support email, and no address from it appears in this report or the repo. Publishing it
without the adult account holder's written confirmation that it is the monitored business
support inbox would create exactly the website-vs-application mismatch Cashfree rejects.

---

## B. Remaining website corrections

Each item needs verified owner information — none can be filled by engineering. **Until
these are resolved, a human Cashfree reviewer will see placeholders and an empty catalog,
which is the main approval risk.**

1. **[BLOCKED — owner]** Replace all 12 legal placeholders with verified values from the
   adult account holder's documents: `[LEGAL BUSINESS NAME]`, `[ADULT ACCOUNT HOLDER NAME]`,
   `[BUSINESS ADDRESS]`, `[SUPPORT EMAIL]`, `[SUPPORT PHONE]`,
   `[NOT REGISTERED / APPROVED DETAIL PENDING]` (or real GSTIN/registration if applicable),
   `[LEGAL JURISDICTION APPROVED BY OWNER]`, `[LEGAL JURISDICTION AND RIGHTS APPROVED BY OWNER]`,
   `[DATA RETENTION PERIOD APPROVED BY OWNER]`, `[REFUND CONDITIONS APPROVED BY OWNER]`,
   `[ACCESS GRACE PERIOD APPROVED BY OWNER]`, `[₹1 REFUND OR TRIAL FEE DECISION APPROVED BY OWNER]`.
   Then remove the DRAFT banners only after the adult approves final wording.
2. **[BLOCKED — owner]** Publish real courses: title, description, category, **price label**,
   membership eligibility, thumbnail (via `/admin`). Currently 0 published courses — the
   homepage shows an honest "Course Catalog Pending Sync" empty state, which a reviewer
   cannot approve a learning business against.
3. **[BLOCKED — owner]** Verify membership tiers: real price labels + benefits for FREE /
   SHADOW PRO / ROYAL MEMBER (or whatever the app actually sells), set `isVerified=true`
   only from app/backend truth. Currently no prices/benefits are shown.
4. **[BLOCKED — owner]** Configure working support contacts in `/admin` settings:
   monitored support email + WhatsApp/phone that a reviewer can actually reach, then
   confirm a test mail/message round-trip. Decide mailbox ownership (business inbox
   preferred over a personal Gmail).
5. **[BLOCKED — owner]** Upload real Android app screenshots (currently honest empty
   frames). Fake/generated mockups must not be substituted.
6. **[BLOCKED — owner]** Set the redeem offer to a real code/status in `/admin`, or keep
   the placeholder notice knowingly. Reviewer will test it inside the app.
7. **[UNKNOWN]** Confirm the deployed production domain and set `NEXT_PUBLIC_SITE_URL` to
   exactly that domain (code fallbacks `cardexio.app` / a Vercel URL and localhost dev values
   exist). Sitemap/canonical/robots and Cashfree return/webhook URLs must all match it.
8. **[UNKNOWN]** Verify the MediaFire APK link resolves and installs (unreachable from this
   sandbox — **NOT RUN**), or self-host the APK. Also confirm minimum Android version
   (`apkVerifiedCompatibility` is currently unset, shown as "pending verification").
9. **[UNKNOWN]** Reconcile chatbot-style feature claims (video lessons, quizzes,
   certificates) with the actual app: each homepage feature card must be true of a real
   published course/app version before submission.
10. **[Owner privacy]** A prior internal report (`AEGIS_X_REPORT.md`) in this public repo
    names the adult account holder. Consider redacting personal names from public docs.
11. **[Minor]** Student sign-in input uses an `example.com` placeholder hint — harmless
    form hint, not a contact claim; optionally restyle.

---

## C. Adult account-holder document checklist

For the **adult legal account holder personally** (the minor operator cannot submit KYC).
Exact list shown in the Cashfree dashboard for the chosen business type is authoritative —
**UNKNOWN** to this audit; the list below is the standard India merchant set to have ready.
**Never send documents or secrets through chat.**

- [ ] Government photo ID of the adult account holder (PAN card; Aadhaar linked to PAN/mobile usually also requested).
- [ ] PAN number exactly as printed (name spelling must match website, bank, and Cashfree application).
- [ ] Recent passport-size photograph of the adult account holder.
- [ ] Business constitution proof matching the **entity type declared to Cashfree**:
  sole-proprietorship declaration / Udyam registration / Shop & Establishment or trade
  licence / GST certificate — whichever genuinely applies. If not GST-registered, keep the
  site's "[NOT REGISTERED / APPROVED DETAIL PENDING]" position consistent everywhere.
- [ ] Business address proof (utility bill / rent agreement + owner NOC, as applicable) —
  same address as published on privacy/terms/subscription pages.
- [ ] Bank proof in the **same legal name**: cancelled cheque or stamped bank statement
  (account number + IFSC clearly visible). Payout bank name must match the PAN/application name.
- [ ] Registered mobile + email (OTP-capable) used consistently for Cashfree login, UPI AutoPay
  testing, and the published support contact.
- [ ] Signed merchant agreement / declarations **by the adult personally**, including
  explicit approval of: ₹1 authorization treatment (refund vs trial fee), refund policy,
  cancellation/access-grace terms, and data-retention period.
- [ ] If the minor operates the website day-to-day, ask Cashfree (relationship manager /
  support) whether an operator authorization letter is required — do not assume.
- [ ] Domain/website proof if Cashfree asks (domain registered to the same adult/business).

Mismatch rule: legal name, PAN name, bank account name, address, email, phone, and website
must tell one identical story everywhere (Section E matrix).

---

## D. Cashfree subscription activation requirements

Payments stay **disabled** until every item below is done. No item was done in this audit
beyond synthetic verification.

1. **Adult approvals recorded**: commercial schedule (₹1 authorization; ₹99 first debit
   ≈7 days later; ₹99 monthly), the ₹1 refund-vs-kept-fee decision (code currently sends
   `authorization_amount_refund: false` — flip only on adult instruction), refund conditions,
   grace period, jurisdiction, retention period.
2. **Sandbox credentials** created by the adult in the Cashfree dashboard and set only in
   server environment variables (`CASHFREE_ENABLED=true`, `CASHFREE_ENV=sandbox`, app ID,
   secret, webhook secret) — never in chat or git. **BLOCKED** until then.
3. **Sandbox end-to-end test** with Cashfree sandbox test instruments/apps: create mandate
   → authorize → verify webhook → entitlement grant → simulate failure/cancel → revoke.
   Synthetic tests (A3) prove our side; provider-side sandbox proof is still **NOT RUN**.
4. **Subscriptions webhook** configured separately in Cashfree dashboard (developers →
   webhooks → Subscriptions) pointing to the production `…/api/payments/webhook` HTTPS URL;
   verify with Cashfree's test events; plan secret rotation (keep old secret active while rotating).
5. **Production domain live on HTTPS** with `NEXT_PUBLIC_SITE_URL` set to it, legal pages
   finalized (Section B.1), real courses/prices published (B.2–B.3), support inbox monitored (B.4).
6. **Deliberate production-code change**: `getCashfreeEnvStatus()` currently hard-blocks
   production. Removing that block is a separate, adult-authorized change — do not flip via env alone.
7. **Operations readiness**: owner assigned to refunds/support inbox, failed-payment (ON_HOLD/
   FAILED) handling understood, PDN ≥24h behaviour confirmed, reconciliation routine (ledger
   table + Cashfree dashboard) agreed.
8. **Submit for merchant review only after 1–7**, keep the website byte-identical to what was
   submitted during review, and record Cashfree's written decision. Approval is claimed
   **only** on that written confirmation.

---

## E. Final approval-readiness report

### E1. Verdict

**NOT READY — engineering VERIFIED, business submission BLOCKED on owner facts.**
The website honestly presents an early-stage learning platform with payments disabled.
That honesty is correct behaviour, but a Cashfree reviewer needs a complete merchant:
legal identity, real sellable courses with prices, reachable support, and final legal
pages. All are one owner-data pass away (Section B); none may be shortcut with invented data.

### E2. Website ↔ business ↔ bank ↔ Cashfree mismatch matrix

| Field | Website (VERIFIED this run) | Business / bank / Cashfree application | Status |
|---|---|---|---|
| Legal business name | `[LEGAL BUSINESS NAME]` | No dashboard/bank access in this audit | **BLOCKED** — must be identical everywhere |
| Account holder | `[ADULT ACCOUNT HOLDER NAME]` | Applicant identity UNKNOWN | **BLOCKED** |
| Address | `[BUSINESS ADDRESS]` | UNKNOWN | **BLOCKED** |
| Support email | Not configured; form only | Connected Gmail is personal/minor-named, no Cashfree mail | **BLOCKED** — adult must designate monitored business inbox |
| Support phone/WhatsApp | Not configured | UNKNOWN | **BLOCKED** |
| GSTIN / registration | Explicitly not claimed | UNKNOWN (depends on entity type) | **UNKNOWN** — declare consistently |
| Domain | Fallbacks `cardexio.app`/Vercel; dev canonical localhost | Submitted domain UNKNOWN | **UNKNOWN** — set env to real domain |
| Hosting claim | Privacy lists Vercel as *possible* processor, "must be reviewed" | Actual host UNKNOWN | **UNKNOWN** — confirm before finalizing policy |
| Courses & prices | 0 published; tiers unverified, no prices | App catalog UNKNOWN (APK not audited) | **BLOCKED** — publish real data matching app |
| Subscription price | Proposed ₹1/₹99/₹99 on `/subscription`, DISABLED | Cashfree plan UNKNOWN (no dashboard access) | **BLOCKED** — must match exactly at activation |
| Redeem offer | Literal placeholder code + notice | App backend behaviour UNKNOWN | **BLOCKED** owner decision |
| App screenshots | Honest empty frames | Real captures not provided | **BLOCKED** |
| APK link | MediaFire URL configured in DB/settings | Reachability/install NOT RUN from sandbox | **UNKNOWN** |
| Bank details | None published (correct) | Payout account UNKNOWN | **BLOCKED** (adult-only) |
| Other trade name | Site uses only CARDEXIO | Owner's connected mail references a different business profile name (withheld) | **UNKNOWN** — align legal/trade name story with Cashfree |

### E3. What Cashfree will likely flag today (honest forecast, not a Cashfree statement)

Placeholder legal identity/contacts, empty course catalog, unverified tier pricing,
placeholder redeem code, absent app screenshots, and a draft subscription disclosure are
each legitimate review blockers. Conversely, the disabled-by-default payments, signed-webhook
entitlement design, idempotency, and transparent proposed pricing are genuine strengths
once the owner facts land.

### E4. Recommended submission sequence for the owner

1. Adult completes Section C documents; decides entity type, legal name, address, support
   inbox/phone, refund + ₹1 decisions (Section B.1).
2. Publish real courses/prices/tiers/screenshots; set redeem offer; verify APK link (B.2–B.8).
3. Finalize legal pages from verified documents; set production domain env (B.1, B.7).
4. Sandbox credentials + end-to-end sandbox mandate test (Section D.2–D.3).
5. Adult-authorized production activation change + webhook configuration (D.4–D.6).
6. Submit website for review; keep it unchanged during review; await written decision (D.8).

### E5. Screenshot index (`audit-evidence/screenshots/`, captured 2027-01-01 local)

| File | Route | Viewport | HTTP |
|---|---|---|---|
| `home-desktop.jpg` / `home-mobile.jpg` | `/` | 1280×900 / 390×844 | 200 |
| `home-offer-desktop.jpg` | `/#offer` | 1280×900 | 200 |
| `home-courses-empty-desktop.jpg` | `/#courses` (empty state) | 1280×900 | 200 |
| `home-membership-desktop.jpg` | `/#membership` | 1280×900 | 200 |
| `home-support-form-desktop.jpg` | `/#support` | 1280×900 | 200 |
| `subscription-desktop.jpg` / `subscription-mobile.jpg` | `/subscription` | 1280×900 / 390×844 | 200 |
| `privacy-desktop.jpg`, `terms-desktop.jpg` | `/privacy`, `/terms` | 1280×900 | 200 |
| `refund-desktop.jpg`, `cancellation-desktop.jpg` | `/refund`, `/cancellation` | 1280×900 | 200 |
| `support-desktop.jpg` | `/support` | 1280×900 | 200 |
| `learn-loggedout-desktop.jpg` | `/learn` | 1280×900 | 200 |
| `admin-login-desktop.jpg` | `/admin/login` (local prod build) | 1280×900 | 200 |
| `course-notfound-desktop.jpg` | `/courses/does-not-exist-audit` | 1280×900 | 404 |
| `synthetic-course-detail-desktop.jpg` | synthetic course (local test data, deleted after) | 1280×900 | 200 |

*End of report. Payments remain disabled. No Cashfree approval is claimed.*
