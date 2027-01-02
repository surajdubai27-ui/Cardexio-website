# CARDEXIO Test & Evidence Ledger — 2027-01-02 BHEEM session

Environment: Node v22.22.3 · npm scripts from package.json · embedded PostgreSQL 17.12 local ·
prod build (Next 16) on 127.0.0.1:3001 · browser emulation (puppeteer-core + chromium), **physical device nahi**.

| Time (UTC) | Command / action | Env | Exit | Pass/Fail/Skip | Limits |
|---|---|---|---|---|---|
| 14:41–14:43 | baseline typecheck/lint/tests(28) | local | 0 | 28/0/0 | pre-change baseline |
| ~14:48 | gh pr view 5 + files API | GitHub | 0 | PR5 OPEN at that time (baad mein MERGED mila 14:52) | — |
| 15:00 | `RUN_DB_TESTS=true npm test` (BHEEM guards add) | local DB | 0 | **40/40** | 1 test pehle fail (import-order assumption) → fix → 40/40 |
| 15:01 | runtime auth python checks | local prod | 0 | anon 401×4, student register 201, student→admin 401, tamper→503, enrollments [] | synthetic row delete VERIFIED |
| 15:02 | DB-down server checks | dead DATABASE_URL | 0 | 5/5 routes 200 | banner homepage par |
| 15:03 | build + synth webhook | local prod, fake secret | 0 | **14/14** | synthetic only |
| 15:03 | width screenshots script | emulation 320–1280 | 0 | 8 captures, h-overflow false ×6 | emulation ≠ device |
| 15:04 | final build+tests | local | 0 | build 0, tests 40/40 | — |
| 15:04+ | gh pr checks (PR #5 prior) | GitHub CI | — | verify PASS (merge commit par bhi) | — |

## NOT RUN (honest list)

- Lighthouse throttled lab (network download blocked hota sandbox se; tool install possible tha par run nahi kiya) — koi lab score claim nahi.
- Physical device: notch/keyboard/landscape/font-scale — UNKNOWN.
- Screen reader walk — NOT RUN.
- Refund-event synthetic HTTP, currency-mismatch HTTP, DB-transient-failure chaos — pending (matrix PAY-013/015/018).
- Logout-then-reuse session test — pending.
- Admin publish flow end-to-end — NOT RUN this session.
- Prod DB read-only inspection (orphans/stuck pending) — owner access chahiye.

## Evidence locations

- Screenshots: `audit-evidence/ui-audit-bheem-2027-01-02/`, `ui-audit-v2-2027-01-02/`
- Tests: `tests/` (7 files, 40 tests)
- Synth harness: `/tmp/cardexio-browser/synth-http-test.js` (workspace-bahar, local only — summary yahan दर्ज hai)
- Prod verification: POST_PR5_MERGE_AND_PRODUCTION_VERIFICATION.md
