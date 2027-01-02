# CARDEXIO UI/UX Research Audit — Version 2 (Corrected)

**Supersedes:** `CARDEXIO_UIUX_RESEARCH_AUDIT.md` (V1, 2027-01-02). V1 ki findings
dobara verify ki gayi; jo galat/thi over-claimed thin, unhe yahan correct kiya gaya hai.
**Evidence:** V1 screenshots (`audit-evidence/ui-audit-2027-01-02/`) + V2 fresh
screenshots (`audit-evidence/ui-audit-v2-2027-01-02/`, prod build, browser emulation
412×915 + 360×800 — **real device nahi**).

## V1 corrections (kya galat tha, kya sahi hai ab)

| # | V1 claim | Correction (V2) | Source |
|---|---|---|---|
| 1 | PR #4 = 23 files | **51 files** (23 + 28 handoff commit). Classification BASELINE mein hai | `gh api` |
| 2 | C12 "install steps mein double numbering" | **Galat.** Icon thematic hai, number title mein ek hi baar hai. Sequence numbers sahi design hain — DEFECT NAHI | `412-download.jpg` re-read + code |
| 3 | S1 "halke text ka contrast 4.5:1 se neeche ho sakta hai" | **Measure kiya: pass hai.** Sampled colours `#857a9e` = 5.12:1, `#8d82a8` = 5.71:1 on `#050507` (WCAG AA large/small thresholds). Shak khatam — lekin poori text-class crawl abhi pending | WCAG 1.4.3 (W3C) |
| 4 | Point 8 "homepage ≤8 screens" as standard | **Universal rule nahi hai.** Ye product hypothesis hai; hata diya standard ke roop mein | — |
| 5 | Point 5 "F-pattern = universal law" | **F-pattern ek reading-pattern observation hai**, sab layouts/cultures par laagu nahi. Heuristic rakha, law nahi | — |
| 6 | Point 62 "har section par scroll-reveal" requirement | **Requirement nahi.** Motion kaaran-based hona chahiye; bina wajah animation + reduced-motion尊重 pehle. Scroll-reveal OPTIONAL polish (P3) | Material motion guidance |
| 7 | "Tap target ≥48px" (CSS px) | **48dp ≠ 48 CSS px.** Material: touch target ≥48×48**dp** (~9mm physical), icon 24dp + padding = 48dp target. Web par CSS px device pixel ratio se map hota hai; humne ≥48**CSS px** rakha kyunki mobile browser par ~1dp ≈ 1px (layout viewport) — lekin terminology correct ki gayi hai | Material 3 target sizes |
| 8 | Point 82 "INP lab proxy TBT se naapo" | **TBT INP ka substitute nahi hai** (web.dev khud kehta hai). TBT lab mein sirf indicator hai; INP field mein measure hota hai | web.dev TBT + INP |
| 9 | CWV thresholds bina context | **p75 field percentiles** hain (mobile/desktop segmented), lab single-run pass/fail nahi. LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 at p75 | web.dev Vitals |
| 10 | Point 14 "14px body standard" | **WCAG koi minimum font-size fix nahi karta.** 14px hamari product readability heuristic hai, standard nahi | WCAG |
| 11 | Gold "15–20%" rule | **Heuristic hai, standard nahi.** Secondary blog sources se aaya tha. Brand restraint ke liye useful thumb-rule, math ka law nahi | — |
| 12 | C9 "bottom bar content dhak deta hai = defect" | **Aadha galat.** Fixed bar ke peeche se content guzarna normal hai; asal defect sirf tab hai jab anchor target ya page-end action bar ke neeche atke. Footer `pb-28` clearance pehle se hai (VERIFIED) | code |
| 13 | C11 "hero 382KB = LCP risk" | **Aadha sahi.** File size 382KB sahi tha, lekin `next/image` optimization mauka tha — asal defect config tha: `images.unoptimized: true` ki wajah se raw PNG serve hota tha. **Fix kiya:** ab 7–31KB WebP serve hota hai (VERIFIED local prod) | next.config.ts + served-size test |
| 14 | Duolingo/black-box secondary sources | V2 mein primary sources prefer kiye: Material 3, W3C WCAG, web.dev. Competitor observations heuristic section mein rakhe (law nahi) | neeche sources |

## Corrected findings register

Status key: **FIXED-V** = fix + verify is session mein · **OPEN** = abhi baaki ·
**NOT-A-DEFECT** = V1 galti thi · **BLOCKED** = owner fact chahiye.

### F-01 — Hero CTA first screen par nahi tha (V1 C1) — **FIXED-V** · Severity: P1
- Evidence: V1 `412/360-hero-viewport.jpg` vs V2 same viewports.
- Fix: mobile order copy-first, portrait `max-w-[260px]`, `pt-6`.
- Verify: V2 screenshots — 412×915 aur 360×800 dono par badge+headline+subtext+
  Download App+Claim Free Course pehli screen mein (VERIFIED, emulation).
- Source: product heuristic (primary CTA visibility) — koi universal "fold rule" claim nahi.
- Repro: V1 screenshot folder vs V2 folder compare.

### F-02 — GET APK pill 360px par wrap (V1 C2) — **FIXED-V** · P2
- Fix: `whitespace-nowrap`, `min-h-[48px]`, icon `shrink-0`.
- Verify: V2 360 screenshot — pill single line.

### F-03 — Bottom-nav active tab nakli tha (V1 C3) — **FIXED-V** · P1
- Evidence: V1 saari screenshots mein Offer hamesha gold (code mein static class tha).
- Fix: IntersectionObserver scrollspy (home/offer/courses/faq), `aria-current`,
  non-home pages par koi tab active nahi.
