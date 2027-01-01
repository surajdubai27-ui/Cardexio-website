import React from "react";
import Link from "next/link";
import { LegalPageShell, LegalSection } from "@/components/LegalPageShell";

export default function SubscriptionPage() {
  return (
    <LegalPageShell
      title="Subscription & AutoPay Disclosure"
      subtitle="Proposed model — NOT ACTIVE — adult account-holder approval required"
    >
      <LegalSection heading="Status of payments on this website">
        <p>
          <strong>Payments and AutoPay are currently DISABLED.</strong> No live
          Cashfree transaction, mandate, or customer charge has been activated.
          The schedule below describes the proposed model verified as supported
          by Cashfree&apos;s current Subscriptions API (version 2025-01-01),
          subject to adult account-holder approval and sandbox testing.
        </p>
      </LegalSection>
      <LegalSection heading="Proposed charges, timing, and frequency">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>₹1 initial authorization payment:</strong> charged at
            mandate setup to authorize the recurring mandate. Refund treatment
            (<strong>[₹1 REFUND OR TRIAL FEE DECISION APPROVED BY OWNER]</strong>)
            must be confirmed before activation.
          </li>
          <li>
            <strong>₹99 first recurring debit:</strong> scheduled approximately
            7 days after authorization via Cashfree&apos;s{" "}
            <code>subscription_first_charge_time</code>. Exact date and time are
            shown before you authorize.
          </li>
          <li>
            <strong>₹99 monthly recurring debit:</strong> every month thereafter
            until cancelled or expired (PERIODIC plan, MONTH interval 1).
          </li>
          <li>
            <strong>Mandate and pre-debit notice:</strong> created only after you
            approve it in your UPI app; Cashfree sends a pre-debit notification
            at least 24 hours before each debit.
          </li>
        </ul>
      </LegalSection>
      <LegalSection heading="When course access starts and stops">
        <p>
          Paid course access is granted only after the website receives and
          verifies a signed Cashfree webhook confirming an active mandate or
          successful payment. A browser redirect or query parameter never
          unlocks courses. Access stops when the subscription is cancelled,
          expired, or revoked after failed recurring payment, subject to{" "}
          <strong>[ACCESS GRACE PERIOD APPROVED BY OWNER]</strong>.
        </p>
      </LegalSection>
      <LegalSection heading="Failed payments and cancellation">
        <p>
          If a recurring debit fails, the provider may retry according to its
          rules and the subscription may move ON_HOLD or FAILED; access is
          revoked according to the state policy documented in the administration
          guide. You may cancel through your UPI app (pause/revoke mandate) or
          by contacting <strong>[SUPPORT EMAIL]</strong>. See our{" "}
          <Link href="/cancellation" className="text-[#e6c687] underline">
            Cancellation Policy
          </Link>{" "}
          and{" "}
          <Link href="/refund" className="text-[#e6c687] underline">
            Refund Policy
          </Link>
          .
        </p>
      </LegalSection>
      <LegalSection heading="Merchant details">
        <p>
          Merchant legal name: <strong>[LEGAL BUSINESS NAME]</strong> · Account
          holder: <strong>[ADULT ACCOUNT HOLDER NAME]</strong> · Support:{" "}
          <strong>[SUPPORT EMAIL]</strong> · Address:{" "}
          <strong>[BUSINESS ADDRESS]</strong> · GSTIN/registration:{" "}
          <strong>[NOT REGISTERED / APPROVED DETAIL PENDING]</strong>.
        </p>
      </LegalSection>
    </LegalPageShell>
  );
}
