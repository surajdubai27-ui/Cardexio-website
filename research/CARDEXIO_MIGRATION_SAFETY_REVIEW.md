# CARDEXIO Migration Safety Review — 2027-01-02

## Current process (verified from repo)

- Schema: `src/db/schema.ts` (Drizzle). Push command: `npm run db:push` (drizzle-kit push).
- Seed: `src/db/seed.ts` — defaults insert/upsert karta hai; **existing rows ko overwrite nahi karta**
  iska matlab: seed badalne se live DB rows NAHI badalte (Shadow Pro tagline iska live saboot hai —
  prod par purana "configured inside CARDEXIO" abhi bhi dikhta hai, fetch VERIFIED).

## Seed vs database precedence (owner ke liye saaf explanation)

1. Code/seed = **factory defaults**. Sirf nayi DB ya khaali tables par lagte hain.
2. Live DB row (Admin panel se edit hui ya purani seed se bani) = **operational truth**.
3. Isliye: tagline fix karne ke liye Admin panel se row edit karo (owner/admin), seed dobara
   chalana prod par SAFE nahi (baki rows par asar ho sakta hai) aur USEFUL bhi nahi (existing row update nahi hoga).
4. Safe correction plan: Admin → Memberships → Shadow Pro tagline →
   "Intermediate membership tier inside the CARDEXIO Android app." → save → prod fetch se verify.
   Agent prod data nahi chhedega; admin khud kare to agent verify karega.

## Migration safety checklist

| Check | State |
|---|---|
| Schema in version control | YES (`src/db/schema.ts` in git) |
| Migration files committed | drizzle-kit push based process — generated SQL snapshots repo mein limited hain; process document hai (DEPLOYMENT.md) |
| Destructive changes | Is session mein koi schema change NAHI (zero diff schema.ts) |
| Expand/contract strategy | Documented rule: pehle additive column/table, phir code, phir cleanup — agli baar ke liye |
| Rollback | Schema rollback ka koi automated path nahi — code rollback DB ko compatible rakhna chahiye (additive-only changes ye guarantee dete hain) |
| Test against disposable DB | Local embedded PG par `db:push`+`db:seed` previously VERIFIED; is session mein schema untouched |
| Seed overwrites prod facts? | NO (upsert-only-new-rows behaviour) — phir bhi prod par seed chalana recommended nahi |

## Verdict

Migration risk (current state): **LOW** — koi pending schema change nahi. Risk tabhi badhega
jab owner facts ke saath plan/price fields badlenge — tab expand/contract + staging test ke saath jayega.
