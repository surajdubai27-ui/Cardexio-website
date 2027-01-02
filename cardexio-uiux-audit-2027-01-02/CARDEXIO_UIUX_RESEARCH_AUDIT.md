# CARDEXIO — Android-First Premium UI/UX Research Audit

**Date:** 2027-01-02 · **Type:** Research + audit ONLY (koi code/design/database/config change nahi kiya gaya)
**Status:** Owner approval ke liye draft — agla phase approval ke baad hi shuru hoga.
**Evidence folders:** `audit-evidence/ui-audit-2027-01-02/` (12 fresh mobile screenshots)

## Kaise padhein (labels)

- **CONFIRMED (Pakki problem):** screenshot/code/test se seedha saboot hai.
- **SUSPECTED (Shak wala):** lagta hai problem hai, lekin asli phone/tool se measure karke pakka hoga.
- **UNKNOWN (Pata nahi):** is audit mein data hi nahi mila — jhootha andaza nahi lagaya.
- Har point ke saath **Pass ka matlab** (measurable acceptance criteria) diya hai — matlab baad mein number se check hoga, "achha lag raha hai" wali baat se nahi.

**Technical shabd aasan bhasha mein:** CTA = bada action button (Download type). LCP = page ki sabse badi cheez screen par kitni der mein dikhi. INP = button dabane ke baad screen kitni jaldi hila/jawab diya. CLS = page khulte khulte cheezon ka hilna (ulta). dp = Android mein naapne ki ikai (lagbhag phone ki screen ke hisaab se chhota-bada hota hai). Viewport = jo hissa ek baar mein screen par dikhta hai.

---

## 1. PR #4 ka complete diff review

PR #4: 23 files, +654/−19. Code sirf 8 files mein hai (+190/−19), baaki docs/screenshots hain. Ek-ek file ka verdict:

| File | Kya badla | Verdict |
|---|---|---|
| `src/lib/site-url.ts` (naya) | Canonical URL ek jagah: env var set ho to wahi, warna fallback `cardexio-website.vercel.app` | **Sahi.** Pehle 3 jagah alag fallback tha (`cardexio.app` — jo production fetch mein fail hua). Ab drift impossible |
| `layout.tsx`, `robots.ts`, `sitemap.ts` | Hardcoded fallback hata kar `getSiteUrl()` | **Sahi, zero side-effect** jab env set ho. Env unset ho to sirf canonical/sitemap/OG sudhrege |
| `create-subscription/route.ts` | Payment return URL bhi `getSiteUrl()` se | **Behavior bilkul same** — pehle bhi is file ka fallback wahi Vercel domain tha. Sirf source ek ho gaya |
| `support/page.tsx` | Page ab DB settings padhta hai; email/WhatsApp set ho to real links, warna purane placeholders | **Sahi disha.** Ek naya risk: page ab DB par depend karta hai (Section 2, R3) |
| `Footer.tsx` | Support email/WhatsApp line tabhi dikhegi jab configured | **Sahi.** Abhi values khali hain isliye footer pehle jaisa hi dikhta hai (screenshot VERIFIED) |
| `tests/cashfree-remediation.test.ts` | 6 naye tests (canonical, support mechanism, sitemap coverage, payment gate order) | **Achha.** Source-grep wale tests thode naazuk hote hain (code format badla to test chillayega) — ye safety bhi hai, bojh bhi |
| Docs + screenshots (15 files) | Roadmap documents, production evidence, 3 screenshots | **Sahi.** Secret scan clean is run mein dobara VERIFIED. Screenshots mein sirf placeholder data hai |

**Overall diff verdict:** Chhota, focused, reversible. Koi schema change nahi, koi payment logic change nahi. Ek purani buri aadat is PR mein bhi dikhi — docs mein bade daave ("VERIFIED") hamesha test ke saath diye gaye hain, jo sahi parampara hai.

## 2. Regression risks (existing functionality + payment behaviour)

Is audit mein gates dobara chalaye: typecheck 0, lint 0, **tests 28/28**, build 0, audit 0 vulns. Payment ka synthetic HTTP test (fake secret, local server) PR #4 code par dobara chalaya: **14/14 PASS** (galat signature 401, sahi ACTIVE par enrollment, duplicate dedupe, galat amount 400, CANCELLED par revoke, stale event ignored, disabled server 503).

| Risk | Kitna bada | Saboot / note |
|---|---|---|
| R1. Payment return-URL behavior badal gaya? | **NAHI (VERIFIED)** | Diff mein sirf helper call hai; env-set ho ya na ho, pehle jaisa hi URL banta hai. 14/14 synthetic + unit tests pass |
| R2. Deploy ke baad SEO/canonical flip | Chhota | robots/sitemap/OG ab Vercel host par aayenge (yahi asal live host hai). Agar baad mein custom domain liya to env var set karna hoga — checklist mein likha hai |
| R3. `/support` page DB-down par? | Chhota-madhyam | `getPublicSiteData()` DB error par safe defaults deta hai (code VERIFIED), page 200 rahega. Lekin **live DB-band karke test is audit mein nahi chalaya (NOT RUN)** — next phase mein chalana chahiye |
| R4. Footer/support mein galat email leak? | Bahut chhota | Values abhi khali hain; jab adult dalein to wahi dikhega jo Admin mein dala. React text-escape karta hai (XSS type risk nahi) |
| R5. PR preview deployment publicly khula? | Chhota (SUSPECTED) | Vercel ne PR preview banaya (check pass dikha). Preview protection on hai ya nahi is audit mein check nahi hua. Data saara placeholder hai, isliye risk kam |
| R6. Rollback mushkil? | **Nahi — aasan** | No DB migration. Ek commit revert = purana code wapas. VERIFIED diff mein koi schema file nahi |
| R7. Test suite bhool se laal? | Nahi | 28/28 pass is run mein VERIFIED. Legal placeholders jaan-bujh kar rakhe gaye hain isliye legal tests bhi green |

