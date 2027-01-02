# Phase 8 — Deployment & external verification report

**Status: NOT VERIFIED — BLOCKED on explicit adult deployment authorization. No deployment was made by the agent.**

## Current production (diagnosed, not deployed by agent)

- Host: `https://cardexio-website.vercel.app` reachable via independent fetch (Phase 3).
- Serving build appears to be `main` `68ba45a` (PR #3 content present in fetched homepage).
- Known production defect pending the PR fix: canonical/sitemap/OG base URL resolves to
  `cardexio.app` (not reachable via independent fetch). Fix is code-ready in the PR;
  effect on production additionally depends on the Vercel env var (see Phase 3 caveat).

## After adult authorization — exact steps to execute & record here

1. Adult approves PR + canonical host decision (E1/E2); confirm
   `NEXT_PUBLIC_SITE_URL` in Vercel equals the canonical host (or unset to use new fallback).
2. Merge/deploy; record commit SHA, deployment ID, timestamp, READY status.
3. Re-run Phase 3 route table against the exact Cashfree-submitted URL (independent fetcher
   + a second public tool if available); confirm sitemap/robots/OG now on canonical host.
4. Logged-out browser screenshots of `/`, pricing/catalog, all policy pages, `/support`
   with real contacts; save under `audit-evidence/production-verification-<date>/`.
5. Only then mark Phase 8 VERIFIED. "READY" badge alone is insufficient (roadmap).

**Agent confirmation:** no production deployment, domain change, env change, or secret
change was performed in this run.
