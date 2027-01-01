import { getCurrentStudent } from "@/lib/student-auth";
import { getEnrolledCoursesWithLessons } from "@/lib/entitlements";
import { noStoreJson } from "@/lib/request-security";

export const dynamic = "force-dynamic";

export async function GET() {
  const student = await getCurrentStudent();
  if (!student) {
    return noStoreJson({ error: "Student sign-in required." }, 401);
  }
  const courses = await getEnrolledCoursesWithLessons(student.id);
  return noStoreJson({ ok: true, courses });
}