**Payment behaviour par seedha jawab:** PR #4 se payment behaviour mein **koi farak nahi** (VERIFIED — diff + 14/14 synthetic + tests). Payments ab bhi disabled hain, production hard-block (`cashfree.ts`) is PR mein chhua hi nahi gaya.

---

## 3. Visual audit — screen by screen (Android-first nazariye se)

Screenshots: `audit-evidence/ui-audit-2027-01-02/` — 412×915 (bada Android) aur 360×800 (chhota Android) dono par dekha.

### 3.1 Hero (pehli screen) — `412-hero-viewport.jpg`, `360-hero-viewport.jpg`
- Tasveeer (AI-generated shadow-hunter) pehli screen ka ~55% gher leti hai. Headline aadhi neeche reh jaati hai, subtext bottom bar ke upar kat-ta hua dikhta hai.
- **Sabse bade Download/Claim buttons pehli screen par hain hi nahi** — neeche scroll karne par milte hain. Upar sirf chhota "GET APK" pill hai. Matlab naye bande ko pehle 5 second mein asal action hatta kar scroll karna padta hai.
- 360px par "GET APK" pill do line mein toot jata hai aur top bar me ajeeb ooncha dabba ban jata hai. Badge bhi do line mein lapet jata hai.
- Achhi baat: rang, glow, type premium lagte hain. Tasveer ka mood brand se match karta hai.

### 3.2 Offer section — `412-offer.jpg`
- Card saaf-suthra hai, bade buttons (tap karne mein aasan) achhe hain.
- Lekin hero-star cheez hi placeholder code hai: `[YOUR_REDEEM_CODE]` bade aksharon mein. Imaandari sahi hai, par design ke hisaab se pehli nazar mein "yeh to khali hai" wala sandesh jaata hai.
- "Hide" wala chhota text-button upar right mein hai — ungli se dabane layak size se chhota lagta hai (measure pending, SUSPECTED).
- Neeche fixed bottom bar scroll ke kuch positions par steps ki list ko dhaak deta hai (screenshot mein step 3-4 aadha chhupa).

### 3.3 Download section — `412-download.jpg`
- Card aur 4 steps saaf hain. Ek chhoti ghalti: step ke title mein pehle se number chhapa hai ("1. OPEN OFFICIAL LINK") aur upar icon bhi hai — dohra number lagta hai.
- "📱" wali jagah par ek patli si khali box-jaisi cheez dikhi screenshot mein (icon glyph halka hai) — chhoti polish baat, SUSPECTED rendering issue.

### 3.4 Courses + Membership — `412-courses.jpg`, `412-membership.jpg`
- Dono sections sundar hain, **lekin andar jaankari zero hai**: 3 tier cards mein ek hi line teen baar repeat ("...inside the app"), courses mein khali dabba.
- Ye copy customer se nahi, admin/developer se baat kar rahi hai: "publish verified courses inside the protected Admin panel", "pricing is intentionally withheld", "configured in the CARDEXIO database". Aam user sochenga: ye meri screen hai ya developer ki diary?
- Cards itne lambe hain ki ek tier dekhne ke liye poori screen scroll hoti hai — info-to-scroll ratio bahut kam.

### 3.5 App Preview (screenshots frames) — `412-preview.jpg`
- Khaali phone frames imaandari se "Pending real app capture" kehte hain. Design frame achha hai, andar asal app screenshot hota to premium feel dugna hota. Abhi "khali dabba" zyada lagta hai.

### 3.6 Support form — `412-support-form.jpg`, `360-support-form.jpg`
- Form sabse saaf hissa hai: label, input, unchai sab theek. Submit button bada aur saaf.
- Upar wala dashed box imaandari se kehta hai direct contact configure nahi hai — sahi, lekin "pending configuration" shabd customer ke liye thoda technical hai.

### 3.7 Footer — `412-footer.jpg`
- Mobile par footer saaf stack hota hai, links padhne layak. Legal links sab maujood. Neeche fixed bar ki jagah chhudi gayi hai (copyright bar ke upar dikhta hai) — yeh hissa sahi banaya hai.
- Footer mein abhi legal name/contact line nahi (owner facts pending) — design baad mein yahi judengi.

### 3.8 Student Portal (`/learn`) — `412-learn.jpg`
- Login card bahut saaf. Lekin neeche chhoti line mein "salted scrypt hashes... HttpOnly cookies" likha hai — ye zero-day security wali bhasha ek 16 saal ke learner ko kya samjhegi? Suraksha ka bharosa dena achha irada hai, shabd thode zyada "hacker diary" wale hain.
- Email placeholder `you@example.com` dikhta hai — chhoti si baat, par premium feel mein khalbat dalta hai.

### 3.9 Bottom navigation bar (sab screens par)
- 5 hisse: Home, Offer, Courses, FAQ, APK. APK wala hissa alag bhara hua (purple) hai — action samajhta hai.
- **Lekin "Offer" tab har screen par sunehra (gold) dikhta hai**, chahe user kahin bhi ho. Code check: yeh rang hamesha ke liye laga hai, scroll ke hisaab se badalta nahi. Matlab active-tab ka signal jhooth bol raha hai — bilkul waise jaise school mein "aaj main hi monitor hoon" roz wala ladka.

---

## 4. Existing design ki major weaknesses (numbered list)

