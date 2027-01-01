import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { db } from "@/db";
import { adminUsers } from "@/db/schema";
import { sql } from "drizzle-orm";
import { setupAdminSchema } from "@/lib/validation";
import {
  getAdminUserCount,
  hashPassword,
  createAdminSession,
  attachSessionCookie,
  enforceAuthRateLimit,
} from "@/lib/auth";
import { enforceSameOrigin, hashClientIp, noStoreJson } from "@/lib/request-security";
import { recordAdminAudit } from "@/lib/audit";

function safeEquals(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export async function POST(req: NextRequest) {
  const originError = enforceSameOrigin(req);
  if (originError) return originError;

  const ipHash = hashClientIp(req);
  const rateLimited = await enforceAuthRateLimit(
    `admin-setup:${ipHash}`,
    5,
    60 * 60 * 1000
  );
  if (rateLimited) return rateLimited;

  try {
    const adminCount = await getAdminUserCount();
    if (adminCount > 0) {
      return noStoreJson(
        { error: "Admin account is already initialized." },
        403
      );
    }

    const expectedToken = process.env.ADMIN_SETUP_TOKEN;
    const allowOpenSetup = process.env.ALLOW_INITIAL_ADMIN_SETUP === "true";

    if (!expectedToken && !allowOpenSetup) {
      return noStoreJson(
        {
          error:
            "Initial HTTP admin setup is disabled for security. Configure ADMIN_EMAIL and ADMIN_PASSWORD in .env and run the database seed script, or set ADMIN_SETUP_TOKEN.",
        },
        403
      );
    }

    const body = await req.json().catch(() => null);
    const parsed = setupAdminSchema.safeParse(body);
    if (!parsed.success) {
      return noStoreJson(
        { error: parsed.error.issues[0]?.message ?? "Invalid setup payload." },
        400
      );
    }

    if (expectedToken) {
      const provided =
        parsed.data.setupToken || req.headers.get("x-setup-token") || "";
      if (!provided || !safeEquals(provided, expectedToken)) {
        return noStoreJson({ error: "Invalid setup token." }, 403);
      }
    }

    // Serialize concurrent bootstrap attempts with a PostgreSQL transaction
    // advisory lock so two admins cannot be created by a setup race.
    const created = await db.transaction(async (tx) => {
      await tx.execute(
        sql`SELECT pg_advisory_xact_lock(hashtext('cardexio_admin_bootstrap'))`
      );
      const current = await tx.select({ total: sql<number>`count(*)::int` }).from(adminUsers);
      if (Number(current[0]?.total ?? 0) > 0) return null;

      const [row] = await tx
        .insert(adminUsers)
        .values({
          email: parsed.data.email.toLowerCase(),
          name: parsed.data.name,
          passwordHash: hashPassword(parsed.data.password),
          role: "admin",
        })
        .returning({
          id: adminUsers.id,
          email: adminUsers.email,
          name: adminUsers.name,
          role: adminUsers.role,
        });
      return row;
    });

    if (!created) {
      return noStoreJson(
        { error: "Admin account is already initialized." },
        403
      );
    }

    const { token, expiresAt } = await createAdminSession(created.id);
    const res = NextResponse.json({ ok: true, user: created }, { status: 201 });
    attachSessionCookie(res, token, expiresAt);
    res.headers.set("Cache-Control", "no-store");
    await recordAdminAudit({
      adminUserId: created.id,
      action: "admin_bootstrap",
      targetType: "admin_user",
      targetId: String(created.id),
      ipHash,
    });
    return res;
  } catch {
    console.error("Admin setup error");
    return noStoreJson({ error: "Unable to initialize admin account." }, 500);
  }
}
