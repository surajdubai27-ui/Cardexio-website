# CARDEXIO Product & Pricing Truth Register — 2027-01-02

Source of truth rule: **admin panel mein published + verified row hi public sach hai.**
Seed defaults aur marketing copy uske aage kuch nahi hain. Jo yahan UNKNOWN hai,
wo website par bhi nahi dikh sakta.

## Courses/products (current verified state)

| Field | State | Evidence |
|---|---|---|
| Published courses count | **0** | Local DB inventory + prod homepage "No Courses Published Yet" (live fetch) |
| Koi course purchasable hai? | **NO** — sahi hai, khaali catalog honest hai | Prod fetch |
| Fake ratings/reviews/students | **None** — policy aur code dono mein nahi | Features section data-driven |
| Course fields required jab publish ho | name, included/excluded, audience, delivery format, language, duration/access, instructor (sirf asal), availability, price INR, tax treatment (owner/accountant se), access start/expiry, device needs, refund applicability, support route | Spec §4.3 — admin form in fields ko cover kare to checklist se verify hoga |

## Membership plans

| Plan (code) | Public name | Price | Billing | State |
|---|---|---|---|---|
| FREE | Free | null (DB) | — | Unverified; card par price nahi dikhta (sahi) |
| SHADOW_PRO | Shadow Pro | null (DB) | — | Unverified; tagline live DB se purani ("configured inside") — admin edit pending |
| ROYAL_MEMBER | Royal Member | null (DB) | — | Unverified |

## Recurring proposal (UNCONFIRMED)

₹1 authorization → ₹99/month after 7 days: **owner-approved NAHI, provider-confirmed NAHI.**
Code mein plan constant hai (`CARDEXIO_MONTHLY_PLAN` in cashfree.ts) lekin payments
default-disabled + production hard-blocked hain, isliye customer par koi charge nahi
ja sakta. Customer-facing disclosure preview (jab approved ho) is format mein dikhega:

> "You authorize ₹1 today. First charge ₹99 on [date/rule]. Renews ₹99 every month
> until you cancel. Cancel via [route]; access ends [rule]."

## Price disclosure preview (template — numbers owner ke baad bhare jayenge)

Amount payable now: ___ INR · Recurring: ___ INR / ___ · First renewal trigger: ___
Tax/fees: ___ · Cancel route: ___ · Access after cancel: ___

## Consistency rule

Homepage card = subscription page = checkout = admin DB value — chaaro ek hi approved
truth se aayenge (DB published row). Contradiction mile to public page roko, owner se
confirm karo — agent khud ek value nahi chunege. (Consistency matrix:
CARDEXIO_CASHFREE_WEBSITE_REVIEW_AUDIT.md §consistency.)
