import { NextRequest } from "next/server";
import { db } from "@/db";
import { courses, lessons } from "@/db/schema";
import { eq } from "drizzle-orm";
import { requireAdminApi } from "@/lib/auth";
import { lessonInputSchema } from "@/lib/validation";
import { recordAdminAudit } from "@/lib/audit";
import { hashClientIp, noStoreJson } from "@/lib/request-security";

export async function POST(req: NextRequest) {
  const auth = await requireAdminApi(req);
  if (!auth.ok) return auth.response;

  try {
    const body = await req.json().catch(() => null);
    const parsed = lessonInputSchema.safeParse(body);
    if (!parsed.success) {
      return noStoreJson(
        { error: parsed.error.issues[0]?.message ?? "Invalid lesson data." },
        400
      );
    }
    const courseRows = await db
      .select({ id: courses.id })
      .from(courses)
      .where(eq(courses.id, parsed.data.courseId))
      .limit(1);
    if (courseRows.length === 0) {
      return noStoreJson({ error: "Course not found." }, 404);
    }

    const [created] = await db.insert(lessons).values(parsed.data).returning();
    await recordAdminAudit({
      adminUserId: auth.user.id,
      action: "post_lessons",
      targetType: "lessons",
      targetId: String(created.id),
      ipHash: hashClientIp(req),
    });
    return noStoreJson({ ok: true, lesson: created }, 201);
  } catch {
    console.error("Create lesson error");
    return noStoreJson({ error: "Unable to create lesson." }, 500);
  }
}
