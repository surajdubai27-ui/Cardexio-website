import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { appScreenshots } from "@/db/schema";
import { eq } from "drizzle-orm";
import { requireAdminApi } from "@/lib/auth";
import { recordAdminAudit } from "@/lib/audit";
import { hashClientIp } from "@/lib/request-security";

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(req);
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const numId = Number(id);
  if (!Number.isInteger(numId) || numId <= 0) {
    return NextResponse.json({ error: "Invalid screenshot ID." }, { status: 400 });
  }

  try {
    const deleted = await db
      .delete(appScreenshots)
      .where(eq(appScreenshots.id, numId))
      .returning({ id: appScreenshots.id });
    if (deleted.length === 0) {
      return NextResponse.json({ error: "Screenshot not found." }, { status: 404 });
    }
    await recordAdminAudit({ adminUserId: auth.user.id, action: "delete_screenshots", targetType: "screenshots", targetId: typeof id === "string" ? id : null, ipHash: hashClientIp(req) });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Delete screenshot error:", err);
    return NextResponse.json(
      { error: "Unable to delete screenshot." },
      { status: 500 }
    );
  }
}
