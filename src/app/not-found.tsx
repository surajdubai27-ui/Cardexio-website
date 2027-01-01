import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#050507] px-4 text-center text-[#f5f3ff]">
      <BrandMark />
      <h1 className="mt-8 font-display text-3xl font-semibold gold-text-gradient">
        Page not found
      </h1>
      <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#b9aed4]">
        The page you requested does not exist or may have moved.
      </p>
      <Link
        href="/"
        className="btn-gold-ghost mt-7 inline-flex min-h-[46px] items-center gap-2 rounded-xl px-6 text-xs font-semibold uppercase tracking-[0.12em]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to home
      </Link>
    </div>
  );
}
