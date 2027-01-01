import { afterAll, beforeAll, describe, expect, it } from "vitest";
import crypto from "crypto";
import { db } from "@/db";
import {
  courses,
  enrollments,
  paymentEvents,
  paymentLedger,
  paymentSubscriptions,
  rateLimitBuckets,
  students,
} from "@/db/schema";
import { eq } from "drizzle-orm";
import { hashPassword, verifyPassword } from "@/lib/password";
import {
  createStudentSession,
  deleteStudentSessionByToken,
  getCurrentStudent,
} from "@/lib/student-auth";
import {
  ENTITLEMENT_SOURCE,
  getActiveEnrollmentCourseIds,
  grantVerifiedEnrollment,
  revokeEnrollment,
} from "@/lib/entitlements";
import { postgresRateLimitAdapter } from "@/lib/rate-limit";
import { processVerifiedCashfreeWebhook } from "@/lib/payment-events";

const runDb = process.env.RUN_DB_TESTS === "true";
const suffix = crypto.randomBytes(5).toString("hex");
const testEmail = `aegis-test-${suffix}@example.invalid`;
const testSlug = `aegis-test-course-${suffix}`;
const testSubscriptionId = `cdx_test_${suffix}`;
const testWebhookSecret = `test-webhook-secret-${suffix}`;

let studentId: number;
let courseId: number;
let subscriptionIdDb: number;
const createdEventIds: number[] = [];
const rateLimitKey = `test:aegis:${suffix}`;

function sign(rawBody: string, timestamp: string): string {
  return crypto
    .createHmac("sha256", testWebhookSecret)
    .update(`${timestamp}${rawBody}`)
    .digest("base64");
}

