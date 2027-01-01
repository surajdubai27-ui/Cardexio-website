import { db } from "@/db";
import { enrollments, lessons, courses } from "@/db/schema";
import { and, asc, eq } from "drizzle-orm";

export const ENTITLEMENT_SOURCE = {
  ADMIN_GRANT: "admin_grant",
  VERIFIED_PAYMENT: "verified_payment",
} as const;

export async function getActiveEnrollmentCourseIds(
  studentId: number
): Promise<number[]> {
  try {
    const rows = await db
      .select({ courseId: enrollments.courseId })
      .from(enrollments)
      .where(and(eq(enrollments.studentId, studentId), eq(enrollments.status, "active")));
    return rows.map((r) => r.courseId);
  } catch {
    return [];
  }
}

export async function hasCourseEntitlement(
  studentId: number,
  courseId: number
): Promise<boolean> {
  const active = await getActiveEnrollmentCourseIds(studentId);
  return active.includes(courseId);
}

/**
 * Grants access ONLY from a server-verified source (admin grant or a signed
 * Cashfree webhook event). Browser redirects/query params can never call this.
 */
export async function grantVerifiedEnrollment(params: {
  studentId: number;
  courseId: number;
  source: (typeof ENTITLEMENT_SOURCE)[keyof typeof ENTITLEMENT_SOURCE];
  grantedByEventId?: number | null;
}): Promise<void> {
  await db
    .insert(enrollments)
    .values({
      studentId: params.studentId,
      courseId: params.courseId,
      status: "active",
      source: params.source,
      grantedByEventId: params.grantedByEventId ?? null,
    })
    .onConflictDoUpdate({
      target: [enrollments.studentId, enrollments.courseId],
      set: {
        status: "active",
        source: params.source,
        grantedByEventId: params.grantedByEventId ?? null,
        revokedAt: null,
      },
    });
}

export async function revokeEnrollment(
  studentId: number,
  courseId: number
): Promise<void> {
  await db
    .update(enrollments)
    .set({ status: "revoked", revokedAt: new Date() })
    .where(and(eq(enrollments.studentId, studentId), eq(enrollments.courseId, courseId)));
}

export async function getEnrolledCoursesWithLessons(studentId: number) {
  const active = await db
    .select({
      courseId: courses.id,
      slug: courses.slug,
      title: courses.title,
      shortDescription: courses.shortDescription,
      category: courses.category,
      grantedAt: enrollments.createdAt,
    })
    .from(enrollments)
    .innerJoin(courses, eq(enrollments.courseId, courses.id))
    .where(
      and(eq(enrollments.studentId, studentId), eq(enrollments.status, "active"))
    )
    .orderBy(asc(enrollments.createdAt));

  const result = [];
  for (const course of active) {
    const courseLessons = await db
      .select({
        id: lessons.id,
        title: lessons.title,
        contentText: lessons.contentText,
        sortOrder: lessons.sortOrder,
      })
      .from(lessons)
      .where(and(eq(lessons.courseId, course.courseId), eq(lessons.isPublished, true)))
      .orderBy(asc(lessons.sortOrder), asc(lessons.id));
    result.push({ ...course, lessons: courseLessons });
  }
  return result;
}
