import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { adminUsers } from "@/db/schema";
import { eq } from "drizzle-orm";
import { loginSchema } from "@/lib/validation";
import {
  verifyPassword,
  verifyDummyPassword,
  createAdminSession,
  deleteAdminSessionsForUser,
  attachSessionCookie,
  enforceAuthRateLimit,
} from "@/lib/auth";
import { enforceSameOrigin, hashClientIp, noStoreJson } from "@/lib/request-security";
import { recordAdminAudit } from "@/lib/audit";

export async function POST(req: NextRequest) {
  const originError = enforceSameOrigin(req);
  if (originError) return originError;

  const ipHash = hashClientIp(req);
  const ipLimit = await enforceAuthRateLimit(
    `admin-login:ip:${ipHash}`,
    20,
    15 * 60 * 1000
  );
  if (ipLimit) return ipLimit;

  try {
    const body = await req.json().catch(() => null);
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return noStoreJson(
        { error: "Invalid email or password." },
        401
      );
    }

    const emailNormalized = parsed.data.email.toLowerCase();
    const emailLimit = await enforceAuthRateLimit(
      `admin-login:email:${emailNormalized}`,
      10,
      15 * 60 * 1000
    );
    if (emailLimit) return emailLimit;

    const rows = await db
      .select()
      .from(adminUsers)
      .where(eq(adminUsers.email, emailNormalized))
      .limit(1);

    const user = rows[0];
    if (!user) {
      verifyDummyPassword(parsed.data.password);
      await recordAdminAudit({
        adminUserId: null,
        action: "admin_login_failed",
        targetType: "admin_user",
        ipHash,
      });
      return noStoreJson({ error: "Invalid email or password." }, 401);
    }

    if (!verifyPassword(parsed.data.password, user.passwordHash)) {
      await recordAdminAudit({
        adminUserId: user.id,
        action: "admin_login_failed",
        targetType: "admin_user",
        targetId: String(user.id),
        ipHash,
      });
      return noStoreJson({ error: "Invalid email or password." }, 401);
    }

    if (user.role !== "admin") {
      return noStoreJson({ error: "Invalid email or password." }, 401);
    }

    // Rotate existing sessions for this admin on each successful sign-in.
    await deleteAdminSessionsForUser(user.id);
    const { token, expiresAt } = await createAdminSession(user.id);
    const res = NextResponse.json(
      {
        ok: true,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        },
      },
      { headers: { "Cache-Control": "no-store" } }
    );
    attachSessionCookie(res, token, expiresAt);
    await recordAdminAudit({
      adminUserId: user.id,
      action: "admin_login_success",
      targetType: "admin_user",
      targetId: String(user.id),
      ipHash,
    });
    return res;
  } catch {
    console.error("Login error");
    return noStoreJson({ error: "Unable to sign in right now." }, 500);
  }
}
