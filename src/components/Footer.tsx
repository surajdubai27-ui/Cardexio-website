import React from "react";
import Link from "next/link";
import { Download } from "lucide-react";
import { BrandMark } from "./BrandMark";
import type { PublicSiteSettings } from "@/lib/site-data";

interface FooterProps {
  settings: PublicSiteSettings;
}

export function Footer({ settings }: FooterProps) {
  const whatsappDigits = settings.supportWhatsapp
    ? settings.supportWhatsapp.replace(/[^0-9]/g, "")
    : "";
  return (
    <footer className="border-t border-white/10 bg-[#050507] pt-14 pb-28 lg:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <BrandMark name={settings.brandName} />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#9e94b8]">
              Official website for the CARDEXIO Android learning academy.
              Download the APK directly from MediaFire and complete course
              enrollment or code redemption inside the app.
            </p>
            <a
              href={settings.apkDownloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-ghost mt-6 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em]"
            >
              <Download className="h-3.5 w-3.5 text-[#e6c687]" />
              Download APK (MediaFire)
            </a>
            {(settings.supportEmail || whatsappDigits) && (
              <div className="mt-5 space-y-2 text-sm text-[#b9aed4]">
                {settings.supportEmail && (
                  <p>
                    Support:{" "}
                    <a
                      href={`mailto:${settings.supportEmail}`}
                      className="text-[#e6c687] underline underline-offset-4 hover:text-white"
                    >
                      {settings.supportEmail}
                    </a>
                  </p>
                )}
                {whatsappDigits && (
                  <p>
                    WhatsApp:{" "}
                    <a
                      href={`https://wa.me/${whatsappDigits}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#e6c687] underline underline-offset-4 hover:text-white"
                    >
                      {settings.supportWhatsapp}
                    </a>
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e6c687]">
              Navigation
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm text-[#b9aed4]">
              <li>
                <Link href="/#home" className="inline-flex min-h-[44px] items-center hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/#features" className="inline-flex min-h-[44px] items-center hover:text-white">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/#courses" className="inline-flex min-h-[44px] items-center hover:text-white">
                  Courses
                </Link>
              </li>
              <li>
                <Link href="/#offer" className="inline-flex min-h-[44px] items-center hover:text-white">
                  Exclusive Offer
                </Link>
              </li>
              <li>
                <Link href="/#about" className="inline-flex min-h-[44px] items-center hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="inline-flex min-h-[44px] items-center hover:text-white">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/#download" className="inline-flex min-h-[44px] items-center hover:text-white">
                  Download App
                </Link>
              </li>
              <li>
                <Link href="/#support" className="inline-flex min-h-[44px] items-center hover:text-white">
                  Support
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e6c687]">
              Transparency &amp; Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#b9aed4]">
              <li>
                <Link href="/learn" className="inline-flex min-h-[44px] items-center hover:text-white">
                  Student Portal
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="inline-flex min-h-[44px] items-center hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="inline-flex min-h-[44px] items-center hover:text-white">
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link href="/subscription" className="inline-flex min-h-[44px] items-center hover:text-white">
                  Subscription &amp; AutoPay
                </Link>
              </li>
              <li>
                <Link href="/refund" className="inline-flex min-h-[44px] items-center hover:text-white">
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/cancellation" className="inline-flex min-h-[44px] items-center hover:text-white">
                  Cancellation Policy
                </Link>
              </li>
              <li>
                <Link href="/support" className="inline-flex min-h-[44px] items-center hover:text-white">
                  Contact &amp; Support
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="text-[#8e82a9] hover:text-[#e6c687]"
                >
                  Admin Portal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-center text-xs text-[#857a9e] sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} {settings.brandName}. All rights reserved.</p>
          <p>
            APK downloads open externally on MediaFire. In-app redemption is
            verified solely by the CARDEXIO Android backend.
          </p>
        </div>
      </div>
    </footer>
  );
}
