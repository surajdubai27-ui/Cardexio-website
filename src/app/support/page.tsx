import React from "react";
import Link from "next/link";
import { LegalPageShell, LegalSection } from "@/components/LegalPageShell";
import { getPublicSiteData } from "@/lib/site-data";

export const dynamic = "force-dynamic";

/**
 * Support page reads the same admin-configured settings as the homepage
 * (src/lib/site-data.ts). When the adult owner has approved and entered a
 * monitored email/WhatsApp in Admin settings, real tap-to-contact links are
 * shown. Until then the explicit placeholders remain — no contact detail is
 * ever invented here.
 */
export default async function SupportPage() {
  const { settings } = await getPublicSiteData();
  const whatsappDigits = settings.supportWhatsapp
    ? settings.supportWhatsapp.replace(/[^0-9]/g, "")
    : "";
  const hasDirectChannels = Boolean(settings.supportEmail || whatsappDigits);

  return (
    <LegalPageShell title="Contact & Support" subtitle="Draft — owner approval required; contact details pending verification">
      <LegalSection heading="Official support channels">
        {hasDirectChannels ? (
          <p>
            Reach the CARDEXIO team directly through the verified channels
            below:
          </p>
        ) : (
          <p>
            Direct support channels are not configured yet. Verified details
            will appear here:
          </p>
        )}
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Email:{" "}
            {settings.supportEmail ? (
              <a href={`mailto:${settings.supportEmail}`} className="text-[#e6c687] underline">
                <strong>{settings.supportEmail}</strong>
              </a>
            ) : (
              <strong>[SUPPORT EMAIL]</strong>
            )}
          </li>
          <li>
            WhatsApp / phone:{" "}
            {whatsappDigits ? (
              <a
                href={`https://wa.me/${whatsappDigits}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#e6c687] underline"
              >
                <strong>{settings.supportWhatsapp}</strong>
              </a>
            ) : (
              <strong>[SUPPORT PHONE]</strong>
            )}
          </li>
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
