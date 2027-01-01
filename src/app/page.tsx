import React from "react";
import { getPublicSiteData } from "@/lib/site-data";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { OfferSection } from "@/components/OfferSection";
import { DownloadSection } from "@/components/DownloadSection";
import { FeaturesAndCourses } from "@/components/FeaturesAndCourses";
import { MembershipAndPreview } from "@/components/MembershipAndPreview";
import { AboutFaqSupport } from "@/components/AboutFaqSupport";
import { Footer } from "@/components/Footer";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const data = await getPublicSiteData();

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#050507] text-[#f5f3ff]">
      <Navbar settings={data.settings} />
      <main id="main-content">
        {!data.databaseAvailable && (
          <div
            role="status"
            className="border-b border-amber-400/30 bg-amber-500/10 px-4 py-3 text-center text-xs text-amber-100"
          >
            Live course and offer information is temporarily unavailable. Showing
            safe default information — please retry shortly.
          </div>
        )}
        <HeroSection settings={data.settings} />
        <OfferSection offer={data.offer} settings={data.settings} />
        <DownloadSection settings={data.settings} />
        <FeaturesAndCourses courses={data.courses} settings={data.settings} />
        <MembershipAndPreview
          membershipTiers={data.membershipTiers}
          screenshots={data.screenshots}
          settings={data.settings}
        />
        <AboutFaqSupport settings={data.settings} faqs={data.faqs} />
      </main>
      <Footer settings={data.settings} />
    </div>
  );
}
