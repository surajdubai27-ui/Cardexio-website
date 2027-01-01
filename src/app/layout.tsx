import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
// Self-hosted fonts: avoids build-time Google Fonts network fetches and keeps
// the site reliable on restricted networks and low-bandwidth Android devices.
import "@fontsource/cinzel/500.css";
import "@fontsource/cinzel/600.css";
import "@fontsource/cinzel/700.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/600.css";
import "./globals.css";

// Per-request CSP nonces (src/proxy.ts) require dynamic rendering on every page.
export const dynamic = "force-dynamic";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://cardexio.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "CARDEXIO 👑 | Premium Learning Academy",
    template: "%s | CARDEXIO",
  },
  description:
    "Discover courses, learn new skills and unlock your learning journey with CARDEXIO.",
  keywords: [
    "CARDEXIO",
    "learning academy",
    "Android learning app",
    "premium courses",
    "skill development",
    "CARDEXIO APK",
  ],
  openGraph: {
    title: "CARDEXIO 👑 | Premium Learning Academy",
    description:
      "Discover courses, learn new skills and unlock your learning journey with CARDEXIO.",
    type: "website",
    locale: "en_US",
    siteName: "CARDEXIO",
    images: [
      {
        url: "/images/og-preview.png",
        width: 1200,
        height: 630,
        alt: "CARDEXIO Royal Learning Academy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CARDEXIO 👑 | Premium Learning Academy",
    description:
      "Discover courses, learn new skills and unlock your learning journey with CARDEXIO.",
    images: ["/images/og-preview.png"],
  },
  icons: {
    icon: [{ url: "/images/cardexio-app-icon.png", type: "image/png" }],
    apple: [{ url: "/images/cardexio-app-icon.png", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#050507",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen overflow-x-hidden bg-[#050507] font-sans text-[#f5f3ff] antialiased selection:bg-[#7c3aed]/40 selection:text-[#fef9c3]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-[#e6c687] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#050507]"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
