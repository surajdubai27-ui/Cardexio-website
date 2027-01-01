import { NextRequest } from "next/server";
import {
  getSessionCookieValue,
  deleteAdminSessionByToken,
  clearSessionCookie,
} from "@/lib/auth";
import { enforceSameOrigin, noStoreJson } from "@/lib/request-security";

export async function POST(req: NextRequest) {
  const originError = enforceSameOrigin(req);
  if (originError) return originError;

  try {
    const rawToken = await getSessionCookieValue();
    if (rawToken) {
      await deleteAdminSessionByToken(rawToken);
    }
    const res = noStoreJson({ ok: true });
    clearSessionCookie(res);
    return res;
  } catch {
    console.error("Logout error");
    const res = noStoreJson({ ok: true });
    clearSessionCookie(res);
    return res;
  }
}
