# CARDEXIO Customer Journey Tests — 2027-01-02

Journeys A–O (spec §11.3). Environment har row mein likha hai — local prod build /
emulation / prod fetch. Real-device journeys alag se pending hain.

| Journey | Result | Evidence & limits |
|---|---|---|
| A. Visitor homepage samjhe | PASS (emulation) | 320–430 + desktop screenshots; CTA visible |
| B. Real course discover | **BLOCKED** | 0 published courses (owner content) — honest empty state VERIFIED |
| C. Price/recurring samajh | PARTIALLY PASS | Subscription disclosure labeled "proposed", payments unavailable — final numbers owner-pending |
| D. Support/policy reach | PASS | Footer + routes 200 anon (prod fetch + local) |
| E. Student signup/login | PASS (local runtime) | Synthetic register 201 → cookie; row cleanup VERIFIED |
| F. Sirf entitled content | PASS (local) | Enrollments [] for new student; lessons API entitlement check code-level |
| G. Student ≠ admin | **PASS (runtime)** | Student cookie → admin API 401 |
| H. Admin publish verified product | NOT RUN | UI exists (prior sessions); is session mein publish flow test nahi chalaya |
| I. Order create mocked/sandbox | PARTIALLY | Disabled → 503 VERIFIED; sandbox-enabled path prior synth suite mein |
| J. Fake status grant nahi | PASS | Invalid sig 401, redirect-trust design absent (status route read-only) |
| K. Valid webhook grants once | PASS (synth) | ACTIVE → enrollment; duplicate → no double |
| L. Duplicate webhook | PASS (synth) | outcome duplicate, ledger=1 |
| M. Failure no access | PASS (synth design) | Sirf verified ACTIVE grant karta hai |
| N. Refund/cancel logic | CANCELLED PASS (synth) / REFUND pending | Refund-event HTTP test NOT RUN (gap PAY-018) |
| O. Support/cancel samajh | PARTIALLY | Support form live; cancel route owner-final-terms pending |

## DB-down journey (bonus, is session mein naya)

Dead DATABASE_URL par: `/` 200 degraded banner ke saath, `/support` `/learn`
`/privacy` `/subscription` sab 200 — public site usable rehta hai (VERIFIED runtime).

## Screenshot evidence index

`audit-evidence/ui-audit-bheem-2027-01-02/` (widths + offer-deactivated),
`audit-evidence/ui-audit-v2-2027-01-02/` (hero/offer/courses/membership/scrollspy),
`audit-evidence/ui-audit-2027-01-02/` (V1 baseline). Har capture: route + viewport
filename mein; commit tested = PR #5 merged code + is session ke local fixes
(offer/320px fixes prod par PR #6 merge ke baad hi dikhenge).
