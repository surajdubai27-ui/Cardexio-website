# CARDEXIO Owner Completion Checklist — Adult Account Holder ke liye

Yaadein: passwords/OTP/PAN/bank details kabhi chat ya repo mein mat daalo.
Sensitive cheezein sirf official dashboard (Cashfree/Vercel/Admin panel) mein daalo.
Har item ke baad agent evidence ke saath verify karega — tumhe dobara wahi cheez nahi kehni padegi.

## Step 1 — Merchant identity (Cashfree dashboard mein, adult khud)
- [ ] Eligible adult account holder decide karo (18+, India) — Cashfree T&C ke hisaab se
- [ ] Legal name documents se hu-ba-hu enter karo; entity type sahi choose karo
- [ ] Business address + jurisdiction; BO (>10%) declarations; signatory capacity
- [ ] Video KYC agar dashboard mange (new flow mein backend address check fail par mandatory)
- [ ] Dashboard status screenshot se exact "Others"/pending wording note karo (redaction ke saath agent ko de sakte ho)

## Step 2 — Public website facts (agent publish karega tumhari approval par)
- [ ] Legal name footer + support page par dikhne ke liye approve karo
- [ ] Public business address approve karo
- [ ] Support email (actively monitored) + WhatsApp number (agar publish karna hai) Admin Settings mein daalo
- [ ] Support hours jo sach mein nibh sakte ho

## Step 3 — Products & pricing (sirf asal cheezein)
- [ ] Pehli asal course(s) ki list: naam, kya include hai, price (INR), language, access period
- [ ] Membership plans final: amount, interval, first charge, renewal, tax/fees, cancellation effect
- [ ] ₹1/₹99 proposal: **approve / change / cancel** — teeno mein se ek saaf likho (abhi UNCONFIRMED hai)
- [ ] Refund/cancellation final rules (owner review ke baad legal pages update honge)

## Step 4 — Offer
- [ ] Live offer hai? Code, dates, eligibility, limit — ya "no live offer" confirm karo (UI already deactivated hai)

## Step 5 — Optional/ops confirms
- [ ] Vercel: `NEXT_PUBLIC_SITE_URL` sahi host par hai? Preview protection ON hai?
- [ ] Backup: database provider konsa hai, automatic backups ON hain? (dashboard screenshot status)
- [ ] Analytics chahiye ya nahi (abhi koi tracker nahi — decision = consent lagega)

## Step 6 — Submission (sirf adult)
- [ ] Cashfree dashboard mein website domain whitelist request (24h review hota hai official docs ke hisaab se)
- [ ] Har dashboard issue ka exact jawab; agent evidence pack (`CARDEXIO_CASHFREE_REMEDIATION_REGISTER`) se copy kar sakte ho
- [ ] Live mode tabhi jab dashboard approved dikhaye — "sandbox chal raha hai" approval NAHI hota

## Done ka matlab (har step par)
Evidence: dashboard status / live page fetch / screenshot — agent har completed item ko
MASTER_DECISION_REGISTER mein VERIFIED mark karega, baाकी BLOCKED rahenge.
