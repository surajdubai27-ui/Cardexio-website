# CARDEXIO × Cashfree — Master Execution Checklist

**Source plan:** `CARDEXIO_CASHFREE_REMEDIATION_ROADMAP.txt` (attached by owner, treated as master plan)
**Executed:** 2027-01-02 · **Branch:** `arena/6997f8c1-cardexio-website` (new PR from this branch; PR #3 already merged to `main`)
**Evidence labels:** VERIFIED = actually tested/observed this run · NOT VERIFIED = not tested · BLOCKED = owner/approval dependency · UNKNOWN = insufficient evidence.
Label note: prior reports used "NOT RUN"; roadmap wording is "NOT VERIFIED" — same meaning here.

## Rules applied (owner instructions + roadmap §B)

1. Existing working features preserved — verified by full test suite after every change.
2. No fake legal/contact/pricing/course/document data created anywhere.
3. Owner-information STOP points are marked **STOP — OWNER INPUT REQUIRED**; work continued only on independent safe parts.
4. Safe local code changes done by agent; relevant tests run after each change.
5. No production deployment, no Cashfree submission/reply, no KYC, no live payment, no secret change.
6. Payments/AutoPay remain disabled; production hard-block in `src/lib/cashfree.ts` untouched.

## Phase status

| Phase | Title | Status this run | Evidence |
|---|---|---|---|
| 0 | Freeze & baseline | **DONE** (VERIFIED) | `BASELINE.md`; payment code unchanged in diff |
| 1 | Objection→evidence matrix | **DONE**, "Others" row **UNKNOWN** | `CASHFREE_OBJECTION_MATRIX.md` |
| 2 | Adult owner facts pack | Template **DONE**; facts **STOP — OWNER INPUT REQUIRED** | `OWNER_FACTS_APPROVAL_CHECKLIST.md` (blank fields only) |
| 3 | Live reachability diagnosis | **DONE** — causes found, code fix in PR, deploy pending adult | `PUBLIC_CRAWLABILITY_REPORT.md` |
| 4 | Legal identity & contact fix | Mechanism **VERIFIED**; facts **STOP — OWNER INPUT REQUIRED** | `LEGAL_IDENTITY_CONTACT_CHECK.md`; tests 28/28 |
| 5 | Products/services & pricing | **BLOCKED** — no real catalog/prices supplied; nothing invented | `PRODUCTS_PRICING_TRUTH_MATRIX.md` |
| 6 | Policies & journey consistency | Review **DONE**; placeholders remain → exit gate **NOT MET** | `POLICY_PAGE_REVIEW.md` |
| 7 | Engineering QA & PR prep | **DONE** locally (typecheck/lint/tests/build/audit/secret scan) | This checklist §Test evidence; PR #4 |
| 8 | Deployment & external verification | **NOT VERIFIED — BLOCKED** on explicit adult deployment authorization | `PRODUCTION_VERIFICATION_REPORT.md` |
| 9 | Cashfree response pack | Draft **DONE**; submission **ADULT ONLY — STOP** | `CASHFREE_REPLY_DRAFT.md` |
| 10 | After-review payment track | **Separated** — payments stay disabled; no activation work done | §Phase 10 below |

## STOP — owner inputs required (nothing below was invented)

1. **STOP (Phase 2/4):** exact legal business name, entity type, public business address, registration/GST status — from the adult account-holder's KYC documents, approved for publication.
2. **STOP (Phase 2/4):** monitored support email + phone/WhatsApp the adult authorizes publicly (enter later in Admin settings; mechanism ready).
3. **STOP (Phase 2/5):** real sellable products/courses with exact INR prices, billing type/period, deliverables and access timing; confirmation whether proposed ₹1/₹99 structure is the actual offer.
4. **STOP (Phase 2/6):** approved refund conditions, cancellation/access-grace, ₹1 treatment, retention period, jurisdiction wording.
5. **STOP (Phase 1):** expanded "Others" reviewer comment (adult screenshot from Cashfree dashboard) or adult asks Cashfree to clarify.
6. **STOP (Phase 3/8):** confirm canonical host (code fallback now = `cardexio-website.vercel.app`, the Cashfree-submitted/live host) or set `NEXT_PUBLIC_SITE_URL` + attach custom domain in Vercel.
7. **STOP (Phase 8):** explicit adult authorization to merge/deploy.
8. **STOP (Phase 9):** adult personally reviews and submits the Cashfree reply.

## Test evidence (2027-01-02, local)

Run after each change; final state: `npm run typecheck` exit 0 · `npm run lint` exit 0 ·
`RUN_DB_TESTS=true npm test` **28/28 passed** (5 files; +6 new remediation tests) ·
`npm run build` exit 0 · `npm audit --omit=dev --audit-level=high` — see PR/commit notes ·
secret scan of tracked files clean. One intermediate Footer edit broke syntax, was caught by
typecheck, reverted via `git checkout`, and re-applied cleanly — no broken state committed.

## Phase 10 (separate track — deliberately NOT executed)

Website review ≠ payment activation. Production Cashfree remains hard-blocked in code
(VERIFIED by existing tests: disabled-by-default + production blocked) and disabled in env.
Any sandbox/production payment work needs separate adult authorization later. No change made.

## Final readiness

**NOT READY / BLOCKED for Cashfree re-review submission** until STOP items 1–6 are supplied
by the adult owner and item 7 (deployment) is authorized. Engineering mechanism work that
does not need owner facts is complete in the PR.
