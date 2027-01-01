import crypto from "crypto";

/**
 * Cashfree Subscriptions (API version 2025-01-01) server-side readiness layer.
 *
 * References verified during this run:
 * - Create Subscription: POST /pg/subscriptions (x-api-version: 2025-01-01)
 * - Webhook HMAC: Base64(HMAC-SHA256(x-webhook-timestamp + rawBody, secret))
 * - Subscription webhooks are configured separately under developers > webhooks
 *   > Subscriptions tab. Cashfree sends PDNs at least 24h before each debit.
 *
 * NOTHING here creates a real mandate unless explicitly enabled in a sandbox
 * environment with adult account-holder-approved credentials.
 */

export const CASHFREE_API_VERSION = "2025-01-01";
export const CASHFREE_WEBHOOK_MAX_AGE_MS = 5 * 60 * 1000;

export interface CashfreePlan {
  planCode: string;
  authorizationAmountPaise: number;
  recurringAmountPaise: number;
  currency: "INR";
  intervalType: "MONTH";
  intervals: number;
  firstDebitDelayDays: number;
  authorizationAmountRefund: boolean;
  paymentMethods: string[];
}

/**
 * Proposed commercial model. `authorizationAmountRefund: false` keeps the ₹1
 * as an authorization/trial fee; the adult account holder must approve this
 * choice (or request `true` for automatic refund) before sandbox testing.
 */
export const CARDEXIO_MONTHLY_PLAN: CashfreePlan = {
  planCode: "CARDEXIO_MONTHLY_99",
  authorizationAmountPaise: 100,
  recurringAmountPaise: 9900,
  currency: "INR",
  intervalType: "MONTH",
  intervals: 1,
  firstDebitDelayDays: 7,
  authorizationAmountRefund: false,
  paymentMethods: ["upi"],
};

export class CashfreeDisabledError extends Error {
  constructor(reason: string) {
    super(reason);
    this.name = "CashfreeDisabledError";
  }
}

export interface CashfreeEnvStatus {
  enabled: boolean;
  environment: "sandbox" | "production" | "unconfigured";
  reason?: string;
}

export function getCashfreeEnvStatus(): CashfreeEnvStatus {
  const env = process.env.CASHFREE_ENV;
  const enabled = process.env.CASHFREE_ENABLED === "true";
  const hasKeys = Boolean(
    process.env.CASHFREE_APP_ID &&
      process.env.CASHFREE_SECRET_KEY &&
      process.env.CASHFREE_WEBHOOK_SECRET
  );

  if (env === "production") {
    return {
      enabled: false,
      environment: "production",
      reason:
        "Production Cashfree activation is blocked pending adult account-holder approval and separate deployment authorization.",
    };
  }
  if (!enabled) {
    return {
      enabled: false,
      environment: env === "sandbox" ? "sandbox" : "unconfigured",
      reason: "Cashfree is disabled by default (CASHFREE_ENABLED is not true).",
    };
  }
  if (env !== "sandbox") {
    return {
      enabled: false,
      environment: "unconfigured",
      reason: "CASHFREE_ENV must be explicitly set to sandbox for testing.",
    };
  }
  if (!hasKeys) {
    return {
      enabled: false,
      environment: "sandbox",
      reason: "Sandbox Cashfree credentials are not configured.",
    };
  }
  return { enabled: true, environment: "sandbox" };
}

export function getAllowedPlan(planCode: string): CashfreePlan | null {
  return planCode === CARDEXIO_MONTHLY_PLAN.planCode
    ? CARDEXIO_MONTHLY_PLAN
    : null;
}

export interface CreateSubscriptionInput {
  student: { id: number; name: string; email: string; phone: string | null };
  planCode: string;
  subscriptionId: string;
  firstChargeAt: Date;
  returnUrl: string;
}

export interface CashfreeCreateSubscriptionPayload {
  subscription_id: string;
  customer_details: {
    customer_name: string;
    customer_email: string;
    customer_phone: string;
  };
  plan_details: {
    plan_name: string;
    plan_type: "PERIODIC";
    plan_amount: number;
    plan_max_amount: number;
    plan_intervals: number;
    plan_currency: "INR";
    plan_interval_type: "MONTH";
    plan_note: string;
  };
  authorization_details: {
    authorization_amount: number;
    authorization_amount_refund: boolean;
    payment_methods: string[];
  };
  subscription_meta: {
    return_url: string;
    notification_channel: string[];
  };
  subscription_first_charge_time: string;
  subscription_expiry_time: string;
}

