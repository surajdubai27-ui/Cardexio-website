import { db } from "@/db";
import { adminAuditLogs } from "@/db/schema";

export interface AuditEntry {
  adminUserId: number | null;
  action: string;
  targetType: string;
  targetId?: string | null;
  metadata?: Record<string, unknown>;
  ipHash?: string | null;
}

/** Best-effort audit logging: never breaks the underlying admin action. */
export async function recordAdminAudit(entry: AuditEntry): Promise<void> {
  try {
    await db.insert(adminAuditLogs).values({
      adminUserId: entry.adminUserId,
      action: entry.action.slice(0, 80),
      targetType: entry.targetType.slice(0, 60),
      targetId: entry.targetId?.slice(0, 100) ?? null,
      metadataJson: JSON.stringify(entry.metadata ?? {}).slice(0, 4000),
      ipHash: entry.ipHash ?? null,
    });
  } catch {
    // Audit log failure must not corrupt user-facing state; log without secrets.
    console.error("Audit log write failed");
  }
}
