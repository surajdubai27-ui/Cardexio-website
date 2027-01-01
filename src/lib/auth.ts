import crypto from "crypto";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { adminSessions, adminUsers } from "@/db/schema";
import { eq, gt, and, count } from "drizzle-orm";
import { enforceSameOrigin, hashClientIp } from "@/lib/request-security";
import { consumeRateLimit, rateLimitHeaders } from "@/lib/rate-limit";
import { hashPassword, verifyPassword, verifyDummyPassword } from "@/lib/password";

export { hashPassword, verifyPassword, verifyDummyPassword };

const SESSION_COOKIE_NAME = "cardexio_admin_session";
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

export async function deleteAdminSessionsForUser(userId: number): Promise<void> {
  await db.delete(adminSessions).where(eq(adminSessions.userId, userId));
}

export function hashToken(rawToken: string): string {
  return crypto.createHash("sha256").update(rawToken).digest("hex");
}

export async function createAdminSession(userId: number): Promise<{
  token: string;
  expiresAt: Date;
}> {
  const rawToken = crypto.randomBytes(32).toString("base64url");
  const tokenHash = hashToken(rawToken);
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS);

  await db.insert(adminSessions).values({
    id: tokenHash,
    userId,
    expiresAt,
  });

  return { token: rawToken, expiresAt };
}

export async function deleteAdminSessionByToken(rawToken: string): Promise<void> {
  const tokenHash = hashToken(rawToken);
  await db.delete(adminSessions).where(eq(adminSessions.id, tokenHash));
}

export function attachSessionCookie(
  res: NextResponse,
  token: string,
  expiresAt: Date
): void {
  res.cookies.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: expiresAt,
  });
}

export function clearSessionCookie(res: NextResponse): void {
  res.cookies.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}

export interface AdminSessionUser {
  id: number;
  email: string;
  name: string;
  role: string;
}

export async function getCurrentAdmin(): Promise<AdminSessionUser | null> {
  try {
    const cookieStore = await cookies();
    const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    if (!rawToken) return null;

    const tokenHash = hashToken(rawToken);
    const now = new Date();
    const rows = await db
      .select({
        id: adminUsers.id,
        email: adminUsers.email,
        name: adminUsers.name,
        role: adminUsers.role,
      })
      .from(adminSessions)
      .innerJoin(adminUsers, eq(adminSessions.userId, adminUsers.id))
      .where(
        and(eq(adminSessions.id, tokenHash), gt(adminSessions.expiresAt, now))
      )
      .limit(1);

    const user = rows[0];
    if (!user || user.role !== "admin") return null;
    return user;
  } catch {
    return null;
  }
}

export async function requireAdminApi(
  req?: NextRequest
): Promise<
  | { ok: true; user: AdminSessionUser }
  | { ok: false; response: NextResponse }
> {
  if (req && req.method !== "GET" && req.method !== "HEAD") {
    const originError = enforceSameOrigin(req);
    if (originError) return { ok: false, response: originError };
    const limited = await enforceAuthRateLimit(
      `admin-mutate:${hashClientIp(req)}`,
      120,
      15 * 60 * 1000
    );
    if (limited) return { ok: false, response: limited };
  }
  const user = await getCurrentAdmin();
  if (!user) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Unauthorized. Admin sign-in required." },
        { status: 401, headers: { "Cache-Control": "no-store" } }
      ),
    };
  }
  return { ok: true, user };
}

/** Shared rate-limit response for sensitive auth endpoints. */
export async function enforceAuthRateLimit(
  bucket: string,
  limit: number,
  windowMs: number
): Promise<NextResponse | null> {
  const result = await consumeRateLimit(bucket, limit, windowMs);
  if (!result.allowed) {
    return NextResponse.json(
      {
        error: result.degraded
          ? "Sign-in is temporarily unavailable. Please try again later."
          : "Too many attempts. Please wait before trying again.",
      },
      { status: result.degraded ? 503 : 429, headers: rateLimitHeaders(result) }
    );
  }
  return null;
}

export async function getAdminUserCount(): Promise<number> {
  const rows = await db.select({ total: count() }).from(adminUsers);
  return Number(rows[0]?.total ?? 0);
}

export async function getSessionCookieValue(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get(SESSION_COOKIE_NAME)?.value ?? null;
}
