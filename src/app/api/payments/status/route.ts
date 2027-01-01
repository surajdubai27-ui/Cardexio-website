import { db } from "@/db";
import { paymentSubscriptions } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import { getCurrentStudent } from "@/lib/student-auth";
import { getCashfreeEnvStatus } from "@/lib/cashfree";
import { getActiveEnrollmentCourseIds } from "@/lib/entitlements";
import { noStoreJson } from "@/lib/request-security";

export const dynamic = "force-dynamic";

export async function GET() {
  const student = await getCurrentStudent();
  if (!student) return noStoreJson({ error: "Student sign-in required." }, 401);

  const [subscription] = await db
    .select({
      providerSubscriptionId: paymentSubscriptions.providerSubscriptionId,
      status: paymentSubscriptions.status,
      firstChargeAt: paymentSubscriptions.firstChargeAt,
      nextDebitAt: paymentSubscriptions.nextDebitAt,
      currentPeriodEnd: paymentSubscriptions.currentPeriodEnd,
      updatedAt: paymentSubscriptions.updatedAt,
    })
    .from(paymentSubscriptions)
    .where(eq(paymentSubscriptions.studentId, student.id))
    .orderBy(desc(paymentSubscriptions.createdAt))
    .limit(1);

  const activeCourseIds = await getActiveEnrollmentCourseIds(student.id);
  return noStoreJson({
    ok: true,
    payment: {
      enabled: getCashfreeEnvStatus(),
      subscription: subscription ?? null,
      activeCourseIds,
    },
  });
}
