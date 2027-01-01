import React from "react";
import Link from "next/link";
import { LegalPageShell, LegalSection } from "@/components/LegalPageShell";

export default function RefundPage() {
  return (
    <LegalPageShell title="Refund Policy" subtitle="Draft — owner approval required">
      <LegalSection heading="No refund guarantee is published yet">
        <p>
          Refund eligibility, windows, and processing timelines are{" "}
          <strong>[REFUND CONDITIONS APPROVED BY OWNER]</strong> and have not
          been approved. No blanket refund guarantee is made on this website.
        </p>
      </LegalSection>
      <LegalSection heading="Proposed review process">
        <p>
          If a charge appears incorrect, duplicate, or unauthorized, contact{" "}
          <strong>[SUPPORT EMAIL]</strong> with your subscription reference and
          payment date. Requests will be assessed against the owner-approved
          policy and applicable payment-provider rules. Any approved refund is
          processed by Cashfree to the original payment instrument according to
          provider timelines.
        </p>
      </LegalSection>
      <LegalSection heading="₹1 authorization payment">
        <p>
          Whether the ₹1 mandate authorization fee is refunded automatically or
          retained as a trial fee is{" "}
          <strong>[₹1 REFUND OR TRIAL FEE DECISION APPROVED BY OWNER]</strong>.
          The final choice will be disclosed on the{" "}
          <Link href="/subscription" className="text-[#e6c687] underline">
            Subscription &amp; AutoPay
          </Link>{" "}
          page before activation.
        </p>
      </LegalSection>
    </LegalPageShell>
  );
}
