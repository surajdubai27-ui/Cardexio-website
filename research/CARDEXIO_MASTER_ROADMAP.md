# CARDEXIO Master Roadmap — 2027-01-02

Priorities: **P0** critical correctness/security/payment risk · **P1** major user-facing ·
**P2** important quality · **P3** optional polish.
Effort: S ≤ half day · M 1–2 days · L 3+ days (engineering estimate, calendar nahi).

## A. Brand identity & visual consistency — P3 · M
- Existing: dark violet/gold identity consistent hai; gold restraint + all-caps headings brand style ke hisaab se zyada hain (heuristic, owner call).
- Desired: owner-approved brand sheet (colour ramp tokens, gold usage guide, Cinzel caps policy).
- Tasks: brand token doc; gold usage audit (row 12); heading-case decision.
- Depends: owner brand sign-off. Acceptance: tokens documented; har screen unke hisaab se pass.
- Evidence: token file + screen sweep screenshots.

## B. Homepage & hero — P1 (mostly done) · S remaining
- Done: mobile copy-first, CTA first screen (VERIFIED V2 screenshots).
- Baaki: desktop hero fresh screenshot verify (prior captures pre-V2 code ke hain).
- Acceptance: 412/360/desktop viewports par CTA visible sahi order mein.

## C. Android-first responsive — P1 · M
- Exists: 360/412 emulation verified. Pending: 320px, landscape, font-scale 200%,
  real-device (notch/keyboard) tests (matrix 44,47,48,49 UNKNOWN).
- Acceptance: har size par koi clipped control nahi; targets ≥48dp measured.

## D. Desktop/tablet — P2 · S
- Fresh desktop screenshots (1440/768), grid/stretch check, hover states.
- Acceptance: screenshots V2 folder mein + koi overflow defect nahi.

## E. Navigation & IA — P1 done core · P2 baaki
- Done: scrollspy active tab.
- Baaki: hamburger justification user-test (row 34); drawer exclusive items
  (Portal/Subscription) bottom-bar mein lane ka decision.
- Acceptance: 5-user task test ≥4/5 pass.

## F. Download experience — P1 · S
- Existing state: steps/copy plain; mechanism verified.
- Baaki (owner): APK URL current hai? min Android version confirm karke settings mein daalo.
- Acceptance: link live APK par jaye; compatibility text verified value dikhaye.

## G. Offer & redemption — P1 BLOCKED · S (after owner)
- Owner: asal offer code policy (public vs per-user), eligibility, limit note.
- Then: placeholder hatao, code settings se; copy already plain hai.
- Acceptance: placeholder string prod par zero; ek real (owner-approved) flow test.

## H. Courses & learning — P1 BLOCKED · M (after owner)
- Owner/admin: real courses publish (title/desc/price/eligibility), lessons.
- Then: search/filter/category live test; empty states retire.
- Acceptance: ≥1 published course end-to-end (list→detail→lessons gate).

## I. Membership & subscription — P0 BLOCKED · M (after owner)
- Owner: tiers ke REAL prices/benefits + ₹1/₹99 structure approve ya reject.
- Then: cards par price; subscription disclosure final numbers ke saath.
- Acceptance: koi card bina verified price ke "buy" na dikhaye (policy pehle se).

## J. Preview & demonstration — P2 BLOCKED · S (after owner)
- Owner: real app screenshots upload (admin screenshots). Frames ready hain.
- Acceptance: ≥3 real captures with captions; fake mockup zero.

## K. Student portal — P2 · S
- Exists: login/register/session verified (code+tests).
- Baaki: keyboard-overlap device test; error copy polish done.
- Acceptance: real Android keyboard par submit reachable.

## L. Support & contact — P1 BLOCKED (facts) · S
- Mechanism VERIFIED (PR #4): settings set karte hi mailto/wa.me live.
- Owner: support email + WhatsApp number confirm karke Admin Settings mein daalo.
- Acceptance: tap → sahi app; ek test message deliver.

## M. Footer & legal navigation — P2 · S
- Exists: links complete, tap targets ab 44px.
- Baaki: legal identity/contacts footer mein owner facts ke saath (Owner Decisions doc).
- Acceptance: footer crawl = saare legal pages 1 tap.

## N. Accessibility — P1 · M
- Done: focus-visible, contrast sampled pass, aria labels main controls.
- Baaki: full text-class contrast crawl (gradient text incl.), screen-reader pass,
  keyboard walk, resize-200% test.
- Acceptance: WCAG 2.2 AA checklist items evidence ke saath pass (1.4.3, 2.4.7, 4.1.2…).

## O. Performance & loading — P1 · M
- Done: image optimization ON (hero 382KB→7–31KB served).
- Baaki: lab throttled run (Lighthouse mobile slow-4G, Moto-class CPU) — LCP/TBT
  lab indicators; field CrUX jab traffic aaye; JS route-split (row 85 ~243KB gzip total);
  dynamic-route TTFB tradeoff review (nonce CSP vs cache).
- Acceptance: lab LCP ≤2.5s indicator + documented budget; field p75 jab data mile.

## P. SEO & discoverability — P1 · S
- Done: canonical unification live (robots/sitemap VERIFIED prod).
- Baaki: OG/canonical meta prod fetch verify; `NEXT_PUBLIC_SITE_URL` env owner confirm;
  per-page titles.
- Acceptance: prod HTML meta crawl sahi host par.

## Q. Security & privacy — P0 (review done) · S baaki checks
- Done (code level): CSP nonce, cookies, scrypt, rate-limit fail-closed, webhook HMAC
  timing-safe, deps 0 vuln, secret scan clean. Detail: SECURITY_REVIEW.md.
- Baaki: privacy policy mein owner facts (entity, retention) — BLOCKED owner.
- Acceptance: legal pages final facts ke saath; koi placeholder public par nahi.

## R. Cashfree merchant-readiness — P0 BLOCKED · M (after owner)
- Code ready: disabled-by-default, sandbox-only, production hard-block, idempotency,
  dedupe, status handling — synth 14/14.
- Blockers: legal name/address/contacts/pricing/"Others" objection (Owner Decisions).
- Acceptance: owner pack complete → Cashfree reply adult submit kare. Agent submit NAHI karega.

## S. Analytics & consent — P2 · M (owner decision)
- Abhi: koi analytics/tracker nahi (privacy plus; measurement minus).
- Decision chahiye: analytics rakhen ya nahi; rakhen to consent + privacy update.
- Acceptance: owner decision doc mein; bina consent tracker zero.

## T. Testing & release readiness — P1 · M
- Exists: 34 tests + synth payment + build/lint/typecheck CI.
- Baaki: device matrix, a11y crawl, throttled perf run, DB-down support test (R3 prior NOT RUN).
- Acceptance: TEST_EVIDENCE format mein har run documented; release gate = RELEASE_READINESS.md.

## Customer journey check (har screen 6 sawaalon par)

Landing→samajh→Download/Offer→Courses→Membership→Subscription→Payment(disabled)→Support.
Abhi: "cost kitna, next kya" — courses/prices owner-pending hone se jawab honest
"coming soon" hai. Payment stage par subscription page disclosure + disabled gate
clear hai. Support form har page se reachable (footer). Journey tabhi complete
hogi jab owner facts (G,H,I,L) aa jayein.