/** Strict allowlist for amounts observed in signed payment events (paise). */
export function isAllowedWebhookAmountPaise(amountPaise: number): boolean {
  return (
    amountPaise === 0 ||
    amountPaise === CARDEXIO_MONTHLY_PLAN.authorizationAmountPaise ||
    amountPaise === CARDEXIO_MONTHLY_PLAN.recurringAmountPaise
  );
}

/** Strict server-side payload builder; rejects unknown plans and bad inputs. */
export function buildCreateSubscriptionPayload(
  input: CreateSubscriptionInput
): CashfreeCreateSubscriptionPayload {
  const plan = getAllowedPlan(input.planCode);
  if (!plan) throw new Error("Unsupported plan.");
  if (!/^[A-Za-z0-9_-]{4,64}$/.test(input.subscriptionId)) {
    throw new Error("Invalid subscription ID.");
  }
  const rawPhone = input.student.phone || "";
  const phone = rawPhone.replace(/[\s\-()]/g, "").replace(/^\+?91/, "");
  // UPI AutoPay in INR requires an Indian 10-digit mobile number.
  if (!/^[6-9]\d{9}$/.test(phone)) {
    throw new Error("A valid 10-digit Indian mobile number is required for UPI AutoPay.");
  }
  if (!/^https:\/\//.test(input.returnUrl)) {
    throw new Error("Return URL must use HTTPS.");
  }
  const expectedFirstCharge = new Date(
    Date.now() + plan.firstDebitDelayDays * 24 * 60 * 60 * 1000
  );
  const requested = input.firstChargeAt.getTime();
  const toleranceMs = 60 * 60 * 1000;
  if (
    Math.abs(requested - expectedFirstCharge.getTime()) > toleranceMs
  ) {
    throw new Error(
      `First recurring debit must be scheduled ~${plan.firstDebitDelayDays} days after authorization.`
    );
  }

  // Cashfree stores IST timestamps; ISO 8601 with +05:30 is accepted.
  const formatIst = (date: Date): string => {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    })
      .formatToParts(date)
      .reduce<Record<string, string>>((acc, part) => {
        acc[part.type] = part.value;
        return acc;
      }, {});
    return `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}:${parts.second}+05:30`;
  };

  // Per Cashfree docs, omitting plan_max_cycles keeps the mandate active until
  // expiry or cancellation; subscription_expiry_time bounds its lifetime.
  const expiry = new Date();
  expiry.setFullYear(expiry.getFullYear() + 10);

  return {
    subscription_id: input.subscriptionId,
    customer_details: {
      customer_name: input.student.name.slice(0, 100),
      customer_email: input.student.email.slice(0, 120),
      customer_phone: phone,
    },
    plan_details: {
      plan_name: "CARDEXIO Monthly Membership",
      plan_type: "PERIODIC",
      plan_amount: plan.recurringAmountPaise / 100,
      plan_max_amount: plan.recurringAmountPaise / 100,
      plan_intervals: plan.intervals,
      plan_currency: plan.currency,
      plan_interval_type: plan.intervalType,
      plan_note: "₹1 authorization, ₹99 first debit after 7 days, ₹99 monthly",
    },
    authorization_details: {
      authorization_amount: plan.authorizationAmountPaise / 100,
      authorization_amount_refund: plan.authorizationAmountRefund,
      payment_methods: plan.paymentMethods,
    },
    subscription_meta: {
      return_url: input.returnUrl,
      notification_channel: ["EMAIL", "SMS"],
    },
    subscription_first_charge_time: formatIst(input.firstChargeAt),
    subscription_expiry_time: formatIst(expiry),
  };
}

