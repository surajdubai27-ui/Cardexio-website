import { describe, expect, it } from "vitest";
import crypto from "crypto";
import {
  applySubscriptionTransition,
  buildCreateSubscriptionPayload,
  CARDEXIO_MONTHLY_PLAN,
  entitlementDecisionForState,
  getAllowedPlan,
  getCashfreeEnvStatus,
  isAllowedWebhookAmountPaise,
  mapProviderStatusToState,
  verifyCashfreeWebhookSignature,
} from "@/lib/cashfree";

const SECRET = "sandbox-test-secret-not-a-real-key";

function sign(rawBody: string, timestamp: string, secret = SECRET): string {
  return crypto
    .createHmac("sha256", secret)
    .update(`${timestamp}${rawBody}`)
    .digest("base64");
}

describe("Cashfree plan and payload rules", () => {
  it("only allows the single validated plan with the proposed amounts", () => {
    expect(getAllowedPlan("UNKNOWN_PLAN")).toBeNull();
    const plan = getAllowedPlan(CARDEXIO_MONTHLY_PLAN.planCode);
    expect(plan?.authorizationAmountPaise).toBe(100);
    expect(plan?.recurringAmountPaise).toBe(9900);
    expect(plan?.firstDebitDelayDays).toBe(7);
  });

  it("builds a 2025-01-01 compatible PERIODIC payload with first charge 7 days later", () => {
    const firstChargeAt = new Date(
      Date.now() + 7 * 24 * 60 * 60 * 1000
    );
    const payload = buildCreateSubscriptionPayload({
      student: {
        id: 1,
        name: "Test Learner",
        email: "learner@example.com",
        phone: "+91 9876543210",
      },
      planCode: CARDEXIO_MONTHLY_PLAN.planCode,
      subscriptionId: "cdx_1_CARDEXIO_MONTHLY_99",
      firstChargeAt,
      returnUrl: "https://cardexio-website.vercel.app/learn",
    });
    expect(payload.plan_details.plan_type).toBe("PERIODIC");
    expect(payload.plan_details.plan_amount).toBe(99);
    expect(payload.plan_details.plan_interval_type).toBe("MONTH");
    expect(payload.authorization_details.authorization_amount).toBe(1);
    expect(payload.subscription_first_charge_time).toMatch(/\+05:30$/);
    expect(payload.subscription_expiry_time).toMatch(/\+05:30$/);
    expect("plan_max_cycles" in payload.plan_details).toBe(false);
    expect(payload.customer_details.customer_phone).toBe("9876543210");
    expect(isAllowedWebhookAmountPaise(100)).toBe(true);
    expect(isAllowedWebhookAmountPaise(9900)).toBe(true);
    expect(isAllowedWebhookAmountPaise(0)).toBe(true);
    expect(isAllowedWebhookAmountPaise(50000)).toBe(false);
  });

  it("rejects unknown plans, missing phone, bad return URL, and wrong first debit timing", () => {
    const base = {
      student: { id: 1, name: "Test", email: "t@example.com", phone: "9876543210" },
      planCode: CARDEXIO_MONTHLY_PLAN.planCode,
      subscriptionId: "cdx_1_CARDEXIO_MONTHLY_99",
      firstChargeAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      returnUrl: "https://example.com/learn",
    };
    expect(() => buildCreateSubscriptionPayload({ ...base, planCode: "OTHER" })).toThrow();
    expect(() =>
      buildCreateSubscriptionPayload({
        ...base,
        student: { ...base.student, phone: null },
      })
    ).toThrow();
    expect(() =>
      buildCreateSubscriptionPayload({ ...base, returnUrl: "http://insecure.example" })
    ).toThrow();
    expect(() =>
      buildCreateSubscriptionPayload({
        ...base,
        firstChargeAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      })
    ).toThrow();
  });

  it("keeps payments disabled by default and blocks production", () => {
    const before = { ...process.env };
    try {
      delete process.env.CASHFREE_ENABLED;
      delete process.env.CASHFREE_ENV;
      expect(getCashfreeEnvStatus().enabled).toBe(false);
      process.env.CASHFREE_ENV = "production";
      process.env.CASHFREE_ENABLED = "true";
      expect(getCashfreeEnvStatus().enabled).toBe(false);
    } finally {
      process.env = before;
    }
  });
});

describe("webhook signature verification", () => {
  it("accepts a valid raw-body HMAC and rejects tampering, wrong secret, or stale timestamps", () => {
    const rawBody = '{"type":"SUBSCRIPTION_STATUS_CHANGED","data":{}}';
    const timestamp = String(Date.now());
    expect(
      verifyCashfreeWebhookSignature({
        rawBody,
        timestamp,
        signature: sign(rawBody, timestamp),
        secret: SECRET,
      })
    ).toBe(true);
    expect(
      verifyCashfreeWebhookSignature({
        rawBody: `${rawBody} `,
        timestamp,
        signature: sign(rawBody, timestamp),
        secret: SECRET,
      })
    ).toBe(false);
    expect(
      verifyCashfreeWebhookSignature({
        rawBody,
        timestamp,
        signature: sign(rawBody, timestamp, "wrong-secret"),
        secret: SECRET,
      })
    ).toBe(false);
    expect(
      verifyCashfreeWebhookSignature({
        rawBody,
        timestamp: String(Date.now() - 10 * 60 * 1000),
        signature: sign(rawBody, String(Date.now() - 10 * 60 * 1000)),
        secret: SECRET,
      })
    ).toBe(false);
  });
});

describe("subscription state machine and entitlement decisions", () => {
  it("maps provider statuses and enforces legal transitions", () => {
    expect(mapProviderStatusToState("ACTIVE")).toBe("active");
    expect(mapProviderStatusToState("CUSTOMER_CANCELLED")).toBe("cancelled");
    expect(mapProviderStatusToState("ON_HOLD")).toBe("on_hold");
    expect(mapProviderStatusToState("UNKNOWN")).toBeNull();
    expect(applySubscriptionTransition("pending", "active")).toBe("active");
    expect(applySubscriptionTransition("active", "on_hold")).toBe("on_hold");
    expect(() => applySubscriptionTransition("cancelled", "active")).toThrow();
    expect(() => applySubscriptionTransition("expired", "active")).toThrow();
  });

  it("grants only on active verified state, revokes on cancelled/expired", () => {
    expect(entitlementDecisionForState("active", "SUBSCRIPTION_STATUS_CHANGED")).toBe("grant");
    expect(entitlementDecisionForState("cancelled", "SUBSCRIPTION_STATUS_CHANGED")).toBe("revoke");
    expect(entitlementDecisionForState("expired", "SUBSCRIPTION_STATUS_CHANGED")).toBe("revoke");
    expect(entitlementDecisionForState("pending", "SUBSCRIPTION_STATUS_CHANGED")).toBe("keep");
  });
});
