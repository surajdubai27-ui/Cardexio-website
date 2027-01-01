import React from "react";
import { LegalPageShell, LegalSection } from "@/components/LegalPageShell";

export default function PrivacyPage() {
  return (
    <LegalPageShell title="Privacy Policy" subtitle="Draft — reflect actual website implementation">
      <LegalSection heading="1. Who is responsible">
        <p>
          The Data Controller for this website is <strong>[LEGAL BUSINESS NAME]</strong>{" "}
          (adult account holder: <strong>[ADULT ACCOUNT HOLDER NAME]</strong>),
          contactable at <strong>[SUPPORT EMAIL]</strong>,{" "}
          <strong>[BUSINESS ADDRESS]</strong>. These details are placeholders
          until confirmed by the adult account holder.
        </p>
      </LegalSection>
      <LegalSection heading="2. Information this website collects">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong>Support inquiries:</strong> name, email or WhatsApp contact,
            subject, and message submitted voluntarily through the support form.
          </li>
          <li>
            <strong>Student accounts:</strong> name, email, optional mobile
            number (needed to create a UPI AutoPay mandate if enabled), salted
            scrypt password hash, and server-verified enrollment records.
          </li>
          <li>
            <strong>Admin accounts:</strong> admin email, name, salted scrypt
            password hash, hashed session tokens, and audit log entries
            (including a pseudonymous daily-hashed IP address).
          </li>
          <li>
            <strong>Payment metadata (only if Cashfree is activated):</strong>{" "}
            provider subscription IDs, event IDs, amounts, timestamps, and
            statuses. This website never stores card numbers, UPI PINs, or bank
            credentials.
          </li>
        </ul>
      </LegalSection>
      <LegalSection heading="3. Why we use it and who processes it">
        <p>
          Data is used to answer support requests, authenticate accounts,
          enforce course entitlements, prevent abuse through rate limiting, and
          maintain security audit logs. We do not sell personal information or
          use invasive advertising trackers, session replay, or hidden
          microphone/camera collection.
        </p>
        <p>
          Service processors may include the website hosting provider (Vercel),
          the PostgreSQL database host, the external APK mirror (MediaFire),
          and — only if activated with adult approval — Cashfree Payments for
          subscription mandate and payment processing. Processor names and
          policies must be reviewed by the owner before launch.
        </p>
      </LegalSection>
      <LegalSection heading="4. Cookies and retention">
        <p>
          Essential HttpOnly, SameSite=Lax session cookies are used only for
          authenticated admin and student sessions and expire after 7 days.
          Support inquiries and audit logs are retained until{" "}
          <strong>[DATA RETENTION PERIOD APPROVED BY OWNER]</strong>. We do not
          claim deletion timelines that are not technically implemented.
        </p>
      </LegalSection>
      <LegalSection heading="5. Your rights and contact">
        <p>
          To request access, correction, or deletion of information you
          submitted, contact <strong>[SUPPORT EMAIL]</strong>. Verification of
          identity may be required. Jurisdiction-specific statutory rights are{" "}
          <strong>[LEGAL JURISDICTION AND RIGHTS APPROVED BY OWNER]</strong>.
        </p>
      </LegalSection>
    </LegalPageShell>
  );
}