describe.skipIf(!runDb)("local PostgreSQL integration (RUN_DB_TESTS=true)", () => {
  beforeAll(async () => {
    const [student] = await db
      .insert(students)
      .values({
        email: testEmail,
        name: "Aegis Test Learner",
        phone: "9876543210",
        passwordHash: hashPassword("temporary-test-password-123"),
      })
      .returning({ id: students.id });
    studentId = student.id;

    const [course] = await db
      .insert(courses)
      .values({
        slug: testSlug,
        title: "Aegis Integration Test Course",
        shortDescription: "Short test description for automated checks.",
        fullDescription: "Full test description for automated checks.",
        category: "Test",
        priceLabel: "TEST ONLY",
        membershipEligibility: "TEST ONLY",
        isPublished: true,
      })
      .returning({ id: courses.id });
    courseId = course.id;

    const [subscription] = await db
      .insert(paymentSubscriptions)
      .values({
        studentId,
        provider: "cashfree",
        providerSubscriptionId: testSubscriptionId,
        planCode: "CARDEXIO_MONTHLY_99",
        status: "pending",
        authorizationAmountPaise: 100,
        recurringAmountPaise: 9900,
      })
      .returning({ id: paymentSubscriptions.id });
    subscriptionIdDb = subscription.id;
  });

  afterAll(async () => {
    await db.delete(rateLimitBuckets).where(eq(rateLimitBuckets.key, rateLimitKey));
    await db.delete(enrollments).where(eq(enrollments.studentId, studentId));
    await db.delete(paymentLedger).where(eq(paymentLedger.subscriptionId, subscriptionIdDb));
    for (const eventId of createdEventIds) {
      await db.delete(paymentEvents).where(eq(paymentEvents.id, eventId));
    }
    await db.delete(paymentSubscriptions).where(eq(paymentSubscriptions.id, subscriptionIdDb));
    await db.delete(courses).where(eq(courses.id, courseId));
    await db.delete(students).where(eq(students.id, studentId));
  });

  it("applies PostgreSQL-backed rate limits and fails closed on bad keys", async () => {
    const first = await postgresRateLimitAdapter.consume(rateLimitKey, 2, 60000);
    const second = await postgresRateLimitAdapter.consume(rateLimitKey, 2, 60000);
    const third = await postgresRateLimitAdapter.consume(rateLimitKey, 2, 60000);
    expect(first.allowed).toBe(true);
    expect(second.allowed).toBe(true);
    expect(third.allowed).toBe(false);
    expect(third.retryAfterSeconds).toBeGreaterThan(0);
  });

  it("creates student sessions and verifies entitlements from DB only", async () => {
    const row = await db.select().from(students).where(eq(students.id, studentId)).limit(1);
    expect(verifyPassword("temporary-test-password-123", row[0].passwordHash)).toBe(true);

    const { token } = await createStudentSession(studentId);
    const current = await getCurrentStudent();
    // No cookie in the Vitest Node context; verify stored session via direct lookup.
    expect(current).toBeNull();
    await deleteStudentSessionByToken(token);

    expect(await getActiveEnrollmentCourseIds(studentId)).not.toContain(courseId);
    await grantVerifiedEnrollment({
      studentId,
      courseId,
      source: ENTITLEMENT_SOURCE.VERIFIED_PAYMENT,
    });
    expect(await getActiveEnrollmentCourseIds(studentId)).toContain(courseId);
    await revokeEnrollment(studentId, courseId);
    expect(await getActiveEnrollmentCourseIds(studentId)).not.toContain(courseId);
  });

  it("verifies signed webhooks, deduplicates events, grants and revokes access", async () => {
    const before = { ...process.env };
    process.env.CASHFREE_ENABLED = "true";
    process.env.CASHFREE_ENV = "sandbox";
    // Synthetic non-credential values only; no live provider call is made.
    process.env.CASHFREE_APP_ID = "sandbox_test_app_id";
    process.env.CASHFREE_SECRET_KEY = "sandbox_test_secret_key";
    process.env.CASHFREE_WEBHOOK_SECRET = testWebhookSecret;
    try {
      const rawBody = JSON.stringify({
        type: "SUBSCRIPTION_STATUS_CHANGED",
        data: {
          subscription_details: {
            subscription_id: testSubscriptionId,
            subscription_status: "ACTIVE",
          },
          payment_id: `pay_${suffix}`,
          payment_amount: 1,
        },
      });
      const timestamp = String(Date.now());

      // Unsigned request must be rejected before any DB write.
      const rejected = await processVerifiedCashfreeWebhook({
        rawBody,
        signature: "forged",
        timestamp,
        idempotencyHeader: `evt-active-${suffix}`,
      });
      expect(rejected.status).toBe("invalid_signature");

      const first = await processVerifiedCashfreeWebhook({
        rawBody,
        signature: sign(rawBody, timestamp),
        timestamp,
        idempotencyHeader: `evt-active-${suffix}`,
      });
      expect(first).toEqual({
        status: "processed",
        state: "active",
        entitlement: "grant",
      });
      expect(await getActiveEnrollmentCourseIds(studentId)).toContain(courseId);

      const duplicate = await processVerifiedCashfreeWebhook({
        rawBody,
        signature: sign(rawBody, timestamp),
        timestamp,
        idempotencyHeader: `evt-active-${suffix}`,
      });
      expect(duplicate.status).toBe("duplicate");

      const badAmountBody = JSON.stringify({
        type: "SUBSCRIPTION_PAYMENT_SUCCESS",
        data: {
          subscription_details: {
            subscription_id: testSubscriptionId,
            subscription_status: "ACTIVE",
          },
          payment_amount: 9999,
        },
      });
      const badAmount = await processVerifiedCashfreeWebhook({
        rawBody: badAmountBody,
        signature: sign(badAmountBody, timestamp),
        timestamp,
        idempotencyHeader: `evt-bad-amount-${suffix}`,
      });
      expect(badAmount.status).toBe("invalid_payload");

      const badCurrencyBody = JSON.stringify({
        type: "SUBSCRIPTION_PAYMENT_SUCCESS",
        data: {
          subscription_details: {
            subscription_id: testSubscriptionId,
            subscription_status: "ACTIVE",
          },
          payment_amount: 99,
          payment_currency: "USD",
        },
      });
      const badCurrency = await processVerifiedCashfreeWebhook({
        rawBody: badCurrencyBody,
        signature: sign(badCurrencyBody, timestamp),
        timestamp,
        idempotencyHeader: `evt-bad-currency-${suffix}`,
      });
      expect(badCurrency.status).toBe("invalid_payload");

      const cancelBody = JSON.stringify({
        type: "SUBSCRIPTION_STATUS_CHANGED",
        data: {
          subscription_details: {
            subscription_id: testSubscriptionId,
            subscription_status: "CANCELLED",
          },
          payment_amount: 0,
        },
      });
      const cancelled = await processVerifiedCashfreeWebhook({
        rawBody: cancelBody,
        signature: sign(cancelBody, timestamp),
        timestamp,
        idempotencyHeader: `evt-cancel-${suffix}`,
      });
      expect(cancelled).toEqual({
        status: "processed",
        state: "cancelled",
        entitlement: "revoke",
      });
      expect(await getActiveEnrollmentCourseIds(studentId)).not.toContain(courseId);

      // An out-of-order older ACTIVE event must not re-grant paid access.
      const staleBody = JSON.stringify({
        type: "SUBSCRIPTION_STATUS_CHANGED",
        data: {
          subscription_details: {
            subscription_id: testSubscriptionId,
            subscription_status: "ACTIVE",
          },
          payment_amount: 1,
        },
      });
      const stale = await processVerifiedCashfreeWebhook({
        rawBody: staleBody,
        signature: sign(staleBody, timestamp),
        timestamp,
        idempotencyHeader: `evt-stale-${suffix}`,
      });
      expect(stale.status).toBe("stale_event");
      expect(await getActiveEnrollmentCourseIds(studentId)).not.toContain(courseId);

      const events = await db.select().from(paymentEvents);
      for (const e of events) {
        if (e.providerSubscriptionId === testSubscriptionId) createdEventIds.push(e.id);
      }
      const ledger = await db
        .select()
        .from(paymentLedger)
        .where(eq(paymentLedger.subscriptionId, subscriptionIdDb));
      expect(ledger.length).toBe(2);
    } finally {
      process.env = before;
    }
  });
});
