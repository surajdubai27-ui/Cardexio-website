import crypto from "crypto";
import { db } from "@/db";
import {
  courses,
  enrollments,
  paymentEvents,
  paymentLedger,
  paymentSubscriptions,
} from "@/db/schema";
import { and, eq } from "drizzle-orm";
import {
  applySubscriptionTransition,
  entitlementDecisionForState,
  getCashfreeEnvStatus,
  isAllowedWebhookAmountPaise,
  mapProviderStatusToState,
  verifyCashfreeWebhookSignature,
  type SubscriptionState,
} from "@/lib/cashfree";
import {
  ENTITLEMENT_SOURCE,
  grantVerifiedEnrollment,
  revokeEnrollment,
} from "@/lib/entitlements";

export interface ProcessWebhookInput {
  rawBody: string;
  signature: string | null;
  timestamp: string | null;
  idempotencyHeader: string | null;
}

export type WebhookOutcome =
  | { status: "disabled" }
  | { status: "invalid_signature" }
  | { status: "invalid_payload" }
  | { status: "duplicate" }
  | { status: "unknown_subscription" }
  | { status: "stale_event" }
  | { status: "processed"; state: SubscriptionState; entitlement: string };

function pickString(value: unknown): string | null {
  return typeof value === "string" && value.trim().length > 0
    ? value.trim()
    : null;
}

/**
 * Verifies the raw signed body, deduplicates by provider event ID, persists a
 * ledger entry, updates subscription state, and ONLY then changes entitlements.
 */
