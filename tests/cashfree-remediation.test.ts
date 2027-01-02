import { describe, expect, it } from "vitest";
import fs from "fs";
import path from "path";
import { FALLBACK_SITE_URL, getSiteUrl } from "@/lib/site-url";

function readSrc(rel: string): string {
  return fs.readFileSync(path.join(process.cwd(), "src", rel), "utf8");
}

describe("canonical site URL single source (Cashfree remediation Phase 3)", () => {
  it("falls back to the actually deployed host and strips trailing slashes from env", () => {
    const before = { ...process.env };
    try {
      delete process.env.NEXT_PUBLIC_SITE_URL;
      expect(getSiteUrl()).toBe(FALLBACK_SITE_URL);
      expect(FALLBACK_SITE_URL).toBe("https://cardexio-website.vercel.app");
      process.env.NEXT_PUBLIC_SITE_URL = "https://example.com/";
      expect(getSiteUrl()).toBe("https://example.com");
    } finally {
      process.env = before;
    }
  });

  it("all canonical consumers use getSiteUrl and none hardcodes the dead fallback host", () => {
    for (const rel of [
      "app/layout.tsx",
      "app/robots.ts",
      "app/sitemap.ts",
      "app/api/payments/create-subscription/route.ts",
    ]) {
      const source = readSrc(rel);
      expect(source, `${rel} must use getSiteUrl`).toContain("getSiteUrl");
      expect(source, `${rel} must not hardcode cardexio.app`).not.toContain(
        '"https://cardexio.app"'
      );
    }
  });

  it("sitemap covers every public policy/support route Cashfree reviews", () => {
    const sitemap = readSrc("app/sitemap.ts");
    for (const route of [
      "/privacy",
      "/terms",
      "/subscription",
      "/refund",
      "/cancellation",
      "/support",
    ]) {
      expect(sitemap).toContain(route);
    }
  });
});

describe("support contact mechanism (Phase 4 prep — facts remain owner-blocked)", () => {
  it("support page renders admin-configured contacts with honest placeholder fallback", () => {
    const page = readSrc("app/support/page.tsx");
    expect(page).toContain("getPublicSiteData");
    expect(page).toContain("settings.supportEmail");
    expect(page).toContain("wa.me/");
    // Fallbacks stay explicit until the adult owner enters verified details.
    expect(page).toContain("[SUPPORT EMAIL]");
    expect(page).toContain("[SUPPORT PHONE]");
  });

  it("footer shows support contacts only when configured in settings", () => {
    const footer = readSrc("components/Footer.tsx");
    expect(footer).toContain("settings.supportEmail");
    expect(footer).toContain("whatsappDigits");
    expect(footer).toContain("wa.me/");
  });

  it("payment creation route still gates on Cashfree env status before creating anything", () => {
    const route = readSrc("app/api/payments/create-subscription/route.ts");
    expect(route).toContain("getCashfreeEnvStatus");
    const gateIndex = route.indexOf("getCashfreeEnvStatus");
    const createIndex = route.indexOf("createSandboxSubscription(payload)");
    expect(gateIndex).toBeGreaterThan(-1);
    expect(createIndex).toBeGreaterThan(gateIndex);
  });
});
