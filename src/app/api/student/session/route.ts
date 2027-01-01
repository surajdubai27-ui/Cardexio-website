import {
  getCurrentStudent,
} from "@/lib/student-auth";
import { getActiveEnrollmentCourseIds } from "@/lib/entitlements";
import { noStoreJson } from "@/lib/request-security";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getCurrentStudent();
  if (!user) return noStoreJson({ authenticated: false, user: null }, 200);
  const enrolledCourseIds = await getActiveEnrollmentCourseIds(user.id);
  return noStoreJson({ authenticated: true, user, enrolledCourseIds });
}
