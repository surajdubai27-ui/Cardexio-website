# CARDEXIO Accessibility Review — 2027-01-02 (WCAG 2.2 AA lens, manual + computed)

Claim limit: automated scan ya sampled checks se "WCAG conformant" NAHI kaha ja sakta.
Neeche jo hai wahi verified hai; baaki gaps saaf likhe hain.

## Verified

| Criterion | Method | Result |
|---|---|---|
| 1.4.3 Contrast (Minimum) | Computed ratios har sampled text colour par (WCAG formula) | PASS sampled: #857a9e 5.12:1, #8d82a8 5.71:1, #b9aed4 9.76:1, #e6c687 12.40:1 on #050507 — sab ≥4.5:1. Large text (≥24px / 18.5px bold) threshold 3:1 saral pass |
| 2.4.7 Focus Visible | CSS add ki (PR #5): links/buttons par gold outline | PASS (code+test); keyboard walk pending |
| 2.4.3 Focus Order / 2.6.x | DOM order logical (skip-link #main-content layout mein) | PARTIAL — full keyboard traverse pending |
| 4.1.2 Name/Role/Value | aria-labels: hamburger, Hide/Reveal, search input; aria-current scrollspy; role=alert errors | PASS sampled |
| 1.1.1 Non-text Content | Informative images par alt; decorative aria-hidden | PASS sampled (code) |
| 1.4.1 Use of Color | Active tab colour + aria-current + bold text; states mein text bhi | PASS sampled |
| 2.3.3 Reduced Motion | `@media (prefers-reduced-motion)` saari decorative animation band | PASS (code VERIFIED) |
| 2.5.8 Target Size (AA, WCAG 2.2) | Main controls ≥44–48px (PR #5 + BHEEM) | PASS main controls; poora crawl pending |
| 1.4.4 Resize Text | Browser zoom par layout reflow — widths tested (320–430 no overflow) | PARTIAL — 200% zoom test pending |
| 3.3.1 Error Identification | Form errors plain text + role=alert, label se linked | PASS sampled |

## Pending / UNKNOWN

- Screen reader pass (NVDA/VoiceOver/TalkBack) — nahi hua.
- Gradient text contrast: ratio position ke hisaab se badalta hai (violet→gold) —
  computed solid-colour check pass hai, gradient endpoints alag se naapna baaki.
- Non-text contrast (1.4.11): icon/border contrast crawl pending.
- Focus indicator inputs par border-change se hai (visible), outline nahi — acceptable
  par keyboard walk se confirm hoga.

## Method note

Contrast formula WCAG 2.x relative luminance hai; threshold values round nahi karte
(4.499:1 fail hota hai) — hamare sampled values threshold se comfortably upar hain.
