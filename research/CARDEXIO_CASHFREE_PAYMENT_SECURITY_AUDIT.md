# CARDEXIO Cashfree Payment Security Audit — 2027-01-02

Official protocol (checked today): `Base64(HMAC-SHA256(x-webhook-timestamp + rawBody, secret))`,
raw body unmodified, headers `x-webhook-signature` + `x-webhook-timestamp`, ~5 min replay
window recommended. Sources: cashfree.com/docs/api-reference/payments/latest/subscription/webhook-signature
aur .../webhooks/payloads-and-signatures.

## Verified controls (code + runtime)

| # | Control | Evidence | Verdict |
|---|---|---|---|
| S1 | Raw body pehle, parse baad mein | webhook route: `await req.text()` → `processVerifiedCashfreeWebhook` (test asserts order) | PASS |
| S2 | Constant-time compare | `crypto.timingSafeEqual` (cashfree.ts:263) — docs ke `===` se mazboot | PASS |
| S3 | Replay window 5 min | `CASHFREE_WEBHOOK_MAX_AGE_MS = 5*60*1000` + verify mein age check | PASS |
| S4 | Missing/invalid sig reject | Synth: invalid → 401, missing → 401 | PASS |
| S5 | Amount from server plan, not browser | zod schema mein amount field hai hi nahi; payload builder plan constants se; tamper test runtime: amount bhejkar bhi 503 disabled (field ignore) | PASS |
| S6 | Identity from session, not body | create route `getCurrentStudent()` → 401 anon (runtime VERIFIED) | PASS |
| S7 | Duplicate event idempotent | DB `provider_event_id UNIQUE` + dedupe outcome; synth duplicate → ledger 1 row | PASS |
| S8 | Stale/out-of-order guard | Synth: CANCELLED ke baad stale ACTIVE → `stale_event`, enrollment revoked raha | PASS |
| S9 | Amount mismatch reject | Synth: ₹500 payload → 400 | PASS |
| S10 | Unknown subscription safe | outcome `unknown_subscription` → 200 (retry rokne ke liye), koi grant nahi | PASS by design |
| S11 | Disabled mode fail-closed | Webhook disabled → 503; create disabled → 503 (runtime VERIFIED) | PASS |
| S12 | Return URL trust nahi | Status endpoint read-only DB; grant sirf webhook path se | PASS |
| S13 | Secrets exposure | Env server-only; status response mein sirf enabled/environment/reason (runtime body VERIFIED, koi key nahi); secret scan clean | PASS |
| S14 | Same-origin on browser-called payment API | `enforceSameOrigin` create route par; webhook par lagaya nahi (Cashfree server call karta hai — sahi) | PASS |
| S15 | Rate limit create par | 5/hr per student+IP; degraded → 503 fail-closed | PASS (code) |

## Gaps / watch items (not vulns found)

1. **Webhook version drift (RQ-14):** Code 2025-01-01 payload shape par hai; official FAQ kehta
   hai current 2026-01-01 hai aur purane versions alag structure dete hain. Dashboard version
   owner confirm kare; mismatch par payload mapping dobara verify hogi. Provider question #3.
2. **No replay/resend (RQ-13):** Cashfree subscription webhooks replay nahi karta; lost event
   par reconciliation polling (Fetch Single Charge) code mein nahi hai — P2 gap, live se pehle design.
3. **Refund event path:** REFUND_STATUS handling code mein documented states tak seemit hai;
   synthetic refund-event HTTP test is session mein NAHI hua (matrix PAY-018 = PARTIALLY).
4. **Currency mismatch explicit test:** amount mismatch tested hai; currency mismatch ka
   alag synth case pending (code payload validator currency check karta hai — unit level).
5. Error response 500 generic hai webhook catch mein (leak-safe) ✓; console.error sirf
   generic message log karta hai, payload/secret nahi ✓.

## Verdict

Payment security (code+synthetic): **PASS**. Live-money readiness iska matlab NAHI hai —
dashboard approval, whitelisting, webhook version alignment aur reconciliation polling
alag gates hain (CASHFREE_CURRENT_STATUS).
