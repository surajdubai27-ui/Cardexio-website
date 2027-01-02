# CARDEXIO Cashfree Website Review Audit — 2027-01-02 (production domain)

Har route production host `cardexio-website.vercel.app` se anonymous check kiya
(independent fetch + runtime). 200 aana kaafi nahi — visible content bhi dekha.

## Route-by-route (WEB-001..015)

| Route | Status | Visible content issue? |
|---|---|---|
| `/` (WEB-001) | 200 anon | Hero/download/courses sections sahi; **Offer ab deactivated honest** (prod par purana placeholder copyable code dikha tha is session ke fix se PEHLE — fix PR #6 mein jayega phir prod) |
| Courses (`/#courses`, WEB-002) | 200 | "No Courses Published Yet" honest; koi purchasable nakli product nahi ✓ |
| Pricing/membership (`/#membership`, WEB-003) | 200 | Prices blank (owner-pending) — cards price nahi dikhate, jhootha number nahi ✓ |
| Subscription (WEB-004) | 200 | Proposed ₹1/₹99 disclosure "proposed" likh kar; payments not available yet ✓ |
| Privacy (WEB-005) | 200 | DRAFT placeholders (legal name/address/email) — owner-blocked |
| Terms (WEB-006) | 200 | DRAFT placeholders |
| Refund (WEB-007) | 200 | DRAFT placeholders |
| Cancellation (WEB-008) | 200 | DRAFT placeholders |
| Support (WEB-009) | 200 | Form live; direct contacts placeholders (owner-blocked) |
| Canonical (WEB-010/011) | robots+sitemap sahi host VERIFIED | Homepage meta tags markdown fetch se verify nahi (limitation) |
| Robots (WEB-012) | Disallow admin/api/learn sahi | ✓ |
| Retired domain (WEB-013) | Source mein `cardexio.app` fallback khatam (PR #4); env override UNKNOWN | Owner Vercel env confirm kare |
| Placeholder as fact (WEB-014) | Legal placeholders DRAFT-labeled hain, "verified" claim nahi | Owner facts aane par bharenge |
| Unavailable purchasable (WEB-015) | Koi checkout purchasable nahi (payments disabled) | ✓ |

## Domain/crawler (5.4)

- Prod pages anonymous khulte hain — **SSO wall nahi hai** public pages par (VERIFIED fetch).
- Dashboard protection setting UNKNOWN — owner confirm kare (DEP-004).
- www/non-www: sirf Vercel host hai; custom domain status UNKNOWN.
- Crawler: robots sahi; provider bot block ka is session mein koi saboot nahi
  (original crawler failure ka cause ab bhi UNKNOWN).

## Consistency matrix (24) — abhi ke liye

| Field | Homepage | Subscription page | Legal pages | DB/admin | Match? |
|---|---|---|---|---|---|
| Legal name | nahi dikhta | nahi | placeholder | — | OWNER-PENDING (contradiction nahi, absence hai) |
| Prices | blank | proposed ₹1/₹99 labeled | terms placeholder | null | Consistent-pending ✓ (koi conflicting number nahi) |
| Offer | deactivated (fix pending deploy) | — | — | placeholder status | Fix ke baad consistent |
| Support | form only | support link | placeholder contacts | settings blank | Consistent-pending |

## Verdict

Technical accessibility: **PASS**. Content readiness for review: **FAIL until owner facts**
(legal name visible — RQ-01, contacts — RQ-04, products/pricing — RQ-02/05/06).