- **W1. Pehli screen par action nahi.** Hero tasveer ke peeche asli CTA (Download/Claim) chhup gaya hai. Top pill aur bottom APK tab uski kami poori nahi karte.
- **W2. Jhootha active-tab.** Bottom bar mein Offer hamesha highlighted; asal section ka pata nahi chalta.
- **W3. Developer-dairy wali copy.** "Admin panel", "database", "intentionally withheld", "pending verification" — customer screen par internal baatein. Isko dekh kar bharosa badhne ke bajaye kam hoga.
- **W4. Khali sections ka lamba pahad.** Courses/membership/preview teeno khaali hain, phir bhi poori screen jaan lete hain. Scroll karne wala thak jayega.
- **W5. Placeholder hero-content.** Offer ka centerpiece hi `[YOUR_REDEEM_CODE]` hai. (Business blocker bhi hai, sirf design nahi.)
- **W6. Chhote-chhote tap targets.** Hamburger 40px (code VERIFIED) jabki Android salah 48dp hai; kuch text-links aur toggle bhi chhote lagte hain (measure pending).
- **W7. Do navigation systems saath-saath.** Upar hamburger menu + neeche bottom bar + top GET APK pill — teen jagah se raasta. Naya user confuse hoga ki asliyat kahan hai.
- **W8. Motion sirf sajawat tak seemit.** Code mein 3 ambient animations hain (particles, crown pulse, gift float). Scroll par dheere se ubharne wala reveal, button dabne par halki halchal — premium apps ki pehchan — yahan nahi. Page thoda "tasveer khadi hai" jaisa lagta hai.
- **W9. Hero image bhari hai.** `shadow-hunter-hero.png` 382KB — site ki sabse badi file. Dheere net (3G/4G kamzor signal) par yahi sabse pehle rukegi, aur yehi LCP (pehli badi cheez dikhne ka time) banegi.
- **W10. Typography ek hi dhun mein.** Cinzel (shaandaar royal serif) har heading + har eyebrow par all-caps aur faila hua tracking. Thakaa deta hai, aur Hindi text aane par is font mein Devanagari glyph milenge ya nahi — SUSPECTED dikkat.
- **W11. Rang ka balance thoda zyada baant raha hai.** Purple glow, gold border, violet gradient, chamkeele button — sab ek saath chillate hain. Luxury research kehti hai: restraint (umet) hi premium hai; gold 15-20% se zyada ho to premium feel girta hai.
- **W12. Chhota text, halka rang.** Kai jagah 10-11px ke halke lavender text hain (#8d82a8 jaise). Dhoop mein phone par padhna mushkil hoga — contrast number se measure pending (SUSPECTED).

**Achhi baatein bhi note ki gayi (tareef banti hai):** reduced-motion setting ka samman kiya gaya hai (phone ki "animation kam karo" setting par dheemi animations band ho jaati hain); self-hosted fonts (Google Fonts ki online rukawat se bachav); dark theme OLED phone par battery ke liye halka; form inputs ki unchai sahi; footer clearance sahi.

---

## 5. 101-point research framework (har point ke saath nap-tol)

> Har point: **Pass matlab** = woh number jo next phase mein tool/device se naap kar dikhana hoga.

### A. Pehli nazar aur hierarchy (1–10)
1. Pehli screen par asal CTA dikhe — Pass: 360×800 aur 412×915 dono par Download/Claim button pehli screen mein visible.
2. Headline poori pehli screen mein — Pass: subtext ki pehli line bhi fold ke andar.
3. Ek screen = ek message — Pass: 5-second test mein 5 mein se 4 naye users sahi matlab batayein.
4. Tasveer-text balance — Pass: hero image pehli screen ka 40% se zyada na ghere (viewport height naap kar).
5. Nazar ka seedha raasta — Pass: F-pattern reading order par CTA 2nd fixation mein mile (5-user test).
6. Khali dabba nahi — Pass: har section mein kam se kam ek asal jaankari (price/deliverable/time) ho.
7. Repeat copy nahi — Pass: ek hi line kisi page par 2 baar se zyada na dikhe (text search se gin kar).
8. Scroll ki keemat sahi — Pass: poora homepage 8 screens se zyada lamba na ho (scroll height ÷ viewport).
9. Upar niche contrast — Pass: section badlne ka pata bina scroll kiye chale? Eyebrow+heading ka pattern har section mein same.
10. Browser tab / share preview — Pass: OG image 1200×630, title ≤60 characters, har page par alag (fetch se VERIFIED).

### B. Colour (11–20)
11. Ek dominant rang — Pass: screen ke 60% hisse mein ek hi family (yahan dark violet/near-black).
12. Accent ki umet — Pass: gold/sunehra hissa kul interactive elements ke 20% se kam par (manual gin-ti screenshot par).
13. Ramp banao, ek hex nahi — Pass: har rang ke 5+ tones tokens mein, text wala tone contrast-pass wala hi use ho.
14. Text contrast — Pass: body text ≥4.5:1, bada text ≥3:1 (tool se har text class par naap).
15. Interactive rang reserved — Pass: jo rang button ka hai wahi sirf button/link par, sajawat par nahi.
16. Stateful rang — Pass: success=ek rang, error=ek rang, warning=ek rang — har screen par same matlab.
17. Dhoop-wali test — Pass: outdoor brightness par sabse halka text bhi padha jaye (real device test ya contrast ≥7:1 chhote text par).
18. Dark theme OLED fayda — Pass: background #000 ke kareeb (yahan #050507 ✓), koi safed chamak nahi.
19. Gradient umet — Pass: ek screen par gradient-text sirf headings tak seemit; body text par kabhi nahi.
20. Rang andhaapan (colour-blind) test — Pass: sirf rang dekh kar matlab na mile; icon/text bhi saath ho (laal-hara test).

### C. Typography (21–30)
21. Font parivaar ≤2 — Pass: display + body, teesra sirf code/number ke liye to justification ho.
22. Body size kam se kam 14px (Android sp hisaab) — Pass: sabse chhota padhne wala text 14px se neeche nahi, 11px sirf label par.
23. Line height — Pass: body par 1.5×, heading par 1.1–1.2× (computed style naap).
24. Line ki lambai — Pass: mobile par 45–75 characters per line (gin kar).
25. All-caps umet — Pass: all-caps sirf eyebrow/label tak; poora sentence kabhi nahi.
26. Tracking (aksharon ka gap) — Pass: chhote label par hi zyada tracking; body par 0.
27. Number/Rupee glyph — Pass: ₹ aur 0-9 har font mein render hon (mismatched fallback nahi) — screenshot saboot.
28. Devanagari/Hindi readiness — Pass: Hindi text par sahi font fallback, akshar toote nahi (test string daal kar screenshot).
29. Font load shift (FOUT/CLS) — Pass: font badlne par layout shift ≤0.05 (CLS tool).
30. Font weight discipline — Pass: ek page par ≤3 weights visible; har weight ki file ≤30KB woff2.

### D. Navigation (31–40)
31. Bottom nav 3–5 items — Pass: yahan 5 ✓; har item par icon + label dono.
32. Active tab asal ho — Pass: scroll position se active tab badle (scrollspy); har section ki screenshot mein sahi tab gold.
33. Top bar aur bottom bar ka kaam alag — Pass: top = brand + 1 action; bottom = navigation. Dona jagah same cheez repeat nahi.
34. Hamburger ki zaroorat test — Pass: agar bottom nav + top action kaafi hai to hamburger ya to hatao ya uska exclusive kaam likha ho.
35. Back behaviour — Pass: har screen se system Back sahi jagah le jaye (browser/device test).
36. Anchor scroll sahi jagah — Pass: kisi bhi nav link par tap karne par section top bar/bottom bar ke neeche na chhupe (scroll-margin VERIFIED naap).
37. 3-tap rule — Pass: koi bhi main kaam (download, support, price dekhna) ≤3 tap mein.
38. Footer = naksha — Pass: footer se har public page ek tap par mile (link crawl).
39. URL saaf rakho — Pass: sections ke liye #anchor, pages ke liye alag URL; tracking params kabhi share URL mein nahi.
40. Search/filter asal ho — Pass: course search khaali catalog par bhi sahi "nahi mila" state dikhaye (test).

### E. Mobile ergonomics aur screen ratios (41–50)
41. Tap target ≥48dp — Pass: har clickable cheez ka naapa hua dab area ≥48×48dp (icon chhota chalega, area bada hona chahiye).
42. Targets ke beech gap ≥8dp — Pass: paas wale buttons aapas mein chipke na hon (naap kar).
43. Thumb zone — Pass: sabse important action bottom-third mein (ek haath se pakde phone par).
44. Chhota phone test — Pass: 320px width par koi text kat na jaye, koi button lapet na jaye (screenshot).
45. Bada phone test — Pass: 430px+ aur fold/tablet width par layout bekaar na lage (screenshot).
46. Notch/gesture bar safe area — Pass: koi button top-notch ya bottom-system-bar ke neeche chhupa nahi (real device screenshot).
47. Keyboard test — Pass: form bharte waqt keyboard Submit button ko dhake nahi (device test).
48. Landscape phone — Pass: ghumane par headline/CTA phir bhi dikhen, scroll fata na ho.
49. Badi font setting (font scale 1.3×–2×) — Pass: system font bada karne par text dabbon se bahar na nikle.
50. Ek haath wala test — Pass: 5 naye users ek haath se bina phone ghumaye main kaam kar payein.

### F. Cards, buttons, components (51–60)
51. Button unchai ≥48px — Pass: sab primary/secondary buttons naap kar (yahan zyadatar 50–54px ✓).
52. Ek screen par ek primary — Pass: ek section mein sirf ek bhara hua (filled) button; baaki outline/ghost.
53. Button text chhota aur seedha — Pass: ≤4 shabd, verb se shuru ("Download App" type), "Click Here" kabhi nahi.
54. Card padding scale — Pass: andar ki jagah 16/20/24 ke scale par hi; bekaar fractional gap nahi.
55. Poori card ek pattern — Pass: saare course/tier cards mein title→desc→price→action ka same kram.
56. Price card par dikhe — Pass: har bikne wali cheez par ₹ price + unit ("per month"/"one-time") card mein hi.
57. Disabled state dikhe — Pass: jo cheez abhi available nahi, uska button disabled style + wajah text ke saath.
58. Loading state — Pass: form submit par button dabne ke 100ms ke andar "Saving..." jaisa jawab (screen recording).
59. Error state — Pass: galat input par wahi field ke neeche seedhi bhasha wala error (screenshot).
60. Focus dikhe (keyboard/switch access) — Pass: Tab ghumane par focus ring hamesha visible (keyboard test).

### G. Motion aur animation (61–70)
61. Har animation ka kaaran — Pass: har chalti cheez ke liye ek-line justification doc mein; bina wajah wala band.
62. Scroll-reveal premium feel — Pass: section view mein aate hi 0.4–0.8s mein fade-up, ek baar hi chale (recording).
63. Sirf transform/opacity animate — Pass: width/top/height animate nahi (perf + shift bachta hai).
64. Reduced-motion samman — Pass: system setting ON par saari decorative motion band (yahan VERIFIED ✓ + hover bhi check).
65. Infinite animation umet — Pass: ek screen par ≤2 cheezein bina ruke hilti hon (battery).
66. Tap feedback ≤100ms — Pass: dabane par rang/harkat turant badle, 100ms ke andar (slow-motion recording).
67. Page transition — Pass: page badalne par 200–300ms ka saaf fade/slide, safed flash nahi.
68. Modal/bottom-sheet motion — Pass: 250ms ease-out, swipe-down se band ho (device test).
69. Skeleton loading — Pass: data aane se pehle khaali dabbon ki jagah halki skeleton dikhe, jump na ho.
70. 60fps budget — Pass: scroll/animation ke dauran frame drop gin-ti (DevTools Performance: jank blocks ≤2).

### H. Imagery aur lightweight 3D (71–80)
71. Hero image wazan — Pass: mobile hero ≤150KB (WebP/AVIF), rendered width par srcset (file size naap).
72. Har image par size pehle se book — Pass: width/height ya aspect-ratio set, CLS ≤0.1 (tool).
73. Neeche wali images lazy — Pass: fold ke neeche ki images `loading=lazy`, hero kabhi lazy nahi.
74. Asal photo/screenshot — Pass: app preview mein asal app ke screenshot (SVG/fake mockup nahi); har screenshot par caption.
75. Icon system ek jaisa — Pass: saare icons ek hi library/style (stroke width same), emoji-bharti nahi.
76. Tilt/parallax halka rakho — Pass: agar card-tilt aaye to sirf hover/gyro-free CSS transform, scroll-jank test pass.
77. 3D ka sahi istemaal — Pass: WebGL sirf tab jab 3D asal jaankari de (product ghumana); warna CSS 3D (rotateX/translateZ) kaafi. Bundle mein +0KB third-party 3D lib bina wajah nahi.
78. Lottie/animated sticker umet — Pass: file ≤100KB, reduced-motion par static frame.
79. Image alt text — Pass: har informative image par sahi alt; decorative par khali alt (accessibility scan).
80. Retina par saaf — Pass: 2x display par hero dhundla nahi (device screenshot), phir bhi wazan budget mein.

### I. Performance (81–90)
81. LCP ≤2.5s (behtar: ≤1.5s) — Pass: slow-4G lab test + field (CrUX) jab mile; hero priority fetch.
82. INP ≤200ms — Pass: tap-to-paint sabse kharab interaction ≤200ms (lab proxy TBT + real device).
83. CLS ≤0.1 — Pass: poori visit mein layout shift budget ke andar (tool).
84. Total page weight — Pass: pehli screen ka saaman ≤1.5MB (gzipped JS+CSS+hero gin kar).
85. JS budget — Pass: gzipped JS <150KB pehli screen par; third-party scripts ≤5.
86. Font files budget — Pass: ≤3 families, sirf used subsets, total font ≤100KB.
87. TTFB — Pass: server/salvar pehla byte <200ms (edge cache lagi ho to).
88. Cache sahi — Pass: fingerprinted files 1 saal immutable; HTML chhota stale-while-revalidate (headers check).
89. Low-end Android test — Pass: 2-3GB RAM wale purane phone/emulation par scroll butter-smooth (recording + frame gin-ti).
90. Dheere net test — Pass: 3G throttle par page padhna shuru 3 second ke andar (LCP element dikhe).

### J. Bharosa, accessibility, conversion (91–101)
91. Contact asal dikhe — Pass: email/phone tap karne se sahi app khule, test message pohoncha (owner-verified).
92. Keemat bina dhokha — Pass: ₹1/₹99 type har charge pehli screen se pehle bata diya; chhupa hua kuch nahi.
93. Dabbe mein developer-bhasha nahi — Pass: customer screen par "database/Admin panel/withheld" jaise shabd zero (copy search).
94. Har claim ka saboot saath — Pass: "certificate milega" to course page par rule likha; bina saboot wala claim hatao.
95. Contrast sab text par — Pass: tool se 100% text classes ≥4.5:1 (chhota) / ≥3:1 (bada).
96. Focus/aria labels — Pass: icon-only buttons par aria-label (hamburger "Close menu" type) — screen-reader test.
97. Form galti seedhi bhasha mein — Pass: error mein "kya theek karna hai" likha ho, error-code nahi.
98. CTA ek kaam kare — Pass: Download button asal download par jaye; "Claim Free Course" jaisa button guma-rah na kare (har button ka target doc).
99. Social proof asal — Pass: review/rating sirf asal ho to; fake number zero (policy).
100. Legal links har page se — Pass: footer/shell se 6on policy pages ek tap (crawl VERIFIED).
101. Measure karke seekho — Pass: har bada design badlav A/B ya 5-user task test ke baad hi; "laga achha" par faisla nahi.

---

## 6. Research findings (bahar ki duniya se saboot ke saath)

### 6.1 Competitors se seekhne wali baatein
- **Duolingo:** rang jaan-bujh kar chamkile aur saturated hain — har rang ka matlab fixed (hara = sahi/CTA, peela = XP, baingani = league/premium). Buttons 48px unche, dabne par neeche dhans-te hain (physical button jaisa ehsaas). Sabse badi seekh: design ka maqsad "kal wapas aaye" hai — progress hamesha dikhta hai (streak, XP bar). CARDEXIO ke liye matlab: premium wala dark theme theek hai, par progress dikhane ka koi system (streak/demo progress) abhi nahi — ye sochne wali baat hai [1](https://blakecrosley.com/guides/design/duolingo).
- Duolingo ki design bhasha "playful minimalism" hai: safed background, badi jagah, ek hi primary rang CTA ke liye, 200ms transition, button height 48px. CARDEXIO iska ulta extreme hai (poora dark + glow). Dono chal sakte hain — masla extreme hona nahi, masla hai jab **har cheez ek saath chillaye** (W11) [4](https://www.sokosumi.com/tools/design-md/analysis/duolingo).
- Streak jaise mechanics par research kehti hai: continuity (roz dikhne wala chain) points (dher) se zyada pakadta hai; progress "endowed" lage to user use khoona nahi chahta. Gamification asli seekhne ki madad kare to theek, zabardasti guilt banaye to bura — CARDEXIO ko is line ka khayal rakhna hoga agar gamification aata hai [5](https://quartr.com/insights/edge/keeping-the-streak-alive-the-story-of-duolingo).

### 6.2 Colour psychology (rangon ka dimag par asar)
- Baingani (purple) neele ke bharose aur laal ki urja ke beech mein baithta hai — premium + creative dono ka signal deta hai. Isi liye Twitch/Discord jaisi badi apps mein ye rang pehchan ban gaya hai [1](https://www.stan.vision/journal/why-purple-is-dominating-design-this-year).
- Sunehra (gold) luxury brands mein accent ke roop mein istemal hota hai; research wale articles ek sur mein kehte hain: **gold 15–20% se zyada ho to premium feel girta hai, restraint hi luxury hai.** CARDEXIO mein gold borders, gradient text, gold buttons, gold eyebrows — kul milakar hadd se zyada baanta hua lagta hai (W11) [2](https://macrosofttechnology.com/bespoke-uiux-dark-gold-convert-elite-audiences).
- Ek achhi salah: rang ko ek hex se nahi, **poori ramp (tones ki seedhi)** bana kar rakho — Material 3 bhi yahi karta hai (#6750A4 se 13 tones). Text wala tone contrast ke hisaab se chuno, pasand se nahi [1](https://www.stan.vision/journal/why-purple-is-dominating-design-this-year).
- Purple + gold classic prestige pair hai, lekin bagh-bagiche wala (gaudy) tab lagta hai jab dono full saturation mein hon. Ek dominant gehra tone + halka dusra accent = sahi tareeka [4](https://contentbase.com/blog/color-psychology-cheat-sheet/).

### 6.3 Typography (aksharon ki kala)
- Luxury interfaces mein do-font system aam hai: heading mein serif (Playfair/Cormorant type, yahan Cinzel wahi kaam karta hai) + body mein saaf sans (yahan Plus Jakarta Sans ✓). Ye combination CARDEXIO mein pehle se sahi hai [2](https://macrosofttechnology.com/bespoke-uiux-dark-gold-convert-elite-audiences).
- Lekin all-caps + zyada tracking lambe text ko dheere padhna padta hai; premium sites bhi isey sirf chhote label tak rakhti hain. CARDEXIO mein lagbhag har heading/eyebrow all-caps hai (W10).
- Android par text size `sp` mein hona chahiye taaki system font bada karne par layout na toote — web par iska matlab: relative units aur badi font setting par test (point 49) [2](https://appmama.app/blog/android-app-design).

### 6.4 Navigation (raasta dikhana)
- Material 3 ka seedha rule: phone par 3–5 top-level jagahen bottom bar mein; har item par icon+label; active item bhara hua dikhe; bottom bar scroll par chhupe nahi [2](https://appmama.app/blog/android-app-design).
- CARDEXIO ka bottom bar is rule ke kareeb hai (5 items, icon+label, hamesha dikhta hai) — **lekin active state nakli hai** (W2) aur upar hamburger + GET APK pill milkar teesra raasta banate hain (W7) [1](https://m3.material.io/foundations/designing/structure).
- Material kehta hai touch target kam se kam 48×48dp (lagbhag 9mm) ho, icon chhota chalega par dabne wala hissa bada hona chahiye, aur targets ke beech 8dp ka gap ho [4](https://support.google.com/accessibility/android/answer/7101858?hl=en).

### 6.5 Screen ratios (phone ke aakaar)
- Android ko device se mat naapo, **window size class** se naapo: <600dp compact (zyadatar phone), 600–840 medium (tablet/fold), 840+ expanded. CARDEXIO abhi ~430px se neeche ek hi layout par chal raha hai — theek hai phone ke liye, par 320px (sabse chhote phone) aur fold/tablet par test is audit mein sirf 360/412 par hua; 320 aur tablet UNKNOWN (U-list).
- Pehli screen ka ~55% hero image par jana (W1) chhote phone par aur bura hota hai (360 screenshot mein headline aadhi hi dikhi).

### 6.6 Animations (harkatein)
- Premium micro-animation ka matlab hai halki, kaam ki harkat: card 8–12px upar uthe, border ka rang badle, content scroll par 0.6–0.8s mein dheere ubhare. CARDEXIO mein hover par card uthna hai (achha), par scroll-reveal nahi hai (W8) [2](https://macrosofttechnology.com/bespoke-uiux-dark-gold-convert-elite-audiences).
- Sirf `transform` aur `opacity` animate karo — width/top hilane se phone ghut-ta hai aur layout shift hota hai. CARDEXIO ki 3 ambient animations isi sahi tareeke par hain (VERIFIED globals.css mein) [5](https://blog.blazingcdn.com/en-us/core-web-vitals-explained-lcp-inp-and-cls-in-2026).

### 6.7 Lightweight 3D (halka teeno-aayam)
- Asli 3D (WebGL) heavy hota hai: alag library, GPU par bojh, purane phone par atke. Premium sites aksar **CSS 3D** (rotate/tilt/translateZ) se wahi feel saste mein le leti hain.
- CARDEXIO ke liye salah (implementation nahi, sirf disha): hero portrait par halki parallax/tilt (ungli ghumane par halka hilna) CSS se ho sakta hai; asal 3D tabhi jab product ko ghuma kar dikhana ho (jaise course icon). Har option ka pass-criteria point 76–78 mein diya hai — pehle naapna, phir sajana. Ulta karne se app garam aur atke-state mein aayega, premium ke badle sasta lagega.

### 6.8 Performance (tez ya sust — numberon mein)
- Google ke teen number: LCP ≤2.5s achha, INP ≤200ms achha, CLS ≤0.1 achha. Mobile par LCP sabse zyada fail hota hai; aksar wajah hero image hoti hai [3](https://www.corewebvitals.io/core-web-vitals).
- CARDEXIO ke naape hue number (is audit): hero PNG **382KB**, gift PNG 175KB, OG 116KB, JS chunks kul 884KB (14 files, bina gzip), homepage HTML 103KB (dev server), 9 font CSS imports. Hero image ko WebP/AVIF par rendered size par dene se 30–50% wazan kam ho sakta hai [2](https://pixelandplugin.com/blog/core-web-vitals-guide-2026-inp-lcp-cls-optimization).
- **Field data (asal users ke phone ka) is audit mein nahi mila** — saare number lab (apne computer) ke hain. Isliye performance ko "theek hai" kehna galat hoga; sahi shabd hai: **UNKNOWN until field/Lighthouse-throttled test** (U4).
- Achhi baatein: hero image par `priority` laga hai (VERIFIED code mein), neeche wali images lazy hain, fonts self-hosted hain, koi third-party tracker script nahi mila jo INP khaye.

---

## 7. Findings register

### 7.1 CONFIRMED problems (pakki — saboot ke saath)

| ID | Problem | Saboot (evidence) | Pass ka matlab (measurable criteria) |
|---|---|---|---|
| C1 | Mobile pehli screen par asli CTA (Download/Claim) nahi; hero image ~55% screen gher leta hai, headline fold par kat-ti hai | `412-hero-viewport.jpg`, `360-hero-viewport.jpg` | 360×800 aur 412×915 dono par primary CTA pehli screen mein visible; hero image ≤40% viewport height |
| C2 | 360px par "GET APK" pill do-line mein tootkar top bar ko ooncha bana deta hai; badge bhi do line | `360-hero-viewport.jpg` | 320px width tak koi pill/text wrap nahi (screenshot saboot) |
| C3 | Bottom bar ka active tab nakli — "Offer" har screen par gold, asal section se match nahi | Saari 412 screenshots + Navbar code (static class) | Scrollspy: jis section mein user hai wahi tab highlighted — har section ki screenshot se VERIFIED |
| C4 | Customer screens par developer-dairy wali copy (Admin panel, database, "intentionally withheld", "pending verification") | `412-courses.jpg`, `412-membership.jpg`, `412-download.jpg` | Customer-facing copy search mein ye shabd zero; har line user ke fayde ki baat kare |
| C5 | /learn login par hacker-jargon ("salted scrypt hashes", "HttpOnly cookies", "server-side payment") | `412-learn.jpg` | Plain bhasha mein suraksha ki line; 5-user test mein 4 log matlab samjhein |
| C6 | Teen khaali sections (courses/membership/preview) poori screen jaan lete hain, andar jaankari zero; ek hi line 3 baar repeat | `412-courses.jpg`, `412-membership.jpg` | Har section mein asal jaankari (price/deliverable/asal screenshot) ya section compress ho; repeat line page par ≤1 baar |
| C7 | Offer ka hero-content hi placeholder code hai `[YOUR_REDEEM_CODE]` | `412-offer.jpg` | Asal code/asal offer text (owner input ke baad); tab tak design mein placeholder chhota/secondary rakho |
| C8 | Hamburger tap area 40×40px (Android salah 48dp) | Navbar code `h-10 w-10` VERIFIED | Har tap target naap kar ≥48×48dp, gap ≥8dp |
| C9 | Fixed bottom bar kai scroll positions par content (steps, form submit, card titles) ko aadha dhak deta hai | `412-offer.jpg`, `412-support-form.jpg`, `412-membership.jpg` | Koi bhi interactive cheez bar ke neeche atki na mile — scroll recording mein har stop check |
| C10 | Scroll-reveal / page-enter motion nahi; sirf 3 ambient loops hain — page "khadi tasveer" jaisa lagta hai | globals.css (sirf 3 keyframes VERIFIED) + saare screenshots | Scroll par section 0.4–0.8s fade-up (point 62 pass), reduced-motion par band |
| C11 | Hero image 382KB PNG — sabse bhari asset, LCP risk | `ls` size is audit mein naapa: 382762 bytes | Mobile hero ≤150KB WebP/AVIF, sahi width par; LCP lab test ≤2.5s |
| C12 | Install steps mein dohra numbering (icon + "1." title dono) | `412-download.jpg` | Ek page par ek numbering system; screenshot par polish check |
| C13 | Har jagah all-caps + chaura tracking (eyebrows/headings) — lambey text ki padhne ki raftaar girti hai | Saare screenshots; chhote labels 10–11px | All-caps sirf eyebrow tak; body ≥14px; heading tracking normal (point 22/25) |

### 7.2 SUSPECTED problems (shak hai — measure karke pakka hoga)

| ID | Shak | Kyun shak | Pakka karne ka tareeka + Pass |
|---|---|---|---|
| S1 | Sabse halke chhote texts (#857a9e/#8d82a8, 10–11px) ka contrast 4.5:1 se neeche ho sakta hai | Rang halke hain, dhoop mein aur kharab honge | Tool se har text class ka ratio naapo — Pass: sab ≥4.5:1 (chhota) / ≥3:1 (bada) |
| S2 | "Hide" toggle, footer text-links, nav text-links ke tap area 48dp se chhote | Screenshot mein chhote dikhe | DevTools/device se har tap target naapo — Pass ≥48dp, gap ≥8dp |
| S3 | Cinzel font mein ₹/Hindi (Devanagari) glyph fallback par jayega, style tootega | Cinzel latin font hai (fontsource) | Test string "₹99 — सीखो" screenshot — Pass: ek jaisa dikhe, toota akshar nahi |
| S4 | AI-generated hero art kuch users ko "generic stock" lagega, premium kam | Subjective; local indicator nahi | 5-user first-impression test — Pass: ≥4 use "premium/different" kahein |
| S5 | Purane 2–3GB RAM Android par scroll/animation atke | 884KB JS + badi PNG + 9 fonts (lab number) | Low-end emulation/device recording — Pass: jank blocks ≤2, INP lab ≤200ms |
| S6 | Top+bottom dono navigation hone se naya user confuse hoga | Do system saath chal rahe (W7) | 5-user task test "Courses kahan hain?" — Pass: ≥4 seedha sahi jagah dabayein |
| S7 | Form bharte waqt keyboard + fixed bottom bar Submit ko dhak sakta hai | Sirf socha gaya, device par test nahi | Asli Android keyboard test — Pass: Submit hamesha reach mein visible |
| S8 | Smartphone icon ki patli render (Download card mein khaali box jaisa) | Ek screenshot observation | Zoom karke/real device par check — Pass: icon saaf dikhe |
| S9 | PR preview deployment (Vercel) bina protection ke public ho sakta hai | Preview check pass dikha, protection setting nahi dekhi | Vercel settings check — Pass: preview protection ON ya data sirf placeholder ho (raha) |

### 7.3 UNKNOWNS (is audit mein data hi nahi)

| ID | Anjaan baat | Kaise pata chalega |
|---|---|---|
| U1 | Asli phone par feel kaisa hai (notch, gesture bar, thumb reach, dhoop) | Asli Android device(s) par test — kam se kam ek chhota + ek bada phone |
| U2 | Asal users ka behavior (scroll kitna, CTA kitna dabta hai) | Analytics/heat-map ya 5-user task test; abhi koi data nahi |
| U3 | Android app ke **andar** ka UI website se match karta hai ya nahi (website jo wada karti hai app deta hai?) | APK/app audit alag se — is audit ke scope mein nahi tha |
| U4 | Field performance (asal 4G par LCP/INP) | Lighthouse throttled + (baad mein) CrUX field data |
| U5 | Design se Cashfree approval par asar | Approval facts (legal/pricing) se aata hai; design akela pass/fail nahi karega — dono alag track rakho |
| U6 | 320px sabse chhote phone, fold aur tablet par layout | Un sizes par screenshots next audit mein |
| U7 | Hindi/Hinglish content aane par poora design kaisa lagega | Content aane par test (S3 se juda) |

---

## 8. Agle phase ke liye priority (sirf sujhaav — abhi implement nahi)

**Approval ke baad** is kram mein kaam hona chahiye (har step ke baad wahi framework points dobara naape jayein):

1. **Pehle C1+C2+C3+C9 fix design** (hero CTA upar lao, 360 pill sahi karo, active-tab asal karo, bar-overlap khatam) — ye sabse zyada dikhne wali dikkat hai.
2. **Phir C4+C5 copy saaf karo** (developer-bhasha hatao, seedhi customer bhasha) — ye design se zyada copy ka kaam hai, sasta aur asardar.
3. **Phir C6/C7 owner facts ke saath** — asal courses/prices/screenshots aate hi khaali sections bharo; usse pehle sections chhote rakho.
4. **Phir C11 + performance budget** (hero halka WebP/AVIF, JS gin-ti) aur S1/S2 measurements (contrast, tap targets) — number se pass karke aage badho.
5. **Phir motion polish** (scroll-reveal, point 62) — sabse aakhir mein, kyunki sajawat baad mein aati hai jab neev pakki ho.

Aur Cashfree wale owner-facts (legal name, contacts, pricing) design se **alag track** par chalte rahenge — design sudhar approval ka badal nahi hai, aur approval design sudhar ka badal nahi.

## 9. Glossary (technical shabd, aasan matlab)

- **CTA** — webpage par woh bara button jo asal kaam karaye (Download, Claim).
- **Viewport / fold** — ek baar screen par dikhne wala hissa; "fold ke neeche" = scroll karne par dikhega.
- **LCP** — page ki sabse badi cheez (hero image/headline) kitni der mein screen par aayi. Achha: 2.5 second se kam.
- **INP** — tap karne ke baad screen kitni jaldi jawab de. Achha: 200 millisecond se kam. Millisecond = second ka hazaarva hissa.
- **CLS** — page khulte waqt cheezon ka hilna-jhulna. Achha: 0.1 se kam (lagbhag na hilna).
- **dp** — Android ki naap-ekai. 48dp lagbhag 9mm hota hai — itna bada hissa ungli aaram se daba sakti hai.
- **Scrollspy** — scroll ke hisaab se active tab badalna.
- **WebP/AVIF** — tasveeer ke naye, halke formats; wahi tasveer kam KB mein.
- **Reduced motion** — phone ki setting "animation kam karo"; iska samman matlab chore hila-dula band.
- **Regression** — purani sahi cheez naye change se kharab ho jana.
- **Canonical URL** — website ka asal/ek hi pata jo search engine aur reviewers ko bataya jata hai.

---

*Is audit mein sirf ye file (report) aur screenshots bane hain. Koi code, design, database, configuration ya production change nahi kiya gaya. PR bhi nahi banaya — report owner approval ke baad hi aage badhegi.*


 hi aage badhegi.*


