# CARDEXIO Payment Test Matrix — 2027-01-02

Methods: **U** unit/source-guard tests (vitest) · **H** synthetic HTTP (fake secret, local prod build, DB effects asserted) · **R** runtime curl/python checks · **S** synth suite (14 checks).

| ID | Case | Method | Result | Evidence |
|---|---|---|---|---|
| PAY-001 | Server creates order from trusted plan | U+H | PASS | Schema: koi amount field nahi; builder plan constants |
| PAY-002 | Browser cannot override amount | R | PASS | Tampered `amount:1` ke saath bhi disabled 503; field schema se bahar |
| PAY-003 | Browser cannot impersonate user | R | PASS | Anon create → 401; identity session se |
| PAY-004 | Duplicate checkout safe | U (code) | PARTIALLY | Rate-limit 5/hr + idempotent create path (prior tests); duplicate-submission HTTP case pending |
| PAY-005 | Return URL ≠ proof | U | PASS | Status route read-only (insert/update absent — test guard) |
| PAY-006 | Missing signature rejected | H | PASS | 401 |
| PAY-007 | Invalid signature rejected | H | PASS | 401 ×2 scenarios |
| PAY-008 | Valid signed event accepted | H | PASS | outcome processed |
| PAY-009 | Repeated event idempotent | H | PASS | duplicate → ledger rows = 1 |
| PAY-010 | Out-of-order cannot downgrade | H | PASS | stale ACTIVE after CANCELLED ignored |
| PAY-011 | Unknown order safe | U | PASS (code) | `unknown_subscription` outcome, grant nahi |
| PAY-012 | Amount mismatch rejected | H | PASS | ₹500 → 400 |
| PAY-013 | Currency mismatch | U | PARTIALLY | Payload validator currency check (code); alag HTTP case pending |
| PAY-014 | Provider timeout safe state | S (disabled) | PARTIALLY | Disabled → 503 recoverable; real provider timeout mock pending |
| PAY-015 | DB transient failure retry | — | **NOT RUN** | Webhook 500 generic path code mein; chaos test pending |
| PAY-016 | Failure grants no access | H (design) | PASS | Sirf ACTIVE verified grant karta hai; enrollments empty jab tak event nahi |
| PAY-017 | Success grants exactly once | H | PASS | enrollment active 1 row; duplicate par bhi 1 |
| PAY-018 | Refund reconciled | — | **PARTIALLY/NOT RUN** | Refund-event synth pending; CANCELLED revoke VERIFIED hai |
| PAY-019 | Cancellation handled | H | PASS | CANCELLED → revoked |
| PAY-020 | No live charge in tests | H | PASS | Fake secret, sandbox env, cleanup done har run |

## Extra journeys covered this session (runtime, local prod)

- Anon → admin/overview 401 · student cookie → admin 401 (AUTH-004)
- Student register (synthetic) → payment status 200 (enabled:false, koi secret nahi) → enrollments [] (cleanup: row delete VERIFIED)
- DB-down (dead DATABASE_URL): `/`, `/support`, `/learn`, `/privacy`, `/subscription` sab 200, homepage degraded banner (R3 closed)

## Suite totals

vitest **40/40** (7 files) · synth HTTP **14/14** · typecheck/lint/build 0.
Ye sab **synthetic/local** evidence hai — live Cashfree, real bank debit ya approval ka saboot NAHI.
