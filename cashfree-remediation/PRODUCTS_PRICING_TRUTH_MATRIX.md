# Phase 5 — Products / services & pricing truth matrix

**Status: BLOCKED — OWNER INPUT REQUIRED. No course, price, benefit, or screenshot was invented.**

## Current truth (VERIFIED 2027-01-02)

| Item | Website today (production fetch) | Local DB | Truth status |
|---|---|---|---|
| Courses | "No verified courses have been published to this website yet. Course Catalog Pending Sync" | 0 rows, 0 published | Nothing sellable is described with price — matches Cashfree objection O4 |
| Membership tiers | FREE / SHADOW PRO / ROYAL MEMBER shown as "Pending App Data", no prices, no benefits list | `price_label=null`, `benefits=[]`, `is_verified=false` ×3 | Pricing intentionally withheld until verified — but reviewer requires visible pricing |
| Redeem offer | `[YOUR_REDEEM_CODE]` placeholder + explicit notice | status `placeholder` | Not a real offer yet |
| App screenshots | Honest empty frames ("Pending real app capture") | 0 screenshots | Real captures required from owner |
| Proposed subscription ₹1 → ₹99 (7d) → ₹99/mo | Described on `/subscription` as **proposed, NOT ACTIVE**, payments DISABLED | Code plan exists, disabled | **NOT adult-confirmed as the final offer** in this audit; ₹1 treatment undecided |

Production content and local DB agree (both seed-state). The real Android catalog/pricing
inside the APK was **NOT audited** (APK reachability from sandbox NOT VERIFIED; no app
access). Whether homepage feature claims (video lessons, quizzes, certificates) match a
real published course remains **UNKNOWN** until owner supplies the real catalog.

## Required to unblock (STOP — adult supplies, then agent publishes exactly)

Per checklist C1–C6: real product list with deliverable + access timing; exact ₹ price and
unit/period per item (one-time vs recurring); membership tier prices/benefits as actually
sold in app; confirmation of the ₹1/₹99 structure and ₹1 treatment if that is the real
offer; real screenshots. Display must then match app, admin catalog, backend entitlements,
and Cashfree plan — cross-checked in Phase 6/8.

## Recommendation recorded

If no real, deliverable catalog with final prices is ready, **postpone Cashfree re-review**
rather than submitting placeholder/explanation pages (roadmap Phase 5). Mechanism already
supports this: course `priceLabel` + tier `isVerified` gating in UI (no code change needed
to publish once data is supplied via Admin).
