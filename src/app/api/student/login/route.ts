import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { students } from "@/db/schema";
import { eq } from "drizzle-orm";
import { studentLoginSchema } from "@/lib/validation";
import { verifyPassword, verifyDummyPassword } from "@/lib/password";
import {
  createStudentSession,
  attachStudentCookie,
  deleteStudentSessionsForUser,
} from "@/lib/student-auth";
import { enforceSameOrigin, hashClientIp, noStoreJson } from "@/lib/request-security";
import { consumeRateLimit, rateLimitHeaders } from "@/lib/rate-limit";

export async function POST(req: NextRequest) {
  const originError = enforceSameOrigin(req);
  if (originError) return originError;

  const limit = await consumeRateLimit(
    `student-login:ip:${hashClientIp(req)}`,
    20,
    15 * 60 * 1000
  );
  if (!limit.allowed) {
    return noStoreJson(
      { error: "Too many sign-in attempts. Please wait before trying again." },
      limit.degraded ? 503 : 429
    );
  }

  try {
    const body = await req.json().catch(() => null);
    const parsed = studentLoginSchema.safeParse(body);
    if (!parsed.success) {
      return noStoreJson({ error: "Invalid email or password." }, 401);
    }

    const email = parsed.data.email.toLowerCase();
    const rows = await db
      .select()
      .from(students)
      .where(eq(students.email, email))
      .limit(1);
    const user = rows[0];
    if (!user) {
      verifyDummyPassword(parsed.data.password);
      return noStoreJson({ error: "Invalid email or password." }, 401);
    }
    if (!verifyPassword(parsed.data.password, user.passwordHash)) {
      return noStoreJson({ error: "Invalid email or password." }, 401);
    }

    await deleteStudentSessionsForUser(user.id);
    const { token, expiresAt } = await createStudentSession(user.id);
    const res = NextResponse.json(
      {
        ok: true,
        user: { id: user.id, email: user.email, name: user.name, phone: user.phone },
      },
      { status: 200, headers: rateLimitHeaders(limit) }
    );
    attachStudentCookie(res, token, expiresAt);
    return res;
  } catch {
    console.error("Student login error");
    return noStoreJson({ error: "Unable to sign in right now." }, 500);
  }
}
