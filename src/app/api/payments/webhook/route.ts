import { NextRequest } from "next/server";
import { processVerifiedCashfreeWebhook } from "@/lib/payment-events";
import { noStoreJson } from "@/lib/request-security";

export const dynamic = "force-dynamic";

/**
 * Cashfree Subscriptions webhook endpoint.
 * Signature is verified against the RAW request body before any DB access.
 * Not same-origin guarded because Cashfree servers call this endpoint.
 */
export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const outcome = await processVerifiedCashfreeWebhook({
      rawBody,
      signature: req.headers.get("x-webhook-signature"),
      timestamp: req.headers.get("x-webhook-timestamp"),
      idempotencyHeader: req.headers.get("x-idempotency-header"),
    });

    switch (outcome.status) {
      case "disabled":
        return noStoreJson(
          { error: "Cashfree webhook processing is not enabled." },
          503
        );
      case "invalid_signature":
        return noStoreJson({ error: "Invalid webhook signature." }, 401);
      case "invalid_payload":
        return noStoreJson({ error: "Invalid webhook payload." }, 400);
      case "processed":
      case "duplicate":
      case "unknown_subscription":
      case "illegal_transition":
        // 200 prevents unnecessary provider retries for recorded/ignored events.
        return noStoreJson({ ok: true, outcome: outcome.status });
    }
  } catch {
    console.error("Webhook processing error");
    return noStoreJson({ error: "Unable to process webhook." }, 500);
  }
}
