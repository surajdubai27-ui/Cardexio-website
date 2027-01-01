import React from "react";
import Link from "next/link";
import { ArrowLeft, AlertTriangle } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";

interface LegalPageShellProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

/** Shared shell for all draft legal/trust pages. */
export function LegalPageShell({ title, subtitle, children }: LegalPageShellProps) {
  return (
    <div className="min-h-screen bg-[#050507] text-[#f5f3ff]">
      <header className="border-b border-white/10 bg-[#050507]/90">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4 sm:px-6">
          <Link href="/">
            <BrandMark />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-[#c6bddc] hover:text-[#e6c687]"
          >
            <ArrowLeft className="h-4 w-4" />
            Home
          </Link>
        </div>
      </header>
      <main id="main-content" className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <div
          role="note"
          className="mb-8 flex items-start gap-3 rounded-2xl border border-amber-400/40 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-100"
        >
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
          <div>
            <strong>DRAFT / OWNER APPROVAL REQUIRED.</strong> This page is an
            engineering draft, not legal advice or verified legal compliance.
            The adult legal account holder, [LEGAL BUSINESS NAME] / [ADULT
            ACCOUNT HOLDER NAME], must review and approve every fact, amount,
            contact detail, and declaration before publication or payment
            activation.
          </div>
        </div>

        <h1 className="font-display text-3xl font-semibold gold-text-gradient">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-3 text-xs uppercase tracking-[0.14em] text-[#9e94b8]">
            {subtitle}
          </p>
        )}

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#c6bddc]">
          {children}
        </div>

        <nav
          aria-label="Legal documents"
          className="mt-10 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/10 pt-6 text-xs text-[#b9aed4]"
        >
          <Link href="/privacy" className="hover:text-[#e6c687]">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-[#e6c687]">Terms of Use</Link>
          <Link href="/subscription" className="hover:text-[#e6c687]">Subscription &amp; AutoPay</Link>
          <Link href="/refund" className="hover:text-[#e6c687]">Refund Policy</Link>
          <Link href="/cancellation" className="hover:text-[#e6c687]">Cancellation Policy</Link>
          <Link href="/support" className="hover:text-[#e6c687]">Contact &amp; Support</Link>
        </nav>
      </main>
    </div>
  );
}

export function LegalSection({
  heading,
  children,
}: {
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <section className="glass-panel rounded-2xl p-6">
      <h2 className="font-display text-lg font-semibold text-white">{heading}</h2>
      <div className="mt-2 space-y-3">{children}</div>
    </section>
  );
}