export async function processVerifiedCashfreeWebhook(
  input: ProcessWebhookInput
): Promise<WebhookOutcome> {
  const env = getCashfreeEnvStatus();
  if (!env.enabled || !process.env.CASHFREE_WEBHOOK_SECRET) {
    return { status: "disabled" };
  }
  if (
    !input.signature ||
    !input.timestamp ||
    !verifyCashfreeWebhookSignature({
      rawBody: input.rawBody,
      timestamp: input.timestamp,
      signature: input.signature,
      secret: process.env.CASHFREE_WEBHOOK_SECRET,
    })
  ) {
    return { status: "invalid_signature" };
  }

  let payload: Record<string, unknown>;
  try {
    const parsed = JSON.parse(input.rawBody);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return { status: "invalid_payload" };
    }
    payload = parsed as Record<string, unknown>;
  } catch {
    return { status: "invalid_payload" };
  }

  const data =
    payload.data && typeof payload.data === "object" && !Array.isArray(payload.data)
      ? (payload.data as Record<string, unknown>)
      : {};
  const subDetails =
    data.subscription_details &&
    typeof data.subscription_details === "object" &&
    !Array.isArray(data.subscription_details)
      ? (data.subscription_details as Record<string, unknown>)
      : {};

  const eventType = pickString(payload.type) || pickString(payload.event_type);
  const providerSubscriptionId =
    pickString(subDetails.subscription_id) ||
    pickString(subDetails.cf_subscription_id) ||
    pickString(data.subscription_id);
  const providerStatus =
    pickString(subDetails.subscription_status) ||
    pickString(data.subscription_status);
  if (!eventType || !providerSubscriptionId || !providerStatus) {
    return { status: "invalid_payload" };
  }

  const providerEventId =
    pickString(input.idempotencyHeader) ||
    pickString(payload.id) ||
    pickString(data.event_id) ||
    crypto
      .createHash("sha256")
      .update(`${eventType}:${providerSubscriptionId}:${providerStatus}:${input.rawBody}`)
      .digest("hex");

  const payloadHash = crypto
    .createHash("sha256")
    .update(input.rawBody)
    .digest("hex");

  // Validate provider state and payment amount before writing any event row,
  // so malformed events never poison the deduplication table.
  const nextState = mapProviderStatusToState(providerStatus);
  if (!nextState) {
    return { status: "invalid_payload" };
  }

  const currency = pickString(data.payment_currency) || pickString(data.currency);
  if (currency && currency.toUpperCase() !== "INR") {
    return { status: "invalid_payload" };
  }
  const amountRaw = data.payment_amount ?? data.amount;
  const amountNumber = amountRaw === undefined || amountRaw === null ? NaN : Number(amountRaw);
  if (amountRaw !== undefined && amountRaw !== null) {
    if (!Number.isFinite(amountNumber) || amountNumber < 0) {
      return { status: "invalid_payload" };
    }
    if (!isAllowedWebhookAmountPaise(Math.round(amountNumber * 100))) {
      return { status: "invalid_payload" };
    }
  }

  const [sub] = await db
    .select()
    .from(paymentSubscriptions)
    .where(
      eq(paymentSubscriptions.providerSubscriptionId, providerSubscriptionId)
    )
    .limit(1);

  const currentState = sub
    ? mapProviderStatusToState(sub.status) || "pending"
    : null;
  let updatedState: SubscriptionState | null = null;
  if (currentState) {
    try {
      updatedState = applySubscriptionTransition(currentState, nextState);
    } catch {
      // Out-of-order / stale provider event: record and ignore without
      // mutating subscription state or re-granting entitlements.
    }
  }

  // Unique constraint on provider_event_id provides atomic deduplication.
  const inserted = await db
    .insert(paymentEvents)
    .values({
      providerEventId: providerEventId.slice(0, 200),
      eventType: eventType.slice(0, 100),
      providerSubscriptionId: providerSubscriptionId.slice(0, 120),
      payloadHash,
      status:
        !sub || updatedState === null ? "ignored" : "processed",
    })
    .onConflictDoNothing({ target: paymentEvents.providerEventId })
    .returning({ id: paymentEvents.id });

  if (inserted.length === 0) {
    return { status: "duplicate" };
  }
  const eventRowId = inserted[0].id;

  if (!sub) {
    return { status: "unknown_subscription" };
  }
  if (updatedState === null) {
    return { status: "stale_event" };
  }

  const now = new Date();
  await db
    .update(paymentSubscriptions)
    .set({
      status: updatedState,
      currentPeriodStart:
        updatedState === "active" ? now : sub.currentPeriodStart,
      currentPeriodEnd:
        updatedState === "active"
          ? new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000)
          : sub.currentPeriodEnd,
      updatedAt: now,
    })
    .where(eq(paymentSubscriptions.id, sub.id));

  const amountPaise = Number.isFinite(amountNumber)
    ? Math.round(amountNumber * 100)
    : sub.recurringAmountPaise;

  await db.insert(paymentLedger).values({
    subscriptionId: sub.id,
    providerPaymentId:
      pickString(data.payment_id) || pickString(data.authorization_reference),
    eventType: eventType.slice(0, 100),
    amountPaise: Math.max(0, amountPaise),
    currency: "INR",
    status: providerStatus.slice(0, 60),
    eventId: eventRowId,
  });

  const decision = entitlementDecisionForState(updatedState, eventType);
  if (decision === "grant") {
    // Active paid membership unlocks all currently published catalog courses.
    const published = await db
      .select({ id: courses.id })
      .from(courses)
      .where(eq(courses.isPublished, true));
    for (const course of published) {
      await grantVerifiedEnrollment({
        studentId: sub.studentId,
        courseId: course.id,
        source: ENTITLEMENT_SOURCE.VERIFIED_PAYMENT,
        grantedByEventId: eventRowId,
      });
    }
  } else if (decision === "revoke") {
    await db
      .update(enrollments)
      .set({ status: "revoked", revokedAt: now })
      .where(
        and(
          eq(enrollments.studentId, sub.studentId),
          eq(enrollments.source, ENTITLEMENT_SOURCE.VERIFIED_PAYMENT),
          eq(enrollments.status, "active")
        )
      );
  }

  return { status: "processed", state: updatedState, entitlement: decision };
}
