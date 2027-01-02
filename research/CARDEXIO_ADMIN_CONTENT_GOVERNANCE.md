# CARDEXIO Admin Content Governance — 2027-01-02

## Content lifecycle (current capability vs desired)

Current: admin row banata/edit karta hai → `isPublished` / status fields se public hota hai.
Approval workflow (draft→review→approved→published) **code mein formal state machine nahi hai** —
risk documented hai, solution neeche P2 proposal hai. Business permissions silently change nahi kiye.

## Verified checks

| Check | State |
|---|---|
| Draft unpublished course purchasable hai? | NO — public catalog sirf published rows dikhata hai; checkout plan constants + published check |
| Archived/unavailable plan checkout? | Disabled payments anyway; plan validation server-side |
| Price change -> purana order amount stable? | Orders apna amount snapshot rakhte hain (subscription row amounts) — plan constant badalne se purani rows nahi badlti |
| Offer expiry server-side? | Offer redemption app-side backend par hota hai (web sirf display); display par expired status DB se aata hai |
| Admin edits logged? | admin_audit_logs (prior verified) |
| Seed purani rows overwrite kare? | NO (upsert new only) — Shadow Pro tagline iska saboot |

## Shadow Pro stale tagline — safe correction plan (owner/admin karega)

1. Admin panel → Memberships → Shadow Pro → tagline badlo:
   "Intermediate membership tier inside the CARDEXIO Android app."
2. Save (audit log banega).
3. Verify: prod homepage fetch par nayi line.
Agent prod data nahi chhedega. Seed default pehle hi fix hai (PR #5), isliye naya row bane to sahi aayega.

## Proposed minimal governance (future, owner approval par)

- Publish button par confirmation + "owner-verified facts" checkbox (legal/pricing fields ke liye).
- Price wale fields par doosra admin ya owner role gate (role split jab admin badhe).
- Har publish par audit entry (already hai) + monthly content review reminder.

## Rule (standing)

Unfinished/inaccurate content DB mein ho sakta hai (draft), par public "available"
kabhi nahi jab tak verified na ho. Yahi wajah hai courses 0 published hain aur
website ye sach saaf dikhati hai.
