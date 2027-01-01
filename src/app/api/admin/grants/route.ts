import { NextRequest } from "next/server";
import { db } from "@/db";
import { courses, students } from "@/db/schema";
import { eq } from "drizzle-orm";
import { requireAdminApi } from "@/lib/auth";
import { adminGrantSchema } from "@/lib/validation";
import { ENTITLEMENT_SOURCE, grantVerifiedEnrollment } from "@/lib/entitlements";
import { recordAdminAudit } from "@/lib/audit";
import { hashClientIp, noStoreJson } from "@/lib/request-security";

/** Explicit owner/admin entitlement grant (not triggered by browser claims). */
export async function POST(req: NextRequest) {
  const auth = await requireAdminApi(req);
  if (!auth.ok) return auth.response;

  try {
    const body = await req.json().catch(() => null);
    const parsed = adminGrantSchema.safeParse(body);
    if (!parsed.success) {
      return noStoreJson({ error: "Invalid grant payload." }, 400);
    }
    const [student] = await db
      .select({ id: students.id })
      .from(students)
      .where(eq(students.id, parsed.data.studentId))
      .limit(1);
    const [course] = await db
      .select({ id: courses.id })
      .from(courses)
      .where(eq(courses.id, parsed.data.courseId))
      .limit(1);
    if (!student || !course) {
      return noStoreJson({ error: "Student or course not found." }, 404);
    }

    await grantVerifiedEnrollment({
      studentId: student.id,
      courseId: course.id,
      source: ENTITLEMENT_SOURCE.ADMIN_GRANT,
    });
    await recordAdminAudit({
      adminUserId: auth.user.id,
      action: "post_entitlement_grant",
      targetType: "enrollment",
      targetId: `${student.id}:${course.id}`,
      ipHash: hashClientIp(req),
    });
    return noStoreJson({ ok: true });
  } catch {
    console.error("Entitlement grant error");
    return noStoreJson({ error: "Unable to grant enrollment." }, 500);
  }
}
