import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { hashPassword, verifyPassword, verifyDummyPassword } from "@/lib/password";
import { isSameOriginRequest, hashClientIp } from "@/lib/request-security";
import {
  isSafeUrl,
  isSafeHref,
  studentRegisterSchema,
  supportInquiryInputSchema,
  lessonInputSchema,
  siteSettingsUpdateSchema,
} from "@/lib/validation";

function req(url = "https://cardexio.example/api/auth/login", headers: Record<string, string> = {}) {
  return new NextRequest(url, { method: "POST", headers });
}

describe("password hashing", () => {
  it("verifies correct passwords and rejects incorrect ones", () => {
    const hash = hashPassword("a-long-unique-password-123");
    expect(hash).not.toContain("a-long-unique-password-123");
    expect(verifyPassword("a-long-unique-password-123", hash)).toBe(true);
    expect(verifyPassword("wrong-password", hash)).toBe(false);
    expect(verifyPassword("anything", "malformed")).toBe(false);
    expect(verifyDummyPassword("anything")).toBe(false);
  });

  it("uses a unique salt per hash", () => {
    expect(hashPassword("same-password-123")).not.toBe(
      hashPassword("same-password-123")
    );
  });
});

describe("same-origin checks", () => {
  it("allows matching origin and same-origin fetch metadata", () => {
    expect(
      isSameOriginRequest(
        req("https://cardexio.example/api/auth/login", {
          origin: "https://cardexio.example",
          "sec-fetch-site": "same-origin",
        })
      )
    ).toBe(true);
  });

  it("allows proxied host in x-forwarded-host", () => {
    expect(
      isSameOriginRequest(
        req("http://localhost:3000/api/auth/login", {
          host: "localhost:3000",
          "x-forwarded-host": "3000-sandbox.e2b.app",
          origin: "https://3000-sandbox.e2b.app",
        })
      )
    ).toBe(true);
  });

  it("rejects cross-site origin, referer, and sec-fetch-site", () => {
    expect(
      isSameOriginRequest(
        req("https://cardexio.example/api/auth/login", {
          origin: "https://evil.example",
        })
      )
    ).toBe(false);
    expect(
      isSameOriginRequest(
        req("https://cardexio.example/api/auth/login", {
          "sec-fetch-site": "cross-site",
        })
      )
    ).toBe(false);
    expect(
      isSameOriginRequest(
        req("https://cardexio.example/api/auth/login", {
          referer: "https://evil.example/page",
        })
      )
    ).toBe(false);
  });

  it("pseudonymizes IP addresses", () => {
    const a = hashClientIp(
      req("https://cardexio.example/api/auth/login", {
        "x-forwarded-for": "203.0.113.42, 10.0.0.1",
      })
    );
    expect(a).toMatch(/^[a-f0-9]{64}$/);
    expect(a).not.toContain("203.0.113.42");
    expect(a).toBe(
      hashClientIp(
        req("https://cardexio.example/api/auth/login", {
          "x-forwarded-for": "203.0.113.42",
        })
      )
    );
  });
});

describe("input validation", () => {
  it("rejects unsafe URLs and hrefs", () => {
    expect(isSafeUrl("javascript:alert(1)")).toBe(false);
    expect(isSafeUrl("http://example.com/a.apk")).toBe(false);
    expect(isSafeUrl("https://example.com/a.apk")).toBe(true);
    expect(isSafeUrl("/images/cardexio-app-icon.png")).toBe(true);
    expect(isSafeHref("mailto:test@example.com")).toBe(true);
    expect(isSafeHref("javascript:alert(1)")).toBe(false);
    expect(isSafeHref("//evil.example")).toBe(false);
  });

  it("enforces student registration rules", () => {
    expect(
      studentRegisterSchema.safeParse({
        name: "Test Learner",
        email: "learner@example.com",
        password: "long-enough-password",
        phone: "+91 9876543210",
      }).success
    ).toBe(true);
    expect(
      studentRegisterSchema.safeParse({
        name: "A",
        email: "learner@example.com",
        password: "short",
      }).success
    ).toBe(false);
  });

  it("enforces support inquiry and lesson rules", () => {
    expect(
      supportInquiryInputSchema.safeParse({
        name: "Test",
        contact: "test@example.com",
        subject: "Help",
        message: "At least ten characters long.",
      }).success
    ).toBe(true);
    expect(
      lessonInputSchema.safeParse({
        courseId: 1,
        title: "Lesson 1",
        contentText: "Study material",
      }).success
    ).toBe(true);
    expect(
      siteSettingsUpdateSchema.safeParse({
        apkDownloadUrl: "javascript:alert(1)",
      }).success
    ).toBe(false);
  });
});