/** Verifies official Cashfree HMAC-SHA256 webhook signature over the RAW body. */
export function verifyCashfreeWebhookSignature(params: {
  rawBody: string;
  timestamp: string;
  signature: string;
  secret: string;
  now?: number;
}): boolean {
  const { rawBody, timestamp, signature, secret, now = Date.now() } = params;
  if (!timestamp || !signature || !secret) return false;
  const ts = Number(timestamp);
  if (!Number.isFinite(ts) || Math.abs(now - ts) > CASHFREE_WEBHOOK_MAX_AGE_MS) {
    return false;
  }
  const expected = crypto
    .createHmac("sha256", secret)
    .update(`${timestamp}${rawBody}`)
    .digest("base64");
  const a = Buffer.from(expected, "utf8");
  const b = Buffer.from(signature, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export const SUBSCRIPTION_STATES = [
  "pending",
  "authorized",
  "active",
  "on_hold",
  "failed",
  "cancelled",
  "expired",
] as const;

export type SubscriptionState = (typeof SUBSCRIPTION_STATES)[number];

const ALLOWED_TRANSITIONS: Record<SubscriptionState, SubscriptionState[]> = {
  pending: ["pending", "authorized", "active", "failed", "cancelled", "expired"],
  authorized: ["authorized", "active", "failed", "on_hold", "cancelled", "expired"],
  active: ["active", "on_hold", "failed", "cancelled", "expired"],
  on_hold: ["on_hold", "active", "cancelled", "expired"],
  failed: ["failed", "cancelled", "expired"],
  cancelled: [],
  expired: [],
};

export function mapProviderStatusToState(
  providerStatus: string | null | undefined
): SubscriptionState | null {
  switch ((providerStatus || "").toUpperCase()) {
    case "INITIALIZED":
      return "pending";
    case "BANK_APPROVAL_PENDING":
      return "authorized";
    case "ACTIVE":
      return "active";
    case "ON_HOLD":
    case "CUSTOMER_PAUSED":
      return "on_hold";
    case "FAILED":
      return "failed";
    case "CANCELLED":
    case "CUSTOMER_CANCELLED":
      return "cancelled";
    case "EXPIRED":
    case "LINK_EXPIRED":
    case "CARD_EXPIRED":
      return "expired";
    default:
      return null;
  }
}

export function applySubscriptionTransition(
  current: SubscriptionState,
  next: SubscriptionState
): SubscriptionState {
  if (current === next) return current;
  if (!ALLOWED_TRANSITIONS[current].includes(next)) {
    throw new Error(`Illegal subscription transition: ${current} -> ${next}`);
  }
  return next;
}

export type EntitlementDecision = "grant" | "revoke" | "keep";

/** Determines entitlement outcome only from verified webhook state. */
export function entitlementDecisionForState(
  next: SubscriptionState,
  eventType: string
): EntitlementDecision {
  if (next === "active") return "grant";
  if (next === "cancelled" || next === "expired") return "revoke";
  if (
    next === "failed" &&
    eventType.toUpperCase().includes("SUBSCRIPTION_STATUS_CHANGED")
  ) {
    return "revoke";
  }
  return "keep";
}

/** Creates a sandbox subscription via Cashfree only when explicitly enabled. */
export async function createSandboxSubscription(
  payload: CashfreeCreateSubscriptionPayload
): Promise<{ subscriptionId: string; sessionId: string; status: string }> {
  const status = getCashfreeEnvStatus();
  if (!status.enabled) {
    throw new CashfreeDisabledError(status.reason || "Cashfree is disabled.");
  }
  const base = "https://sandbox.cashfree.com";
  const res = await fetch(`${base}/pg/subscriptions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-version": CASHFREE_API_VERSION,
      "x-client-id": process.env.CASHFREE_APP_ID || "",
      "x-client-secret": process.env.CASHFREE_SECRET_KEY || "",
    },
    body: JSON.stringify(payload),
    cache: "no-store",
  });
  const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  if (!res.ok) {
    console.error("Cashfree sandbox subscription creation failed", {
      statusCode: res.status,
    });
    throw new Error("Payment provider rejected the subscription request.");
  }
  return {
    subscriptionId: String(data.subscription_id || payload.subscription_id),
    sessionId: String(data.subscription_session_id || ""),
    status: String(data.subscription_status || "INITIALIZED"),
  };
}
