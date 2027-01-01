import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { students } from "@/db/schema";
import { eq } from "drizzle-orm";
import { studentRegisterSchema } from "@/lib/validation";
import { hashPassword } from "@/lib/password";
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
    `student-register:ip:${hashClientIp(req)}`,
    10,
    60 * 60 * 1000
  );
  if (!limit.allowed) {
    return noStoreJson(
      { error: "Registration is temporarily busy. Please try again later." },
      limit.degraded ? 503 : 429
    );
  }

  try {
    const body = await req.json().catch(() => null);
    const parsed = studentRegisterSchema.safeParse(body);
    if (!parsed.success) {
      return noStoreJson(
        { error: parsed.error.issues[0]?.message ?? "Invalid registration." },
        400
      );
    }

    const email = parsed.data.email.toLowerCase();
    const existing = await db
      .select({ id: students.id })
      .from(students)
      .where(eq(students.email, email))
      .limit(1);
    if (existing.length > 0) {
      return noStoreJson(
        { error: "An account with this email already exists." },
        409
      );
    }

    const [created] = await db
      .insert(students)
      .values({
        email,
        name: parsed.data.name,
        phone: parsed.data.phone,
        passwordHash: hashPassword(parsed.data.password),
      })
      .returning({ id: students.id, email: students.email, name: students.name });

    await deleteStudentSessionsForUser(created.id);
    const { token, expiresAt } = await createStudentSession(created.id);
    const res = NextResponse.json(
      { ok: true, user: created },
      { status: 201, headers: rateLimitHeaders(limit) }
    );
    attachStudentCookie(res, token, expiresAt);
    return res;
  } catch {
    console.error("Student registration error");
    return noStoreJson({ error: "Unable to create account right now." }, 500);
  }
}
