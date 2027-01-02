# Phase 0 — Baseline (freeze & preserve)

**Recorded:** 2027-01-02 · **Labels:** VERIFIED = observed this run.

## Repository baseline (VERIFIED via git/gh this run)

- `main` = `68ba45a5c273872b7f0b374e1ea592b8214650c6` ("Merge pull request #3"), matches roadmap.
- PR #3: merged 2027-01-01T07:05:35Z, head `e595212` (gh API verified this run).
- Working branch `arena/6997f8c1-cardexio-website` at `e595212` = ancestor of `main`; new
  remediation commits go on top for a fresh PR. Working tree was clean at audit start.
- Payment code freeze: `src/lib/cashfree.ts` is **not modified** by this remediation
  (check `git diff` in PR). Disabled-by-default + production hard-block preserved (tests VERIFIED).

## Production baseline

- Live host observed: `https://cardexio-website.vercel.app` (roadmap: Vercel production
  deployment READY + domain verified/attached on 2027-01-02 — **roadmap-reported;
  NOT VERIFIED by this agent** via Vercel, no Vercel access).
- Independent fetch (2027-01-02) of the live site returned current content including PR #3
  changes (subscription disclosure link on homepage) → production appears to serve the
  `68ba45a` build. Deployment ID: **UNKNOWN** (no Vercel access).
- Production environment value of `NEXT_PUBLIC_SITE_URL`: **UNKNOWN directly**, but live
  `robots.txt`/`sitemap.xml`/OG image referenced `cardexio.app`, proving the deployed
  build resolves the base URL to `cardexio.app` (env set to it, or unset using old fallback).
  See `PUBLIC_CRAWLABILITY_REPORT.md`.

## Cashfree screenshot/comment inventory

Source: roadmap §A (dashboard screenshots supplied to roadmap author; image files were
**not** provided to this agent). Visible comments recorded by roadmap:

1. Submitted website could not be reached / considered not live; working business website requested.
2. Legal name in Cashfree profile not found on relevant website pages.
3. Request to update legal name + associated account contact details on the website.
4. Products/services mentioned without pricing; visible pricing/price list requested.
5. An "Others" label is visible; detailed text not visible in supplied screenshots.

Personal contact details from screenshots: **none reproduced here** (roadmap instructs masking;
this agent did not receive the screenshots and must not guess/copy any identity detail).

## Access limits & unknowns

- No Cashfree dashboard, Vercel, bank, or production-DB access in this environment.
- Cashfree crawler failure root cause: **UNKNOWN** (site fetches successfully now via
  independent tool; see Phase 3 report for proven contributing mismatch).
- "Others" comment text: **UNKNOWN — OWNER SCREENSHOT REQUIRED** (adult to expand in dashboard).
- Exact URL string submitted to Cashfree: roadmap states the Vercel domain; agent NOT VERIFIED
  independently (no dashboard access).

**Exit gate:** Baseline recorded above; payment behavior unchanged. ✔ (for recording; unknowns stay open)
