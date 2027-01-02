# Phase 1 — Cashfree objection → evidence matrix

Wording below is the roadmap's transcription of the dashboard screenshots (agent did not
receive the screenshots). "VERIFIED" refers to website-side evidence gathered 2027-01-02.

| # | Reviewer objection (roadmap transcription) | Affected public page(s) | Source / data | Owner input needed | Test method | Evidence | Status |
|---|---|---|---|---|---|---|---|
| O1 | Submitted website could not be reached / not live; provide working business website | `/` + all public routes | Hosting (Vercel), `src/proxy.ts`, `next.config.ts`, canonical config | Confirm exact submitted URL + canonical host; authorize deploy | Independent fetch of 9 routes; sandbox curl attempt recorded | `PUBLIC_CRAWLABILITY_REPORT.md`; `audit-evidence/production-2027-01-02/` | **PARTIALLY VERIFIED** — live host reachable now via independent fetcher; canonical mismatch proven & code-fixed in PR; Cashfree-crawler-side failure UNKNOWN; full fix needs adult-authorized deploy (Phase 8) |
| O2 | Legal name in Cashfree profile not found on website pages | Footer, `/support`, `/privacy`, `/terms`, `/subscription` merchant section | Legal pages currently `[LEGAL BUSINESS NAME]` | **STOP** exact legal name + trading-name relationship, adult-approved for publication | Fetch prod pages: placeholder present, legal name absent (VERIFIED absent) | Prod fetch transcripts summarized in Phase 3/6 reports | **BLOCKED — OWNER INPUT REQUIRED** |
| O3 | Update association of legal name + account contact details on website | `/support`, legal pages, footer, homepage support section | Settings DB fields exist (email/WhatsApp empty) | **STOP** monitored support email + phone/WhatsApp approved for public display | Prod fetch: placeholders, no direct contacts (VERIFIED absent); local mechanism tests | `LEGAL_IDENTITY_CONTACT_CHECK.md`; tests 28/28 | **BLOCKED — OWNER INPUT REQUIRED** (mechanism ready) |
| O4 | Products/services mentioned without pricing; show visible pricing/price list | Homepage courses + membership, `/courses/[slug]` | DB catalog: 0 courses; tiers `priceLabel=null`, unverified | **STOP** real products + exact INR prices/billing/access from adult + app truth | Prod fetch homepage: "Course Catalog Pending Sync", tiers "Pending App Data", no prices (VERIFIED) | `PRODUCTS_PRICING_TRUTH_MATRIX.md` | **BLOCKED — OWNER INPUT REQUIRED** |
| O5 | "Others" (detail not visible in screenshots) | Unknown | Unknown | **STOP** adult expands item in dashboard and supplies screenshot, or asks Cashfree to clarify | None possible without text | Reply draft includes clarification request | **UNKNOWN — OWNER SCREENSHOT REQUIRED** |

## Overlap analysis

O2 and O3 are one underlying correction (publish adult-verified identity + contacts
consistently). O1 is separate (reachability/canonical), O4 separate (catalog/pricing),
O5 unknown. So the visible comments represent **at least 3 distinct underlying corrections**
(identity/contacts, reachability, pricing) + 1 unknown — not "only two issues" even if the
dashboard counter says 2 new items. Do not close O5 by assumption.
