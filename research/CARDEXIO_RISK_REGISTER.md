# CARDEXIO Risk Register — 2027-01-02 (ranked)

Scale: Likelihood × Impact = Low/Medium/High/Critical (evidence-based, numeric precision nahi).

| ID | Risk | L×I | Blocks release? | Mitigation / owner |
|---|---|---|---|---|
| R-001 | PR #5 merged lekin deployment ID unknown | Low × Med | No | Content-level verified; owner dashboard confirm |
| R-002 | Submitted domain ≠ prod host (custom domain/Vercel env) | Med × **High** | **YES (Cashfree review)** | D-17 env confirm; whitelist sahi domain (adult) |
| R-003 | Vercel SSO blocks provider crawler | Low × High | Review only | Public pages anon VERIFIED open; dashboard setting owner confirm |
| R-004 | Legal/merchant facts incomplete | **High × High** | **YES** | Owner pack Steps 1–2 (adult) |
| R-005 | Support contacts placeholder/unmonitored | High × High | **YES** | D-04/D-05 |
| R-006 | Courses/pricing not final | High × High | **YES** | D-06/D-07 |
| R-007 | Offer placeholder misleading users | Med × Med | No (fix in PR #6) | Deactivated UI done; prod par merge ke baad |
| R-008 | Subscription language ambiguous (₹1/₹99 unconfirmed) | Med × High | **YES (payments)** | D-08/D-09 explicit decision; abhi labeled "proposed" |
| R-009 | "Others" objection unknown | High × Med | Review | D-13 exact text lao |
| R-010 | Webhook duplicate/invalid accept | Low × Critical | **YES (security)** | VERIFIED controls; rusted nahi — synth suite har payment change par |
| R-011 | Browser redirect trusted as payment proof | Low × Critical | **YES** | Design: sirf webhook grants; status route read-only |
| R-012 | Admin auth UI-only | Low × High | **YES** | VERIFIED server-side 13/13; test guard laga |
| R-013 | Backups exist but restore untested | Med × **High** | Ops risk | Backup runbook drill (owner) |
| R-014 | Stale DB content contradicts copy | High × Low | No | Shadow Pro tagline live saboot; admin edit plan ready |
| R-015 | Field performance unknown | High × Med | No (unknown ≠ fail) | CrUX jab traffic; lab run pending |
| R-016 | Physical device testing incomplete | High × Med | No | Device matrix pending (owner/device) |
| R-017 | Legal policies ≠ actual behaviour | Med × High | **YES (publish se pehle)** | Retention map ready; owner legal review D-11/D-12 |
| R-018 | Prod secret/config status unknown | Med × High | Review | Env names verified; values dashboard (owner) — kabhi agent ko nahi |
| R-019 (new) | Webhook version drift 2025→2026-01-01 payload | Med × High | **Live payments se pehle** | D-21 dashboard version dekho (provider Q#3) |
| R-020 (new) | No webhook replay → lost event stuck pending | Med × Med | Live se pehle P2 | Reconciliation polling design (RQ-13) |

**Critical (immediate escalation):** R-010/R-011/R-012 are all VERIFIED-controlled today.
Bache hue release blockers sab owner/provider side hain — code side se koi critical open nahi mila.
