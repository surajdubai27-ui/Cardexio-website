# CARDEXIO Provider Questions (adult account holder Cashfree se poochega)

Ye sawaal agent khud provider ko nahi bhejega (koi third-party message owner banke nahi).
Adult dashboard/support se poochega; jawab aane par yahan date ke saath note hoga.

1. **"Others" objection ka exact matlab?** — Dashboard par jo free-text issue dikh raha hai,
   uski exact wording kya hai aur kis page/field par correction chahiye?
2. **Education category documents:** Learning app ke liye category "Education" select karne par
   kya UGC/CBSE/ICSE/AICTE certificate mandatory hai, ya dashboard par jo documents mange
   wahi kaafi hain? (Official onboarding FAQ line-of-business table mein education ke liye
   ye certificate listed hai — applicability confirm karni hai.)
3. **Webhook version:** Subscriptions webhook settings mein abhi kaunsi version select hai?
   2026-01-01 current hai; hamara integration 2025-01-01 payload par verified hai.
   Kya dashboard par version badle bina 2025-01-01 payload normalization milega,
   ya client ko 2026-01-01 payload par migrate karna hoga?
4. **New-flow website checks:** Kya is account par simplified 2-check flow (legal name +
   products/MCC) lagu hai, ya purana 6-check? (Refund page hard-blocker hai ya nahi, is account par?)
5. **Domain whitelisting:** `cardexio-website.vercel.app` (Vercel subdomain) whitelist hogi,
   ya custom domain zaroori hai? Line-of-business mismatch message aaye to sahi category kya choose karein?
6. **Recurring mandate terms:** ₹1 authorization (₹1 recurring amount) ke saath
   "₹99 first charge after 7 days" structure supported hai? Authorization amount vs
   first charge amount ka sahi setup kya hai? (Owner approval ke bina plan live nahi hoga —
   ye sirf capability question hai.)
7. **Individual vs proprietorship:** Agar business registered nahi hai to account
   "Individual" type mein Banana sahi rahega? Proprietorship ke 2 existence proofs
   (GST/Udyam auto-fetch) individual par lagu nahi hote — confirm karein.
8. **Video KYC trigger:** Kab mandatory hoga aur kitna time lagta hai? (FAQ: backend address
   verification fail par mandatory; EDD pass ho to nahi.)
9. **Appeal/resubmit route:** Website theek karne ke baad re-review ka sahi tareeka aur
   expected time kya hai? Kya har issue par alag reply lagta hai?
10. **Refund/cancellation APIs:** Subscription refund status webhook (REFUND_STATUS) hamare
    version (2025-01-01) par kis payload shape mein aata hai? Reconciliation ke liye
    Fetch Single Charge API ka sahi endpoint/version kya hai?

## Jawab aane par

Har jawab: date + source (dashboard screenshot redacted / support ticket id) ke saath
upar note karo, phir affected doc (requirements matrix / remediation register) update karo.