- Verify: V2 screenshots — Home par Home gold, Courses par Courses gold, Offer par Offer gold.
- Known limit: download/membership/preview sections tracked nahi — unpar sabse
  paas wala tracked tab (Courses) active rehta hai. Acceptable, documented.
- Source: Material 3 navigation (active item visibly indicated).

### F-04 — Customer screens par developer-bhasha (V1 C4/C5) — **FIXED-V** (code) · P1
- Fixes: Features ("Course Catalog Pending Sync" → "No Courses Published Yet",
  database/Admin panel hataaye), Membership ("intentionally withheld" → plain,
  badge "Pending App Data" → "Coming Soon"), Offer (Admin panel/backend hataaye),
  StudentPortal (scrypt/HttpOnly → plain), About/support (website database → plain),
  Download ("pending verification" hataaya), learn page ("server-side" hataaya).
- Verify: source grep clean (legal pages exempt — draft legal text owner approval
  tak technical accuracy rakhta hai) + `tests/uiux-fixes.test.ts` guard + V2 screenshots.
- Baaki gap: DB-driven copy (tier taglines, offer limit note) live DB se aata hai —
  admin panel se edit hoga. Local DB screenshot mein "configured inside CARDEXIO"
  tagline dikhi kyunki purani row hai; seed default fix kiya hai (fresh seeds ke liye).

### F-05 — Tap targets chhote (V1 C8/S2) — **FIXED-V** (main controls) · P2
- Hamburger 40px → 48px (dono jagah), Get APK pill min-h 48px, Hide/Reveal toggle
  min-h 44px + aria-label, footer links min-h 44px.
- Correction: standard **48dp** hai (Material), CSS px se seedha barabar mat samjho.
  Mobile browser layout viewport par 48 CSS px ≈ 48dp ke kareeb hota hai, isliye
  code level par 48px rakha. Icon-only controls par aria-label + focus-visible add.
- Verify: code + tests; real-device measure pending (UNKNOWN).

### F-06 — Keyboard focus invisible tha — **FIXED-V** · P2 (WCAG 2.4.7)
- Fix: `globals.css` mein `a/button/[role=button]:focus-visible` gold outline.
- Verify: test + code. Inputs ka existing gold-border focus rakha.

### F-07 — Hero image raw 382KB serve hoti thi — **FIXED-V** · P1 (perf)
- Root cause: `images.unoptimized: true`.
- Fix: optimization ON. Served (local prod, WebP accept): w256=7.3KB, w384=14.1KB,
  w640=31KB vs source PNG 382,762B. Preload + srcset bhi optimized URLs par.
- Note: Vercel par image optimization limits hain (plan-dependent) — traffic
  badhe to plans check karein. Field LCP abhi bhi UNKNOWN (khaali field data).

### F-08 — Offer hero-content placeholder (V1 C7) — **OPEN/BLOCKED** · P1
- `[YOUR_REDEEM_CODE]` ab bhi placeholder hai (honest label ke saath, copy plain ki).
- Real offer = owner business decision. Design fix tabhi hoga jab asal code hoga.

### F-09 — Khaali sections lambi scroll (V1 C6) — **PARTIALLY OPEN** · P2
- Copy plain ki, lekin courses=0 / tiers unverified / app screenshots absent hain —
  ye owner-content blockers hain, design se nahi bharenge.
- "8-screen limit" V1 rule **removed** (koi standard nahi). Metric sirf track hoga.

### F-10 — Scroll-reveal nahi (V1 C10/W8) — **RECLASSIFIED P3 optional** · P3
- Requirement hata di gayi. Motion sirf tab jab kaaran ho; reduced-motion pehle se
  respected hai (VERIFIED globals). Agar aaye to transform/opacity only, 0.4–0.8s.

### F-11 — Install steps "double numbering" — **NOT-A-DEFECT**
- V1 galti. Numbers rakhe gaye hain (tests guard).

### F-12 — Contrast shak (V1 S1) — **NOT-A-DEFECT (sampled) / crawl pending**
- Computed ratios (on `#050507`): #857a9e 5.12, #8d82a8 5.71, #9c92b6 6.98,
  #b9aed4 9.76, #c6bddc 11.36, #e6c687 12.40 — sab WCAG AA 4.5:1 (normal text) pass.
  Gradient text par ratio position-dependent hai — poori crawl (har text class)
  next audit mein. Large text threshold 3:1 (≥18pt / ≥14pt bold ≈ 24px/18.5px).

### F-13 — Gold restraint (V1 W11) — **OPEN heuristic** · P3
- 15–20% claim standard nahi. Brand-level restraint ek design decision hai jo
  owner review mein hoga; code change is session mein nahi (visual identity = owner call).

### F-14 — Typography all-caps (V1 W10) — **OPEN heuristic** · P3
- WCAG koi font-size/all-caps standard fix nahi karta. Hindi (Devanagari) glyph test
  abhi pending (S3 UNKNOWN) — Cinzel Latin font hai; Hindi copy aane par fallback test.

## Primary sources (V2)

- Material 3 — Designing/structure (target sizes, landmarks, hierarchy):
  https://m3.material.io/foundations/designing/structure
- W3C WCAG 2.2 SC 1.4.3 Contrast (Minimum): https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- web.dev Web Vitals (p75 field thresholds): https://web.dev/articles/vitals
- web.dev INP: https://web.dev/articles/inp
- web.dev TBT (lab proxy, INP substitute nahi): https://web.dev/articles/tbt
- Chrome UX Report / field tools: https://developer.chrome.com/docs/crux (field data abhi nahi)

## Baaki UNKNOWN (is session mein bhi)

Real-device (notch/keyboard/dhoop/thumb), field CWV p75, 320px/tablet layouts,
Devanagari rendering, desktop fresh screenshots, user behavior data, app-internal UI.
