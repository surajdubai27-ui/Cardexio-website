import crypto from "crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { db } from "@/db";
import { studentSessions, students } from "@/db/schema";
import { and, eq, gt } from "drizzle-orm";
import { hashToken } from "@/lib/auth";

const STUDENT_COOKIE_NAME = "cardexio_student_session";
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

export interface StudentSessionUser {
  id: number;
  email: string;
  name: string;
  phone: string | null;
}

export async function createStudentSession(studentId: number): Promise<{
  token: string;
  expiresAt: Date;
}> {
  const token = crypto.randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS);
  await db.insert(studentSessions).values({
    id: hashToken(token),
    studentId,
    expiresAt,
  });
  return { token, expiresAt };
}

export async function deleteStudentSessionByToken(rawToken: string): Promise<void> {
  await db.delete(studentSessions).where(eq(studentSessions.id, hashToken(rawToken)));
}

export async function deleteStudentSessionsForUser(studentId: number): Promise<void> {
  await db.delete(studentSessions).where(eq(studentSessions.studentId, studentId));
}

export function attachStudentCookie(
  res: NextResponse,
  token: string,
  expiresAt: Date
): void {
  res.cookies.set(STUDENT_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: expiresAt,
  });
}

export function clearStudentCookie(res: NextResponse): void {
  res.cookies.set(STUDENT_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}

export async function getStudentSessionToken(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get(STUDENT_COOKIE_NAME)?.value ?? null;
}

export async function getCurrentStudent(): Promise<StudentSessionUser | null> {
  try {
    const rawToken = await getStudentSessionToken();
    if (!rawToken) return null;
    const rows = await db
      .select({
        id: students.id,
        email: students.email,
        name: students.name,
        phone: students.phone,
      })
      .from(studentSessions)
      .innerJoin(students, eq(studentSessions.studentId, students.id))
      .where(
        and(
          eq(studentSessions.id, hashToken(rawToken)),
          gt(studentSessions.expiresAt, new Date())
        )
      )
      .limit(1);
    return rows[0] ?? null;
  } catch {
    return null;
  }
}
