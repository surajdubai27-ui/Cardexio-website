import { NextRequest } from "next/server";
import { db } from "@/db";
import { courses, lessons } from "@/db/schema";
import { and, asc, eq } from "drizzle-orm";
import { getCurrentStudent } from "@/lib/student-auth";
import { hasCourseEntitlement } from "@/lib/entitlements";
import { noStoreJson } from "@/lib/request-security";

export const dynamic = "force-dynamic";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const student = await getCurrentStudent();
  if (!student) {
    return noStoreJson({ error: "Student sign-in required." }, 401);
  }

  const { slug } = await context.params;
  const rows = await db
    .select({ id: courses.id, isPublished: courses.isPublished })
    .from(courses)
    .where(eq(courses.slug, slug))
    .limit(1);
  const course = rows[0];
  if (!course || !course.isPublished) {
    return noStoreJson({ error: "Course not found." }, 404);
  }

  // Entitlement is verified server-side from the enrollments table only.
  const entitled = await hasCourseEntitlement(student.id, course.id);
  if (!entitled) {
    return noStoreJson(
      { error: "An active enrollment is required to access course lessons." },
      403
    );
  }

  const items = await db
    .select({
      id: lessons.id,
      title: lessons.title,
      contentText: lessons.contentText,
      sortOrder: lessons.sortOrder,
    })
    .from(lessons)
    .where(and(eq(lessons.courseId, course.id), eq(lessons.isPublished, true)))
    .orderBy(asc(lessons.sortOrder), asc(lessons.id));

  return noStoreJson({ ok: true, courseSlug: slug, lessons: items });
}
