import React from "react";
import { LegalPageShell, LegalSection } from "@/components/LegalPageShell";

export default function TermsPage() {
  return (
    <LegalPageShell title="Terms of Use" subtitle="Draft — owner approval required">
      <LegalSection heading="1. Operator and scope">
        <p>
          These terms apply to the CARDEXIO website operated by{" "}
          <strong>[LEGAL BUSINESS NAME]</strong>,{" "}
          <strong>[BUSINESS ADDRESS]</strong>, contact{" "}
          <strong>[SUPPORT EMAIL]</strong>. No formal business registration,
          GSTIN, or registration number is claimed in this draft.
        </p>
      </LegalSection>
      <LegalSection heading="2. Promotional offers and redeem codes">
        <p>
          Promotional redeem codes shown on this site are informational and
          subject to availability, expiry, and limits enforced inside the
          CARDEXIO Android application backend. The website does not
          independently validate or unlock codes.
        </p>
      </LegalSection>
      <LegalSection heading="3. APK installation outside Google Play">
        <p>
          CARDEXIO is distributed via an external MediaFire mirror. Only
          download from the exact official URL published here. Android may
          request permission to install from an unknown source; review the file
          and source before approving.
        </p>
      </LegalSection>
      <LegalSection heading="4. Educational content and no guarantees">
        <p>
          CARDEXIO provides educational tools and courses without guaranteeing
          employment, income, certification, or specific results. Course
          availability and pricing must be verified by the owner before being
          published.
        </p>
      </LegalSection>
      <LegalSection heading="5. Accounts and acceptable use">
        <p>
          Student accounts are for personal learning only. Do not share
          credentials, attempt to bypass server-side entitlement checks, or
          abuse rate-limited endpoints. Access may be suspended for violations
          or unpaid recurring mandates.
        </p>
      </LegalSection>
      <LegalSection heading="6. Governing terms">
        <p>
          Governing law and dispute resolution:{" "}
          <strong>[LEGAL JURISDICTION APPROVED BY OWNER]</strong>.
        </p>
      </LegalSection>
    </LegalPageShell>
  );
}
