# Phase 6 — Policies & customer-journey consistency review

**Reviewed:** 2027-01-02, production fetch + local source. **Exit gate: NOT MET** (placeholders remain — owner-blocked).

## Per-page findings

| Page | Production reachable | Placeholders / draft state (VERIFIED via fetch) | Accuracy notes |
|---|---|---|---|
| `/privacy` | Yes | `[LEGAL BUSINESS NAME]`, `[ADULT ACCOUNT HOLDER NAME]`, `[SUPPORT EMAIL]`, `[BUSINESS ADDRESS]`, `[DATA RETENTION PERIOD APPROVED BY OWNER]`, `[LEGAL JURISDICTION AND RIGHTS APPROVED BY OWNER]`; DRAFT banner | Data practices described match implementation (support form, scrypt hashes, HttpOnly cookies, payment metadata only-if-activated). Processor list says "must be reviewed" — adult to confirm actual host/DB (hosting = Vercel per roadmap; DB host UNKNOWN to agent) |
| `/terms` | Yes | `[LEGAL BUSINESS NAME]`, `[BUSINESS ADDRESS]`, `[SUPPORT EMAIL]`, `[LEGAL JURISDICTION APPROVED BY OWNER]`; DRAFT | No registration/GST claim — truthful. Redeem/APK disclaimers accurate |
| `/refund` | Yes | `[REFUND CONDITIONS APPROVED BY OWNER]`, `[SUPPORT EMAIL]`, `[₹1 REFUND OR TRIAL FEE DECISION APPROVED BY OWNER]`; DRAFT | No blanket guarantee — correct while undecided; not submittable as final |
| `/cancellation` | Yes | `[SUPPORT EMAIL]`, `[ACCESS GRACE PERIOD APPROVED BY OWNER]`; DRAFT | UPI pause/revoke instructions actionable; access-end rule subject to grace decision |
| `/subscription` | Yes | `[LEGAL BUSINESS NAME]`, `[ADULT ACCOUNT HOLDER NAME]`, `[SUPPORT EMAIL]`, `[BUSINESS ADDRESS]`, `[NOT REGISTERED / APPROVED DETAIL PENDING]`, `[₹1 REFUND OR TRIAL FEE DECISION APPROVED BY OWNER]`, `[ACCESS GRACE PERIOD APPROVED BY OWNER]`; "NOT ACTIVE" | Amounts/timing/frequency/PDN transparent; consistently says DISABLED everywhere (homepage, tiers, this page) — no contradiction found |
| `/support` | Yes | `[SUPPORT EMAIL]`, `[SUPPORT PHONE]`, `[LEGAL BUSINESS NAME]`, `[BUSINESS ADDRESS]`; DRAFT | Now settings-driven (PR): real links appear when adult enters approved contacts; placeholders until then |

Total distinct unresolved placeholders across legal pages: **12** (unchanged — none filled by guesswork).

## Consistency & links

- Footer + legal-page nav link to all six policy/support pages (VERIFIED in production fetch
  link targets). No dead links found in fetched pages.
- Pricing statements consistent: homepage tiers show no price; subscription page shows the
  *proposed* ₹1/₹99 structure clearly labelled not-active. No page claims a different price.
- Contact references consistent: every "contact us" points to the same `[SUPPORT EMAIL]`
  placeholder / homepage form — single owner decision (B1) fixes all at once.

## Required to pass exit gate (STOP — adult)

Approved final wording for retention, jurisdiction, refund conditions, grace period, ₹1
treatment, processor truth (checklist D1–D5) + identity/contacts (A/B). Agent is not a
lawyer; no legal certification is claimed for draft text.
