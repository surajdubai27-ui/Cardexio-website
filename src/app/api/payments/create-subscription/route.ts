import { NextRequest } from "next/server";
import { db } from "@/db";
import { paymentSubscriptions } from "@/db/schema";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { getCurrentStudent } from "@/lib/student-auth";
import {
  buildCreateSubscriptionPayload,
  CARDEXIO_MONTHLY_PLAN,
  createSandboxSubscription,
  CashfreeDisabledError,
  getCashfreeEnvStatus,
} from "@/lib/cashfree";
import { enforceSameOrigin, hashClientIp, noStoreJson } from "@/lib/request-security";
import { consumeRateLimit, rateLimitHeaders } from "@/lib/rate-limit";

const createPayloadSchema = z.object({
  planCode: z.string().trim().max(60).default(CARDEXIO_MONTHLY_PLAN.planCode),
  // Explicit acknowledgement of the customer-facing recurring disclosure.
  acceptDisclosure: z.literal(true),
});

export async function POST(req: NextRequest) {
  const originError = enforceSameOrigin(req);
  if (originError) return originError;

  const student = await getCurrentStudent();
  if (!student) return noStoreJson({ error: "Student sign-in required." }, 401);

  const env = getCashfreeEnvStatus();
  if (!env.enabled) {
    return noStoreJson(
      {
        error:
          "Cashfree payments are not active. " +
          (env.reason || "Adult account-holder approval is required."),
        paymentStatus: "disabled",
      },
      503
    );
  }

  const limit = await consumeRateLimit(
    `payment-create:${student.id}:${hashClientIp(req)}`,
    5,
    60 * 60 * 1000
  );
  if (!limit.allowed) {
    return noStoreJson(
      { error: "Too many payment setup attempts. Please try again later." },
      limit.degraded ? 503 : 429
    );
  }

  try {
    const body = await req.json().catch(() => null);
    const parsed = createPayloadSchema.safeParse(body);
    if (!parsed.success) {
      return noStoreJson(
        {
          error:
            "You must review and accept the ₹1 authorization and ₹99 recurring disclosure before continuing.",
        },
        400
      );
    }
    if (!student.phone) {
      return noStoreJson(
        { error: "Add a valid mobile number to your account for UPI AutoPay." },
        400
      );
    }

    const subscriptionId = `cdx_${student.id}_${parsed.data.planCode}`.replace(
      /[^A-Za-z0-9_-]/g,
      "_"
    );
    const firstChargeAt = new Date(
      Date.now() + CARDEXIO_MONTHLY_PLAN.firstDebitDelayDays * 24 * 60 * 60 * 1000
    );
    const siteUrl =
      process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
      "https://cardexio-website.vercel.app";

    const payload = buildCreateSubscriptionPayload({
      student,
      planCode: parsed.data.planCode,
      subscriptionId,
      firstChargeAt,
      returnUrl: `${siteUrl}/learn`,
    });

    const existing = await db
      .select({
        id: paymentSubscriptions.id,
        status: paymentSubscriptions.status,
      })
      .from(paymentSubscriptions)
      .where(eq(paymentSubscriptions.providerSubscriptionId, subscriptionId))
      .limit(1);

    // Idempotency: do not create a second provider mandate for an existing
    // pending/authorized/active subscription or re-open a cancelled one here.
    if (existing.length > 0) {
      const alreadyInitialized = ["pending", "authorized", "active", "on_hold"].includes(
        existing[0].status
      );
      if (alreadyInitialized) {
        return noStoreJson({
          ok: true,
          environment: "sandbox",
          subscriptionId,
          subscriptionSessionId: null,
          status: existing[0].status,
          idempotent: true,
          message:
            "A sandbox subscription already exists for this account. Course access is granted only after a verified payment webhook.",
        });
      }
      return noStoreJson(
        {
          error:
            "A previous subscription is closed. Contact support before starting a new mandate.",
          status: existing[0].status,
        },
        409
      );
    }

    await db.insert(paymentSubscriptions).values({
      studentId: student.id,
      provider: "cashfree",
      providerSubscriptionId: subscriptionId,
      planCode: parsed.data.planCode,
      status: "pending",
      authorizationAmountPaise: CARDEXIO_MONTHLY_PLAN.authorizationAmountPaise,
      recurringAmountPaise: CARDEXIO_MONTHLY_PLAN.recurringAmountPaise,
      currency: "INR",
      firstChargeAt,
    });

    let provider;
    try {
      provider = await createSandboxSubscription(payload);
    } catch (err) {
      // Avoid leaving a pending row that blocks retries after a provider error.
      await db
        .delete(paymentSubscriptions)
        .where(eq(paymentSubscriptions.providerSubscriptionId, subscriptionId));
      throw err;
    }
    const res = noStoreJson(
      {
        ok: true,
        environment: "sandbox",
        subscriptionId: provider.subscriptionId,
        subscriptionSessionId: provider.sessionId,
        status: provider.status,
        firstChargeAt: payload.subscription_first_charge_time,
        message:
          "Sandbox subscription initialized. Course access is granted only after a verified payment webhook.",
      },
      200
    );
    for (const [key, value] of Object.entries(rateLimitHeaders(limit))) {
      res.headers.set(key, value);
    }
    return res;
  } catch (err) {
    if (err instanceof CashfreeDisabledError) {
      return noStoreJson({ error: err.message, paymentStatus: "disabled" }, 503);
    }
    console.error("Payment setup error");
    return noStoreJson({ error: "Unable to initialize payment setup." }, 500);
  }
}
