# CARDEXIO Mobile Responsiveness Matrix — 2027-01-02 (browser emulation, prod build)

CSS pixels viewport naape gaye. Android dp se confuse mat karo: mobile browser layout
viewport par ~1dp ≈ 1 CSS px hota hai (deviceScaleFactor ke hisaab se physical pixels alag).
Ye **emulation** hai — physical device test abhi bhi UNKNOWN hai.

| Viewport | Screenshot | H-overflow (JS check) | Hero CTA first screen | Notes |
|---|---|---|---|---|
| 320×640 | `320-hero.jpg` | false | **PASS (fix ke baad)** — dono CTA bottom bar ke upar visible | Pehle CTA aadha chhupa tha; headline clamp min 1.9rem + spacing fix se theek hua |
| 360×800 | (V2 session) | false | PASS | GET APK single line |
| 375×812 | `375-hero.jpg` | false | PASS (screenshot dekha gaya) | — |
| 390×844 | `390-hero.jpg` | false | PASS entry | — |
| 412×915 | (V2 + BHEEM offer) | false | PASS | Reference size |
| 430×932 | `430-hero.jpg` | false | PASS entry | — |
| 768×1024 tablet | `768-tablet-hero.jpg` | false | PASS entry | Layout bada phone jaisa, acceptable |
| 1280×800 desktop | `1280-desktop-hero.jpg` | false | PASS entry | Desktop prior captures se fresh |

Folder: `audit-evidence/ui-audit-bheem-2027-01-02/` (8 files: 6 widths + desktop + offer).

## Pending (UNKNOWN, saaf likha hai)

- Physical devices (notch, gesture bar overlapping bottom bar zone) — bottom bar mein
  `env(safe-area-inset-bottom)` hai code mein, device par verify pending.
- Keyboard open hone par form Submit overlap — device test pending.
- Landscape phones, font-scale 200%, 5-user one-hand test — pending.
- Scrollspy flicker: screenshots stable mile; slow-scroll recording pending (minor).

## UX test IDs status

UX-001 (360 CTA) PASS · UX-002 (412 CTA) PASS · UX-003 (no h-overflow) PASS sab widths ·
UX-004 (scrollspy) PASS screenshots · UX-005 (sticky bars) PASS at tested sizes, device pending ·
UX-010 (download opens artifact) PARTIALLY — link MediaFire par jata hai (prod fetch), artifact checksum pending owner ·
UX-011 (no placeholder coupon as valid) **FIXED this session** (pending deploy) · UX-012 (no dev internals) PASS code-level.
