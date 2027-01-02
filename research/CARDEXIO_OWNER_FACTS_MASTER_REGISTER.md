# CARDEXIO Owner Facts Master Register — 2027-01-02

Rule: jo repo prove nahi kar sakta, wo yahan UNKNOWN/OWNER ACTION hai — guess kabhi nahi.
PAN/Aadhaar/bank details **kabhi is repo mein mat likho** — sirf "provided in dashboard: yes/no" status rakho.

## 4.1 Legal entity & merchant identity

| Field | Needed for provider? | Needed on public site? | Owner-only? | Evidence type | State | Safe place to enter |
|---|---|---|---|---|---|---|
| Legal name (documents par jaisa) | Yes | **Yes** (footer + Contact/support page par visible hona chahiye — Cashfree official FAQ) | Yes (adult) | Legal document held by owner | **BLOCKED-OWNER** (`[LEGAL BUSINESS NAME]` ×4 legal pages) | Dashboard KYC + (approved hone par) legal pages/footer |
| Entity type | Yes | No (sirf agar claim karna ho) | Yes | Registration docs | **UNKNOWN** | Dashboard only |
| Public business address | Yes | Yes (contact page par) | Yes | Owner-approved display address | **BLOCKED-OWNER** (`[BUSINESS ADDRESS]` ×4) | Dashboard + support page |
| Country/jurisdiction | Yes | Policies mein | Yes | — | UNKNOWN (India assumed nahi kiya) | Policies (owner review) |
| Registration number | If registered | Only if registered | Yes | Certificate | **UNKNOWN — invent mat karo** | Dashboard |
| GST status/number | If registered | Only if relevant | Yes | GST cert | **UNKNOWN** | Dashboard |
| PAN / ID numbers | Yes (dashboard) | **NEVER public** | Yes | — | NOT IN REPO (rule) | Dashboard only, masked status yahan |
| Authorised signatory + capacity | Yes | No | Yes (eligible adult) | Board/owner authorisation | **BLOCKED-OWNER** | Dashboard |
| Beneficial owners (>10%) | Yes (Cashfree new flow) | No | Yes | BO declarations | **BLOCKED-OWNER** | Dashboard |
| Business email/phone ownership verified? | Yes | Contacts section dekho | Yes | Mailbox/phone access test | **BLOCKED-OWNER** | Admin Settings |

Age gate (spec §1.4): merchant account sirf eligible adult kholega. Minor user
KYC/contract nahi karega — agent technical pack taiyaar rakhega.

## 4.2 Public support contacts — dekho `CARDEXIO_PUBLIC_CONTACT_VERIFICATION.md`

## 4.3/4.4 Products, plans, pricing — dekho `CARDEXIO_PRODUCT_AND_PRICING_TRUTH_REGISTER.md`

## 4.5 Offer facts (current verified state)

| Field | State |
|---|---|
| Live offer active? | **NO** — status placeholder; UI ab deactivated honest state dikhata hai (BHEEM fix) |
| Code | Koi asal code nahi; nakli `[YOUR_REDEEM_CODE]` ab screen par render hi nahi hota |
| Eligibility/dates/limits | **UNKNOWN/BLOCKED** — owner decide karega tabhi settings se aayega |
| Funded/authorised by business? | N/A jab tak offer live nahi |

## Downstream impact jab tak BLOCKED

Legal pages DRAFT placeholders ke saath → Cashfree website-review likely fail
(official: legal name website par visible hona mandatory check hai). Support
placeholder → contact check fail. Pricing absent → products/pricing check fail.
Isliye ye teeno P0 hain (MASTER_DECISION_REGISTER).
