# CARDEXIO Performance Review — 2027-01-02 (lab/local only; field UNKNOWN)

## Measured (this + prior session, local prod build)

| Metric | Value | Context |
|---|---|---|
| Homepage HTML | gzip 18,322B (decompressed ~97KB) | Local prod :3001 |
| JS chunks | 14 files, raw 788KB, gzip ~243KB | Total bundle; per-route first-screen share alag se code-split analysis pending |
| Hero image served | **7.3KB (w256) – 31KB (w640) WebP** | Optimization ON (PR #5) — pehle raw 382,762B PNG |
| Other images | gift PNG source 175KB → optimized serve hota hai (same path) | `unoptimized` hataya |
| Fonts | Self-hosted fontsource subsets (Cinzel/Jakarta/Mono) | 9 CSS imports prior count; subset total crawl pending |
| TTFB local | ~0.1s range (localhost DB) | Prod edge TTFB UNKNOWN |
| Third-party scripts | **0 trackers**, koi external JS nahi | Privacy + INP dono ke liye achha |

## Core Web Vitals — sahi istemaal

- Field thresholds (p75, mobile/desktop alag): LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 (web.dev).
- **Field data (CrUX) is site ki available nahi hai** (traffic/origin data matlab UNKNOWN).
  Koi lab number field ka daava nahi banega.
- TBT lab diagnostic hai; INP ka substitute NAHI (web.dev explicitly). Is session mein
  Lighthouse throttled run **NOT RUN** — isliye koi lab score claim nahi kiya gaya.
- Sab routes `ƒ` dynamic (nonce CSP) → HTML CDN-cache nahi hota; TTFB par iska cost
  prod par measure hona baaki hai. Security tradeoff jaan-bujh kar liya gaya hai.

## Known costs / next measurements

1. Throttled lab run (slow 4G + 4× CPU) — LCP element = hero (priority preload hai, optimized ab).
2. JS route-split: homepage actually kitna JS download karta hai (total 243KB gzip ≠ first screen).
3. Font subset total + font-display swap se CLS check.
4. Low-end Android (2–3GB RAM) scroll jank — device/emulation pending.

## Verdict

Lab-level hygiene: images fix ke baad **achhi**; field CWV: **UNKNOWN** (jhootha "good" nahi likha).
