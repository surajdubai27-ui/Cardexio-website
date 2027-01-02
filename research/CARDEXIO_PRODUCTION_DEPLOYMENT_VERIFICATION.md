# CARDEXIO Production Deployment Verification — 2027-01-02

## What was checked (read-only, no deploy triggered by agent)

| Check | Result | Evidence |
|---|---|---|
| Prod host | `https://cardexio-website.vercel.app` | robots/sitemap/fetch |
| Prod serves PR #5 merged code? | **YES (content)** | V2 strings live: "No Courses Published Yet", placeholder notice plain copy, `/_next/image?…w=3840` optimized URLs, "Android device" compatibility |
| Prod serves PR #4 canonical fix? | YES | robots.txt + sitemap.xml sahi host (fetch) |
| Deployment ID / build SHA | UNKNOWN | GitHub Deployments API empty (Vercel app pattern); dashboard se owner confirm kare |
| Public SSO wall? | NO evidence of wall | Anonymous fetch 200 + full content on all public routes |
| Custom domain attached? | UNKNOWN | Dashboard check owner kare |
| Env `NEXT_PUBLIC_SITE_URL` value | UNKNOWN (names only known) | Agar dead domain set ho to canonical badlega — owner confirm (P0 #7) |
| Prod DB row stale tagline | **CONFIRMED LIVE** | Shadow Pro: "configured inside CARDEXIO" — admin edit pending (governance doc) |

## Sandbox limitation note

Sandbox egress TLS blocked hai isliye prod ko independent fetch tool se dekha gaya
(evidence upar). Browser screenshots prod par nahi liye ja sakte the sandbox se —
screenshots local prod build (same commit) par hain, ye limitation har jagah likhi hai.

## Is session ke fixes prod par kab dikhenge?

PR #6 merge → main → Vercel auto-deploy (agar project settings waise hain jaisa
PR #4/#5 ke baad hua). Agent is session mein merge/deploy NAHI karega.
Merge ke baad verify: prod fetch par "No live offer yet" + "REDEEM OFFERS COMING SOON".
