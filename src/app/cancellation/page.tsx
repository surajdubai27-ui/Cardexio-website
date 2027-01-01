import React from "react";
import Link from "next/link";
import { LegalPageShell, LegalSection } from "@/components/LegalPageShell";

export default function CancellationPage() {
  return (
    <LegalPageShell title="Cancellation Policy" subtitle="Draft — owner approval required">
      <LegalSection heading="How to cancel an AutoPay mandate">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Open your UPI app, locate the active CARDEXIO mandate / autopay
            collection request, and choose <strong>Pause</strong> or{" "}
            <strong>Revoke</strong>; or
          </li>
          <li>
            Contact <strong>[SUPPORT EMAIL]</strong> with your registered email
            and subscription reference so the mandate can be cancelled through
            the approved server-side flow.
          </li>
        </ul>
      </LegalSection>
      <LegalSection heading="Effect on access and future debits">
        <p>
          Cancelling stops future scheduled debits once processed by the bank or
          payment provider. Course access associated with a verified-payment
          enrollment ends when the paid period expires or when the subscription
          reaches a cancelled/expired state, subject to{" "}
          <strong>[ACCESS GRACE PERIOD APPROVED BY OWNER]</strong>. Mandates
          cancelled after a debit has already been initiated are handled under
          the owner-approved refund policy.
        </p>
      </LegalSection>
      <LegalSection heading="Current status">
        <p>
          AutoPay is not active yet. This page describes the intended process
          and requires adult account-holder approval before payments launch.
        </p>
      </LegalSection>
    </LegalPageShell>
  );
}
