# CARDEXIO 101-Point Evidence Matrix — Corrected (V2)

Type legend: **STD** = official standard/guideline · **HEU** = design heuristic (useful,
not law) · **HYP** = product hypothesis (test se validate hoga) · **REMOVED** = V1 mein
galat taur par "standard" likha tha, hata diya.
Status: PASS = evidence hai · FIXED = tha, fix+verify hua · OPEN = baaki · UNKNOWN = data nahi.

| # | Criterion (short) | Type | Source | V1→V2 status + evidence |
|---|---|---|---|---|
| 1 | Primary CTA first screen par | HYP | product goal | FAIL→**FIXED** — V2 412+360 screenshots |
| 2 | Headline/subtext fold ke andar | HYP | readability | FAIL→**FIXED** — V2 screenshots (subtext poora dikha) |
| 3 | Ek screen ek message (5-sec test) | HYP | usability testing | **UNKNOWN** — 5-user test nahi hua |
| 4 | Hero image ≤40% viewport | HEU | internal budget | FAIL→**FIXED** (mobile portrait 260px; copy pehle) |
| 5 | F-pattern reading order | HEU (V1: law kaha tha — **corrected**) | NN/g scanning research | **REMOVED as law**; heuristic rakha, test pending |
| 6 | Har section mein asal jaankari | HYP | trust | **OPEN/BLOCKED** — courses/tiers owner-content pending |
| 7 | Repeat copy ≤1 baar | HEU | — | PARTIAL — tier fallback lines ab distinct; DB taglines edit pending |
| 8 | Homepage ≤8 screens | **REMOVED** | koi standard nahi | V1 universal claim galat tha; metric track nahi, rule nahi |
| 9 | Section pattern consistency | HEU | Material hierarchy | PASS (eyebrow+heading pattern sab sections mein) |
| 10 | OG/title per page | HEU | Search Central basics | PARTIAL — OG image hai; per-page title crawl pending |
| 11 | Ek dominant colour family | HEU | brand | PASS — dark violet/near-black dominant |
| 12 | Gold restraint % | HEU (V1: rule jaisa likha — corrected) | secondary blogs | **OPEN P3** — owner brand decision; % standard nahi |
| 13 | Colour ramp tokens | HEU | Material 3 colour | PARTIAL — tokens hain (globals.css), full ramp docs pending |
| 14 | Text contrast AA | **STD** | WCAG 1.4.3 (4.5:1 / 3:1 large) | PASS sampled (5.12–15.52:1 computed); full crawl pending → matrix row 95 |
| 15 | Interactive colour reserved | HEU | Material | PARTIAL — purple CTA / gold accent pattern mostly consistent |
| 16 | State colours consistent | HEU | Material states | PARTIAL — error rose, success emerald (code) |
| 17 | Outdoor readability | HYP | — | **UNKNOWN** — real device dhoop test nahi |
| 18 | OLED-friendly dark bg | HEU | power | PASS — `#050507` |
| 19 | Gradient text headings only | HEU | internal | PASS — code: gradient classes sirf headings par |
| 20 | Colour-blind safety (icon+text) | **STD** (WCAG 1.4.1 Use of Color) | WCAG | PARTIAL — active tab colour+`aria-current`; baaki states text bhi rakhte hain |
| 21 | ≤2 font families + mono justified | HEU | brand | PASS — Cinzel + Jakarta Sans (+JetBrains Mono code ke liye) |
| 22 | Body ≥14px | HEU (V1: "standard" — **corrected**; WCAG size fix nahi karta) | readability heuristic | PARTIAL — body 14–16px hai; 10–11px sirf labels/badges |
| 23 | Line-height 1.5 body | HEU | typography | PASS mostly (`leading-relaxed` body par) |
| 24 | Line length 45–75 chars | HEU | typography | UNKNOWN — measured nahi |
| 25 | All-caps sirf labels | HEU | readability | OPEN P3 — headings bhi caps hain (Cinzel brand); owner decision |
| 26 | Tracking sirf labels par | HEU | — | FAIL-OPEN P3 — headings par bhi wide tracking (brand style) |
| 27 | ₹/digits render | HEU | font coverage | PASS — ₹ screenshots mein sahi render (membership note V2) |
| 28 | Devanagari readiness | HYP | i18n | **UNKNOWN** — Hindi content test pending (Cinzel Latin-only) |
| 29 | Font-load CLS ≤0.05 | HEU | CWV CLS budget | UNKNOWN — lab CLS run nahi; self-hosted fonts shift kam karte hain |
| 30 | ≤3 weights, file sizes | HEU | perf hygiene | PARTIAL — fontsource subsets; total font KB crawl pending |
| 31 | Bottom nav 3–5, icon+label | **STD-ish** | Material 3 nav guidance | PASS — 5 items, icon+label |
| 32 | Active tab asal (scrollspy) | HEU | Material nav | FAIL→**FIXED** — IntersectionObserver + aria-current; V2 screenshots VERIFIED |
| 33 | Top/bottom bar roles alag | HEU | IA | PARTIAL — top=brand+APK, bottom=nav; drawer extra route hai (row 34) |
| 34 | Hamburger justification | HYP | IA test | OPEN — drawer mein exclusive items (Portal/Subscription/Support) hain; user-test pending |
| 35 | System Back behaviour | STD (platform) | Android | **UNKNOWN** — device test nahi |
| 36 | Anchor not hidden under bars | HEU | — | PASS — `scroll-mt-20` sections par; footer pb-28 (code) |
| 37 | 3-tap rule | HYP | usability | PARTIAL — download/support ≤2 tap; price owner-pending |
| 38 | Footer full sitemap | HEU | IA | PASS — code crawl: saare public pages footer se |
| 39 | Clean URLs | HEU | SEO basics | PASS — anchors vs pages alag; canonical fixed (PR #4) |
| 40 | Search empty-state sahi | HEU | — | PASS — courses.length===0 par search hidden, honest empty card |
| 41 | Touch target ≥48dp | **STD** | Material target sizes (48×48dp ≈9mm, gap 8dp) | FAIL→**FIXED** main controls (48px CSS ≈48dp mobile viewport); baaki ihataat pending crawl |
| 42 | Target gap ≥8dp | STD | Material | PARTIAL — buttons gap-3+ hain; text links ab min-h-44 |
| 43 | Thumb zone (bottom-third) | HEU | ergonomics | PASS — bottom bar + APK action neeche |
| 44 | 320px smallest phone | HYP | device coverage | **UNKNOWN** — 360 test hua, 320 pending |
| 45 | Large phone/fold/tablet | HYP | — | **UNKNOWN** — desktop prior captures (pre-V2); fresh pending |
| 46 | Notch/safe-area | **STD** (platform insets) | Android edge-to-edge | PARTIAL — bottom bar `env(safe-area-inset-bottom)` hai; notch device test pending |
| 47 | Keyboard overlap | HYP | device test | **UNKNOWN** |
| 48 | Landscape phone | HYP | — | **UNKNOWN** |
| 49 | Font-scale 1.3–2× resilience | **STD** (WCAG 1.4.4 Resize Text 200%) | WCAG | **UNKNOWN** — browser zoom test pending |
| 50 | One-hand task test | HYP | 5-user | **UNKNOWN** |
| 51 | Button height ≥48 (CSS px) | HEU | Material-inspired | PASS — primary 50–54px (code) |
| 52 | One primary per section | HEU | hierarchy | PARTIAL — hero mein 2 CTA (Download filled + Claim ghost) design choice |
| 53 | CTA text short/verb | HEU | copy | PASS — "Download App", "Claim Free Course" |
| 54 | Card padding scale | HEU | spacing system | PARTIAL |
| 55 | Card pattern consistent | HEU | — | PASS structure; price rows owner-data pending |
| 56 | Price on card | HYP (trust) | — | **BLOCKED** — prices owner-unverified; cards abhi price nahi dikhate (honest) |
| 57 | Disabled state dikhe | HEU | — | PASS — placeholder states labelled "Coming Soon"/sample |
| 58 | Loading feedback ≤100ms | HYP | INP corpus | PARTIAL — buttons `busy` states hain; timing measure pending |
| 59 | Field-level errors plain bhasha | **STD partial** (WCAG 3.3.1 Error Identification) | WCAG | PASS mostly — portal/support errors plain text (role=alert) |
| 60 | Visible focus | **STD** | WCAG 2.4.7 | FAIL→**FIXED** — `:focus-visible` gold outline add; keyboard walk pending |
| 61 | Har animation ka kaaran | HEU | motion discipline | PARTIAL — 3 ambient animations documented; baaki koi nahi |
| 62 | Scroll-reveal 0.4–0.8s | **REMOVED as requirement** | koi standard nahi | OPTIONAL P3 polish; V1 requirement galat thi |
| 63 | Animate transform/opacity only | HEU | perf best practice | PASS — keyframes transform-based (globals.css) |
| 64 | Reduced-motion respect | **STD** | WCAG 2.3.3 / media query | PASS — `@media (prefers-reduced-motion)` band karta hai (code VERIFIED) |
| 65 | ≤2 infinite animations/screen | HEU | battery | PASS — hero 2 (embers+crown), gift 1 |
| 66 | Tap feedback ≤100ms | HYP | INP | UNKNOWN measure pending (field INP p75) |
| 67 | Page transitions | HEU | — | PARTIAL — Next default; koi custom flash nahi |
| 68 | Sheet/modal motion | HYP | — | N/A-ish — mobile drawer hai, swipe test pending |
| 69 | Skeleton loading | HEU | perceived perf | OPEN P2 — dynamic pages data-await; skeleton nahi |
| 70 | 60fps/jank budget | HYP | perf | UNKNOWN — low-end device test pending |
| 71 | Hero ≤150KB served | HEU internal budget (V1: source size) | perf | FAIL→**FIXED** — served WebP 7–31KB (VERIFIED); source PNG 382KB repo mein hai par serve nahi hota |
| 72 | Image dimensions reserved | **STD partial** (CLS) | web.dev CLS | PASS — fill+aspect containers; CLS lab pending |
| 73 | Below-fold lazy, hero eager | HEU | web.dev LCP | PASS — priority hero, lazy others (HTML VERIFIED) |
| 74 | Real app screenshots | HYP (trust) | — | **BLOCKED** — owner app captures chahiye; frames honest labels ke saath |
| 75 | Single icon system | HEU | — | PASS — lucide-react throughout |
| 76 | Tilt only if justified + jank test | HEU | — | N/A currently — tilt nahi hai (V1 suggestion tha, requirement nahi) |
| 77 | 3D: CSS before WebGL | HEU | perf | PASS — koi WebGL/3D lib nahi; CSS gradients only |
| 78 | Lottie budget | HEU | — | N/A — Lottie nahi hai |
| 79 | Alt text | **STD** | WCAG 1.1.1 | PASS sampled — informative imgs par alt, decorative aria-hidden |
| 80 | Retina sharpness | HYP | device | PARTIAL — srcset ab 3840w tak available (optimization ON) |
| 81 | LCP ≤2.5s p75 | **STD** | web.dev Vitals (field p75) | **UNKNOWN field** — CrUX data nahi (low traffic); lab run pending |
| 82 | INP ≤200ms p75 | **STD** | web.dev INP | **UNKNOWN field** — TBT substitute **nahi** (corrected) |
| 83 | CLS ≤0.1 p75 | **STD** | web.dev CLS | UNKNOWN field/lab |
| 84 | Total first-screen weight | HYP internal | perf budget | PARTIAL — HTML gzip 18KB + JS gzip ~243KB (14 chunks) + hero ~14KB |
| 85 | JS gzip <150KB | HYP internal | perf budget | **OPEN** — ~243KB gzip total chunks; route-split analysis pending (sab chunks first screen par nahi jaate) |
| 86 | Font budget ≤100KB | HYP | — | PARTIAL — self-hosted subsets; exact total crawl pending |
| 87 | TTFB <200ms | HYP | — | UNKNOWN prod — local 0.1s range; prod edge measure pending. Note: sab routes `ƒ` dynamic (nonce CSP) — CDN cache tradeoff documented |
| 88 | Fingerprint immutable cache | HEU | caching | PARTIAL — `/_next/static` immutable by Next; images `max-age=14400` + revalidate (VERIFIED served headers) |
| 89 | Low-end Android smooth | HYP | device lab | UNKNOWN |
| 90 | Slow-3G LCP | HYP | lab throttle | UNKNOWN throttled run pending |
| 91 | Real contact tappable | HYP (owner fact) | — | **BLOCKED** — mechanism VERIFIED (PR #4), facts owner-pending |
| 92 | No hidden charges | **STD-ish** (consumer protection + provider rules) | Cashfree policy | PARTIAL — subscription page disclosure honest; proposals owner-unapproved |
| 93 | No developer copy | HYP (trust) | — | FAIL→**FIXED** (code) — grep clean + test guard; DB-driven lines admin-edit pending |
| 94 | Claims backed | **STD-ish** (advertising truthfulness) | law/policy | PASS policy — fake claims nahi; course claims data aane par re-check |
| 95 | Contrast all text classes | **STD** | WCAG 1.4.3 | PARTIAL — sampled pass; full crawl pending (hero gradient text alag se) |
| 96 | Aria labels/focus order | **STD** | WCAG 4.1.2/2.4.3 | PARTIAL — icon buttons labelled; screen-reader run pending |
| 97 | Plain error messages | **STD partial** | WCAG 3.3.1 | PASS mostly |
| 98 | CTA does what it says | HYP | trust | PASS — Download→APK external; Claim→#offer (label match) |
| 99 | No fake social proof | Policy | — | PASS — ratings/reviews fabricated nahi (data-driven) |
| 100 | Legal links everywhere | HEU | IA/trust | PASS — footer shell se 6 legal routes (code) |
| 101 | Test-driven design changes | HYP process | — | PARTIAL — is session mein har fix screenshot/test se verify; A/B infra nahi |

**Summary counts (V2):** FIXED this session: 1,2,4,32,41,51-verified,60,71,93 (+ copy fixes).
REMOVED as invalid standards: 5(as law), 8, 62(as requirement).
BLOCKED by owner facts: 6,56,74,91,92(partial).
UNKNOWN (device/field/user data): 3,17,24,28,29,35,44,45,47,48,49,50,66,70,81,82,83,89,90.
