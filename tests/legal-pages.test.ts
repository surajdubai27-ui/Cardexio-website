import { describe, expect, it } from "vitest";
import fs from "fs";
import path from "path";

const pages = [
  "privacy/page.tsx",
  "terms/page.tsx",
  "subscription/page.tsx",
  "refund/page.tsx",
  "cancellation/page.tsx",
  "support/page.tsx",
];

function readLegalPage(name: string): string {
  return fs.readFileSync(path.join(process.cwd(), "src/app", name), "utf8");
}

describe("legal draft pages", () => {
  it("marks every page as draft requiring owner approval", () => {
    for (const page of pages) {
      const source = readLegalPage(page);
      expect(source, `${page} must use the DRAFT shell`).toContain("LegalPageShell");
      expect(source, `${page} must mention owner approval`).toMatch(/approval/i);
    }
  });

  it("uses explicit placeholders instead of fabricated business facts", () => {
    const all = pages.map(readLegalPage).join("\n");
    for (const placeholder of [
      "[LEGAL BUSINESS NAME]",
      "[ADULT ACCOUNT HOLDER NAME]",
      "[SUPPORT EMAIL]",
      "[BUSINESS ADDRESS]",
      "[REFUND CONDITIONS APPROVED BY OWNER]",
    ]) {
      expect(all).toContain(placeholder);
    }
    expect(all).not.toMatch(/GSTIN:\s*\d{2}[A-Z]{5}\d{4}[A-Z]/);
    expect(all).not.toMatch(/@(gmail|yahoo|hotmail)\.com/);
  });

  it("discloses the proposed amounts and states payments are currently disabled", () => {
    const subscription = readLegalPage("subscription/page.tsx");
    expect(subscription).toContain("₹1");
    expect(subscription).toContain("₹99");
    expect(subscription).toContain("7 days");
    expect(subscription).toMatch(/DISABLED/);
  });
});
