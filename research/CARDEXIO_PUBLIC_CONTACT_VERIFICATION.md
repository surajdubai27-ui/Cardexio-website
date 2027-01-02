# CARDEXIO Public Contact Verification — 2027-01-02

## Current state (VERIFIED from code + prod fetch)

| Channel | Mechanism | Current public display | State |
|---|---|---|---|
| Support email | Admin Settings `supportEmail` → `mailto:` link (PR #4) | DB khaali → placeholder text "pending configuration" (footer/support dono) | **BLOCKED-OWNER** |
| WhatsApp/phone | Settings `supportWhatsApp` → `wa.me` link | DB khaali → koi link nahi | **BLOCKED-OWNER** |
| Support inquiry form | POST `/api/support-inquiries` → DB row (rate-limited, validated) | Live form homepage + `/support` | **VERIFIED working** (code+tests) |
| Support hours | — | Koi claim nahi (sahi — nibh nahi sakte to jhootha vaada nahi) | UNKNOWN |

## Verification checklist (owner facts aane par, ek-ek tick evidence se)

- [ ] Mailbox owner access kare — ek test email bhej kar receive confirm
- [ ] `mailto:` asal monitored address par khulta hai (placeholder nahi)
- [ ] Phone `tel:`/WhatsApp `wa.me` sahi country code (India +91) ke saath
- [ ] WhatsApp prefilled text sirf safe generic line ho ("Hi CARDEXIO support…"), koi personal data nahi
- [ ] Har published channel par sach mein jawab milta hai (test message cycle)
- [ ] Payment-issue path: customer ko subscription/payment reference dene ko kaho — full card/OTP/password KABHI nahi (form par bhi ye warning hai)

## Cashfree angle (official docs, checked 2027-01-02)

Account activation ke liye Contact Us par **ek email ID + ek valid phone number**
mandatory listed hai (Cashfree onboarding FAQ [3]). Website-policy simplified
checks (new flow FAQ [1]) mein legal name + products mandatory hain; contact
details activation checklist mein aate hain. Matlab: khaali contacts = activation
blocker, sirf-form kaafi nahi.

## Escalation path (template, owner bharne par)

Payment deducted but access not granted → customer: email/WhatsApp par
{student email, provider subscription id, payment id, date} bheje →
operator DB mein `payment_subscriptions` + `payment_ledger` check kare →
authoritative status Cashfree webhook/ledger hai, browser screenshot nahi.
Detail: CARDEXIO_PAYMENT_INCIDENT_RUNBOOK.md.
