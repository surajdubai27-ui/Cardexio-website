# Phase 4 — Legal identity & contact fix (check)

**Status: mechanism VERIFIED · facts STOP — OWNER INPUT REQUIRED (exit gate NOT MET).**

## What the site shows today (production fetch, VERIFIED 2027-01-02)

- Legal name: absent — only `[LEGAL BUSINESS NAME]` / `[ADULT ACCOUNT HOLDER NAME]` placeholders.
- Support email/phone: absent — `[SUPPORT EMAIL]` / `[SUPPORT PHONE]` placeholders; homepage
  support section honestly states direct channels are pending configuration.
- Inquiry form alone exists (stores to DB). Per roadmap, a form-only channel is not enough
  for review — direct tested channels are required (owner input B1/B2).

## Mechanism implemented in PR (no facts invented)

- `/support` is now dynamic: reads admin settings via `getPublicSiteData()`. If the adult
  approves + enters a monitored email in Admin → Settings, the page renders a `mailto:`
  link; WhatsApp/phone renders a `wa.me` link. Until then, explicit bracket placeholders
  remain (screenshot: `audit-evidence/cashfree-remediation-2027-01-02/support-fallback-desktop.jpg`
  + mobile twin — fallback state VERIFIED rendered).
- Footer shows Support/WhatsApp lines **only when configured** (same settings source).
- Regression tests pin this behavior (`tests/cashfree-remediation.test.ts`, 28/28 VERIFIED).
- Legal-name/address have **no DB settings field** by design in this PR (avoids a schema
  migration on production without adult deployment approval). Legal pages keep explicit
  placeholders; filling them is a small adult-approved code edit once facts are supplied.

## Still required from adult (STOP)

1. Exact legal name + trading-name relationship + public address + registration/GST truth
   (checklist A1–A6) → then legal pages/footer merchant line updated exactly, DRAFT banners
   removed only with approved final wording.
2. Monitored support email + phone/WhatsApp (B1–B3), test-received, entered in Admin settings.
3. Confirmation that privacy processors/retention wording matches reality (D3/D5).

**Configured-state live render: NOT VERIFIED** (no real values exist to enter; mechanism is
source/test-verified only). Do not claim Phase 4 complete until adult facts are published
and re-fetched in Phase 8.
