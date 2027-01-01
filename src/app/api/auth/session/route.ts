import { NextResponse } from "next/server";
import { getCurrentAdmin, getAdminUserCount } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const [user, adminCount] = await Promise.all([
      getCurrentAdmin(),
      getAdminUserCount(),
    ]);

    const setupTokenRequired = Boolean(process.env.ADMIN_SETUP_TOKEN);
    const setupAllowed =
      adminCount === 0 &&
      (setupTokenRequired || process.env.ALLOW_INITIAL_ADMIN_SETUP === "true");

    return NextResponse.json(
      {
        authenticated: Boolean(user),
        user,
        adminConfigured: adminCount > 0,
        setupAllowed,
        setupTokenRequired,
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    console.error("Session check error");
    return NextResponse.json(
      { authenticated: false, user: null, adminConfigured: true },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}
