import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const read = (rel: string) => readFileSync(join(process.cwd(), rel), "utf8");

function walk(dir: string): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...walk(p));
    else if (name === "route.ts") out.push(p);
  }
  return out;
}

/**
 * BHEEM X∞ guards (2027-01-02): customer-truth and payment-safety invariants.
 * Source-level by design (consistent with existing remediation tests) —
 * behavioural HTTP proofs live in the synthetic webhook suite.
 */
describe("BHEEM offer truth guards", () => {
  it("placeholder offer is deactivated: no copyable fake code", () => {
    const src = read("src/components/OfferSection.tsx");
    expect(src).toContain("if (isPlaceholder) return;");
    expect(src).toContain("disabled={isPlaceholder}");
    expect(src).toContain('"No live offer yet"');
    expect(src).toContain('"No Code Yet"');
    // The bracket placeholder string must never be the rendered code.
    expect(src).not.toContain("{revealed ? codeValue :");
    // DB headline/eligibility/steps must not imply a live offer either.
    expect(src).toContain('"REDEEM OFFERS COMING SOON"');
    expect(src).toContain("!isPlaceholder && offer?.eligibleCourseLabel");
    expect(src).toContain("{!isPlaceholder && (");
  });
});

describe("BHEEM payment server-trust guards", () => {
  it("order creation accepts no client-supplied amount", () => {
    const src = read("src/app/api/payments/create-subscription/route.ts");
    expect(src).toContain("planCode:");
    expect(src).toContain("acceptDisclosure: z.literal(true)");
    expect(src).not.toMatch(/amount\s*:\s*z\./);
    expect(src).toContain("Student sign-in required");
  });

  it("payment status endpoint is read-only (redirect/query grants nothing)", () => {
    const src = read("src/app/api/payments/status/route.ts");
    expect(src).not.toContain(".insert(");
    expect(src).not.toContain(".update(");
    expect(src).toContain("getActiveEnrollmentCourseIds");
  });

  it("webhook verifies against the raw body before processing", () => {
    const src = read("src/app/api/payments/webhook/route.ts");
    const rawIdx = src.indexOf("await req.text()");
    const procIdx = src.indexOf("processVerifiedCashfreeWebhook({");
    expect(rawIdx).toBeGreaterThan(-1);
    expect(procIdx).toBeGreaterThan(rawIdx);
  });

  it("every admin API route enforces server-side admin auth", () => {
    const routes = walk(join(process.cwd(), "src/app/api/admin"));
    expect(routes.length).toBeGreaterThanOrEqual(13);
    for (const route of routes) {
      const src = readFileSync(route, "utf8");
      expect(src, route).toContain("requireAdminApi");
    }
  });

  it("payment idempotency is backed by DB unique constraints", () => {
    const schema = read("src/db/schema.ts");
    expect(schema).toContain('providerEventId: text("provider_event_id").notNull().unique()');
    expect(schema).toContain("enrollments_student_course_uidx");
  });
});
