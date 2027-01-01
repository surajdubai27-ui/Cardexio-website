import { NextRequest } from "next/server";
import {
  getStudentSessionToken,
  deleteStudentSessionByToken,
  clearStudentCookie,
} from "@/lib/student-auth";
import { enforceSameOrigin, noStoreJson } from "@/lib/request-security";

export async function POST(req: NextRequest) {
  const originError = enforceSameOrigin(req);
  if (originError) return originError;

  try {
    const token = await getStudentSessionToken();
    if (token) await deleteStudentSessionByToken(token);
  } catch {
    console.error("Student logout error");
  }
  const res = noStoreJson({ ok: true });
  clearStudentCookie(res);
  return res;
}
