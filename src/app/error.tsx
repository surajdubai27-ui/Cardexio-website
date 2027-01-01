"use client";

import React from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#050507] px-4 text-center text-[#f5f3ff]">
      <div className="glass-panel max-w-md rounded-3xl p-8">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[#e6c687]/40 bg-[#e6c687]/10 text-[#e6c687]">
          <AlertTriangle className="h-6 w-6" />
        </div>
        <h1 className="mt-5 font-display text-2xl font-semibold gold-text-gradient">
          Something went wrong
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#b9aed4]">
          We could not load this page right now. Your data has not been changed.
          Please try again or return to the home page.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={reset}
            className="btn-royal-primary inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl px-6 text-xs font-semibold uppercase tracking-[0.12em] text-white"
          >
            <RotateCcw className="h-4 w-4" />
            Try again
          </button>
          <Link
            href="/"
            className="btn-gold-ghost inline-flex min-h-[46px] items-center justify-center rounded-xl px-6 text-xs font-semibold uppercase tracking-[0.12em]"
          >
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}
