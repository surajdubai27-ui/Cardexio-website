import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const read = (rel: string) =>
  readFileSync(join(process.cwd(), rel), "utf8");

/**
 * Regression guards for the 2027-01-02 UI/UX fixes (see
 * research/CARDEXIO_UIUX_RESEARCH_AUDIT_V2.md findings F-01..F-08).
 * Source-level checks are brittle by design — like the existing
 * cashfree-remediation tests — so reverts fail loudly in CI.
 */
describe("UI/UX v2 fixes", () => {
  it("stays removed: developer-facing copy is gone from customer screens", () => {
    const customerFiles = [
      "src/components/FeaturesAndCourses.tsx",
      "src/components/MembershipAndPreview.tsx",
      "src/components/OfferSection.tsx",
      "src/components/StudentPortal.tsx",
      "src/components/AboutFaqSupport.tsx",
      "src/components/DownloadSection.tsx",
      "src/app/learn/page.tsx",
    ];
    const banned = [
      "protected Admin panel",
      "Admin panel",
      "intentionally withheld",
      "Pending App Data",
      "Course Catalog Pending Sync",
      "salted scrypt",
      "HttpOnly",
      "pending verification",
      "pending owner approval",
      "website database",
    ];
    for (const file of customerFiles) {
      const src = read(file);
      for (const phrase of banned) {
        expect(src, `${file} must not contain "${phrase}"`).not.toContain(
          phrase
        );
      }
    }
  });

  it("bottom bar highlights the section actually on screen (scrollspy)", () => {
    const navbar = read("src/components/Navbar.tsx");
    expect(navbar).toContain("IntersectionObserver");
    expect(navbar).toContain("aria-current");
    expect(navbar).toContain("activeSection");
    // The old static gold class on the Offer tab must not return.
    expect(navbar).not.toContain('href="/#offer"\n            className="flex flex-col items-center justify-center gap-1 py-2.5 text-[10px] font-medium text-[#e6c687]"');
  });

  it("mobile tap targets are at least 48px for primary controls", () => {
    const navbar = read("src/components/Navbar.tsx");
    expect(navbar).toContain("h-12 w-12"); // hamburger buttons
    expect(navbar).toContain("min-h-[48px]"); // Get APK pill
    expect(navbar).toContain("whitespace-nowrap"); // pill never wraps
    const offer = read("src/components/OfferSection.tsx");
    expect(offer).toContain("min-h-[44px]"); // Hide/Reveal toggle
    const footer = read("src/components/Footer.tsx");
    expect(footer).toContain("min-h-[44px]"); // footer links
  });

  it("hero shows copy before portrait on mobile, with a compact portrait", () => {
    const hero = read("src/components/HeroSection.tsx");
    expect(hero).toContain("order-1 flex flex-col items-center"); // copy first
    expect(hero).toContain("order-2 relative mx-auto"); // portrait second
    expect(hero).toContain('max-w-[260px]'); // compact mobile portrait
  });

  it("keyboard focus is visible for links and buttons", () => {
    const css = read("src/app/globals.css");
    expect(css).toContain("a:focus-visible");
    expect(css).toContain("button:focus-visible");
  });

  it("install steps keep their 1-4 sequence numbers", () => {
    const dl = read("src/components/DownloadSection.tsx");
    for (const n of ["1. Open Official Link", "4. Install & Sign In"]) {
      expect(dl).toContain(n);
    }
  });
});
