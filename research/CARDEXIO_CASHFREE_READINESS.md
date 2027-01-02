# CARDEXIO Cashfree Readiness — 2027-01-02 (documented, NOT submitted)

**Overall: NOT READY / BLOCKED** — code mechanism verified hai, merchant facts
owner se pending hain. Is session mein koi KYC submit nahi, koi billing change
nahi, live payments activate nahi hue. ₹1 authorization / ₹99-after-7-days
structure **owner-approved NAHI mana gaya** — ye sirf proposed disclosure hai
jo subscription page par "proposed" likh kar dikhaya gaya hai.

## Journey audit (official-doc based checklist)

| Check | Status | Evidence / gap |
|---|---|---|
| Website reachable + crawlable | **PARTIALLY VERIFIED** | Prod robots/sitemap ab sahi host par (merge live, fetch VERIFIED). Original crawler failure ka root cause abhi bhi UNKNOWN (site tab bhi fetch hoti thi) |
| Privacy / Terms / Refund / Cancellation pages | **DRAFT** | Pages exist + honest, lekin placeholders hain: legal name ×4, address ×4, support email ×8 — owner facts bina final NAHI |
| Support details | **BLOCKED** | Mechanism: settings set → mailto/wa.me (PR #4 VERIFIED). Values: owner-pending (blank = placeholder UI) |
| Real products + prices | **BLOCKED** | 0 published courses; 3 tiers price-null/unverified. Kuch invent nahi kiya gaya |
| Subscription disclosure | PARTIALLY | Page proposed structure disclose karta hai + "payments not available yet" plain note (V2 copy). Final numbers = owner approval |
| Payment initiation | Code ready, **disabled** | Server-side payload builder strict; sandbox-only; production hard-block |
| Webhook signature | VERIFIED (synthetic) | HMAC + timingSafeEqual; galat sig → 401 (synth 14/14) |
| Idempotency / dedupe | VERIFIED (synthetic) | Duplicate event → `duplicate`, ledger 1 row |
| Amount validation | VERIFIED (synthetic) | Galat amount → 400 |
| Status reconciliation | VERIFIED (synthetic) | ACTIVE grant, CANCELLED revoke, stale ignored |
| Failure handling | VERIFIED (synthetic) | Disabled server → 503; DB-down safe defaults (code) |
| Cancellation handling | Code + policy draft | Policy page placeholder ke saath; final terms owner |
| Refund handling | Policy draft | Refund conditions owner-approved values pending |
| Duplicate payment prevention | VERIFIED (synthetic) | Dedupe + stale guards tested |

## Objection matrix (carry-forward, unchanged blockers)

- O1 Reachability/canonical — fix MERGED + prod verified. Vercel env
  `NEXT_PUBLIC_SITE_URL` owner confirm kare (agar `cardexio.app` set hai to wahi chalega).
- O2 Legal business name absent — BLOCKED (owner fact; kabhi invent mat karo).
- O3 Support contacts absent — BLOCKED (mechanism ready).
- O4 Pricing absent — BLOCKED (owner plans/prices).
- O5 "Others" objection detail — UNKNOWN (Cashfree se exact text chahiye).

## Kya ready hai kab (owner pack complete hone par)

1. Adult owner `cashfree-remediation/OWNER_FACTS_APPROVAL_CHECKLIST.md` privately bhare.
2. Legal pages placeholders → asal facts (adult review ke saath publish).
3. Support email/WhatsApp Admin Settings mein.
4. Plans/prices confirm → DB publish; subscription page numbers final.
5. Cashfree dashboard mein webhook URL + env (sandbox pehle, production baad mein
   alag authorization ke saath).
6. Adult khud Cashfree reply submit kare. Agent kabhi submit nahi karega.

## Safety locks (current, verified)

Payments default-disabled; production hard-block code mein; entitlements sirf
verified webhooks se; secrets env-only, repo mein kabhi nahi (scan clean).
