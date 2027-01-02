# CARDEXIO Backup & Recovery Runbook — 2027-01-02

**Honest status pehle: production backup settings is session mein VERIFY nahi hue.**
Provider ka naam/marketing claim backup ka saboot nahi hota. Neeche jo UNKNOWN hai,
wo dashboard dekh kar owner confirm karega — tabhi ye doc VERIFIED banega.

## To confirm (owner, database provider dashboard)

| Item | State |
|---|---|
| PostgreSQL host provider (Vercel Postgres/Neon/Neon-branded?) | **UNKNOWN** — `DATABASE_URL` host owner dashboard se confirm kare (value kabhi repo/chat mein nahi) |
| Automatic backups enabled? | UNKNOWN |
| Retention duration | UNKNOWN |
| Point-in-time recovery (PITR) available? | UNKNOWN |
| Backup encryption at rest | UNKNOWN (provider default aksar hota hai — claim nahi) |
| Restore permission kis ke paas | UNKNOWN (adult owner hona chahiye) |
| Recovery Point/Time objectives | Owner decide kare (suggested starting point: RPO 24h, RTO 4h — proposal hai, vaada nahi) |

## Restore drill (abhi tak: NOT TESTED — saaf likha hai)

Pehli baar jab owner confirm kare, tab non-production par drill:
1. Provider dashboard se latest backup point choose karo (production ko touch nahi).
2. Disposable database par restore karo.
3. App ko us DB par local chalao; smoke: home 200, login synthetic, ek course list query.
4. Time note karo (drill duration = RTO ka pehla asal number).
5. Drill date/result yahan VERIFIED likho.

## Provider jaane se pehle (data safety)

- **Kabhi** production DB export GitHub/build artifact mein nahi.
- Connection string sirf Vercel env (server) mein; print/log nahi.
- Restore sirf adult owner kare; agent steps guide kar sakta hai, credentials nahi lega.

## Incident me recovery order

1. Website degraded banner mode me chalegi jab DB down ho (VERIFIED fallback) — users ko kuch mat kaho jhootha.
2. Provider status/backups owner check kare → restore point choose kare.
3. Code rollback sirf tab jab code hi wajah ho (ROLLBACK doc), data issue ho to restore sahi rasta hai.
4. Payment records: restore ke baad webhook ledger se reconcile (duplicates DB unique se rukenge).
