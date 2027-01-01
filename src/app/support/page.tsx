import React from "react";
import Link from "next/link";
import { LegalPageShell, LegalSection } from "@/components/LegalPageShell";

export default function SupportPage() {
  return (
    <LegalPageShell title="Contact & Support" subtitle="Draft — owner approval required; contact details pending verification">
      <LegalSection heading="Official support channels">
        <p>
          Direct support channels are not configured yet. Verified details will
          appear here:
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Email: <strong>[SUPPORT EMAIL]</strong></li>
          <li>WhatsApp / phone: <strong>[SUPPORT PHONE]</strong></li>
          <li>
            Operator: <strong>[LEGAL BUSINESS NAME]</strong>,{" "}
            <strong>[BUSINESS ADDRESS]</strong>
          </li>
        </ul>
      </LegalSection>
      <LegalSection heading="In-app support form">
        <p>
          You can submit a support inquiry on the{" "}
          <Link href="/#support" className="text-[#e6c687] underline">
            home page support section
          </Link>
          . Your name, contact, subject, and message are stored in the website
          database for the operator to review. Do not include passwords, UPI
          PINs, OTPs, or card details in a support message.
        </p>
      </LegalSection>
      <LegalSection heading="Student portal">
        <p>
          Enrolled learners can sign in at{" "}
          <Link href="/learn" className="text-[#e6c687] underline">
            /learn
          </Link>{" "}
          to view verified course access and subscription status.
        </p>
      </LegalSection>
    </LegalPageShell>
  );
}
