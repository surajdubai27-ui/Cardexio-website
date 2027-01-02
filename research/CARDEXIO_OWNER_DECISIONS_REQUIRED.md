# CARDEXIO Owner Decisions Required — Sirf Adult Account Holder

Ye saare decisions **sirf adult owner** le sakte hain. Agent inhe invent nahi
karega, guess nahi karega, aur bina inke aage ke steps (submit/deploy/activate)
nahi karega. Private details is doc mein kabhi mat likho — asal values sirf
Admin Settings / Vercel env / Cashfree dashboard mein daalo.

## P0 — Payments/approval blockers (pehle ye)

1. **Legal business/owner name** — jaise Cashfree/KYC record mein hai (hu-ba-hu).
   → Legal pages ke `[LEGAL BUSINESS NAME]` placeholders isi se bharenge.
2. **Business address + jurisdiction** — legal pages ke placeholders.
3. **Support email + WhatsApp number** — Admin Settings mein daalte hi site par
   asal tap-to-contact live ho jayega (mechanism ready hai).
4. **Plans & pricing final** — ₹1 authorization + ₹99/month structure approved
   hai ya badalna hai? Courses ki asal price list (title, price, eligibility).
5. **Refund/cancellation final terms** — conditions, grace period, retention period.
6. **Cashfree "Others" objection ka exact text** — dashboard se copy karke rakho;
   usi par reply banega.
7. **Vercel env confirm** — `NEXT_PUBLIC_SITE_URL` dashboard mein kya set hai?
   Agar `cardexio.app` hai to sahi host karo ya unset karo (canonical isi par hai).

## P1 — Product decisions

8. **Offer policy** — redeem code public hoga ya per-user? Real code kab design
   mein aayega (abhi honest placeholder hai).
9. **Courses publish karna** — pehli real course(s) admin panel se publish karo
   (cover, price label, lessons). Tab tak catalog honest-empty rahega.
10. **App screenshots** — portal se real captures upload karo (preview frames ready).
11. **APK details** — MediaFire link current hai? Minimum Android version confirm
    karke settings mein daalo (abhi generic "Android device" dikhta hai).
12. **Live DB copy saaf karna** — tier taglines jaisi DB values Admin se plain
    language mein update (code defaults fix ho gaye; purani rows wahi dikhati hain).

## P2 — Operations decisions

13. **Analytics** — rakhen ya nahi? Rakhen to consent + privacy policy update pehle.
14. **Vercel preview protection** — dashboard mein ON confirm karo (preview links public na hon).
15. **Brand calls** — gold restraint level, all-caps headings pattern, Cinzel
    Hindi support ki zaroorat hai ya nahi (content language decision).
16. **PR #5 merge/deploy authorization** — UI fixes + docs ka PR review karke
    merge ke liye explicit "merge karo" kehna (deploy tabhi trigger hoga).

## Kaise bharna hai (safe tareeka)

- Cashfree remediation checklist: `cashfree-remediation/OWNER_FACTS_APPROVAL_CHECKLIST.md`
  (private rakho, repo mein values mat daalo).
- Site par values: **Admin Panel → Settings** (support contacts, APK URL) aur
  **Vercel Dashboard → env** (site URL). Legal pages ke liye adult review ke
  baad code/PR se placeholders badlenge.
- Har decision ke baad agent evidence ke saath verify karega (fetch/screenshot/test),
  bina dobara poochhe assume nahi karega.

## Standing rule (yaad rahe)

Jab tak upar wale P0 facts nahi aate: payments disabled rahenge, legal pages
DRAFT rahenge, aur "READY" label nahi lagega. Ye jaan-bujh kar hai — jhootha
ready bolne se zyada safe hai sachcha blocked likhna.
