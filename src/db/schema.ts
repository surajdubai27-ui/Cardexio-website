import {
  pgTable,
  serial,
  integer,
  text,
  boolean,
  timestamp,
  index,
  uniqueIndex,
} from "drizzle-orm/pg-core";

export const adminUsers = pgTable("admin_users", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  passwordHash: text("password_hash").notNull(),
  role: text("role").notNull().default("admin"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const adminSessions = pgTable("admin_sessions", {
  id: text("id").primaryKey(),
  userId: integer("user_id")
    .notNull()
    .references(() => adminUsers.id, { onDelete: "cascade" }),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const siteSettings = pgTable("site_settings", {
  id: integer("id").primaryKey(),
  brandName: text("brand_name").notNull().default("CARDEXIO"),
  apkDownloadUrl: text("apk_download_url")
    .notNull()
    .default("https://www.mediafire.com/file/zwn4whx740or7m8/CARDEXIO.apk/file"),
  apkVerifiedCompatibility: text("apk_verified_compatibility"),
  apkStatusMessage: text("apk_status_message"),
  announcementEnabled: boolean("announcement_enabled").notNull().default(false),
  announcementText: text("announcement_text"),
  announcementHref: text("announcement_href"),
  heroHeadline: text("hero_headline")
    .notNull()
    .default("UNLOCK YOUR POTENTIAL.\nLEVEL UP YOUR FUTURE."),
  heroSubtext: text("hero_subtext")
    .notNull()
    .default(
      "Learn valuable skills, explore premium courses and build your future with CARDEXIO."
    ),
  aboutHeadline: text("about_headline")
    .notNull()
    .default("MORE THAN LEARNING.\nA NEW WAY TO LEVEL UP."),
  aboutBody: text("about_body")
    .notNull()
    .default(
      "CARDEXIO is a focused Android learning academy designed for ambitious learners who want structured courses, practical study resources, and steady progress in one modern workspace. We prioritize clarity, calm focus, and reliable access over hype or unrealistic promises."
    ),
  supportWhatsapp: text("support_whatsapp"),
  supportEmail: text("support_email"),
  socialLinksJson: text("social_links_json").notNull().default("[]"),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const offers = pgTable("offers", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull().default("YOUR FIRST COURSE IS ON US!"),
  description: text("description")
    .notNull()
    .default(
      "Get one eligible course FREE with our exclusive CARDEXIO redeem code."
    ),
  redeemCode: text("redeem_code").notNull().default("[YOUR_REDEEM_CODE]"),
  eligibleCourseLabel: text("eligible_course_label"),
  startDate: timestamp("start_date"),
  expiryDate: timestamp("expiry_date"),
  status: text("status").notNull().default("placeholder"),
  redemptionLimitNote: text("redemption_limit_note"),
  isPublicNotice: boolean("is_public_notice").notNull().default(true),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const courses = pgTable("courses", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  shortDescription: text("short_description").notNull(),
  fullDescription: text("full_description").notNull(),
  category: text("category").notNull(),
  priceLabel: text("price_label").notNull(),
  membershipEligibility: text("membership_eligibility").notNull(),
  thumbnailUrl: text("thumbnail_url"),
  isPublished: boolean("is_published").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const membershipTiers = pgTable("membership_tiers", {
  id: serial("id").primaryKey(),
  code: text("code").notNull().unique(),
  name: text("name").notNull(),
  tagline: text("tagline").notNull(),
  priceLabel: text("price_label"),
  benefitsJson: text("benefits_json").notNull().default("[]"),
  isVerified: boolean("is_verified").notNull().default(false),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const appScreenshots = pgTable("app_screenshots", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  caption: text("caption"),
  imageUrl: text("image_url").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const faqs = pgTable("faqs", {
  id: serial("id").primaryKey(),
  question: text("question").notNull(),
  answer: text("answer").notNull(),
  category: text("category").notNull().default("general"),
  sortOrder: integer("sort_order").notNull().default(0),
  isPublished: boolean("is_published").notNull().default(true),
});

export const supportInquiries = pgTable("support_inquiries", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  contact: text("contact").notNull(),
  subject: text("subject").notNull(),
  message: text("message").notNull(),
  status: text("status").notNull().default("new"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ---------------------------------------------------------------------------
// Additive AEGIS-X schema (Phase C/D/E). All new tables are additive; existing
// production rows and columns are untouched.
// ---------------------------------------------------------------------------

export const adminAuditLogs = pgTable(
  "admin_audit_logs",
  {
    id: serial("id").primaryKey(),
    adminUserId: integer("admin_user_id").references(() => adminUsers.id, {
      onDelete: "set null",
    }),
    action: text("action").notNull(),
    targetType: text("target_type").notNull(),
    targetId: text("target_id"),
    metadataJson: text("metadata_json").notNull().default("{}"),
    ipHash: text("ip_hash"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [index("admin_audit_logs_created_at_idx").on(table.createdAt)]
);

/** PostgreSQL-backed rate-limit buckets so limits work across serverless instances. */
export const rateLimitBuckets = pgTable("rate_limit_buckets", {
  key: text("key").primaryKey(),
  hits: integer("hits").notNull().default(0),
  windowStart: timestamp("window_start", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const students = pgTable("students", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  phone: text("phone"),
  passwordHash: text("password_hash").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const studentSessions = pgTable(
  "student_sessions",
  {
    id: text("id").primaryKey(), // SHA-256 hash of raw session token
    studentId: integer("student_id")
      .notNull()
      .references(() => students.id, { onDelete: "cascade" }),
    expiresAt: timestamp("expires_at").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [index("student_sessions_student_id_idx").on(table.studentId)]
);

export const lessons = pgTable(
  "lessons",
  {
    id: serial("id").primaryKey(),
    courseId: integer("course_id")
      .notNull()
      .references(() => courses.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    contentText: text("content_text").notNull(),
    sortOrder: integer("sort_order").notNull().default(0),
    isPublished: boolean("is_published").notNull().default(true),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [index("lessons_course_id_idx").on(table.courseId)]
);

/** Deduplication ledger for signed Cashfree webhook events. */
export const paymentEvents = pgTable("payment_events", {
  id: serial("id").primaryKey(),
  providerEventId: text("provider_event_id").notNull().unique(),
  eventType: text("event_type").notNull(),
  providerSubscriptionId: text("provider_subscription_id"),
  payloadHash: text("payload_hash").notNull(),
  status: text("status").notNull().default("processed"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const paymentSubscriptions = pgTable(
  "payment_subscriptions",
  {
    id: serial("id").primaryKey(),
    studentId: integer("student_id")
      .notNull()
      .references(() => students.id, { onDelete: "cascade" }),
    provider: text("provider").notNull().default("cashfree"),
    providerSubscriptionId: text("provider_subscription_id").notNull().unique(),
    planCode: text("plan_code").notNull(),
    status: text("status").notNull().default("pending"),
    authorizationAmountPaise: integer("authorization_amount_paise")
      .notNull()
      .default(100),
    recurringAmountPaise: integer("recurring_amount_paise")
      .notNull()
      .default(9900),
    currency: text("currency").notNull().default("INR"),
    firstChargeAt: timestamp("first_charge_at", { withTimezone: true }),
    nextDebitAt: timestamp("next_debit_at", { withTimezone: true }),
    currentPeriodStart: timestamp("current_period_start", { withTimezone: true }),
    currentPeriodEnd: timestamp("current_period_end", { withTimezone: true }),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [
    index("payment_subscriptions_student_id_idx").on(table.studentId),
    index("payment_subscriptions_status_idx").on(table.status),
  ]
);

export const paymentLedger = pgTable(
  "payment_ledger",
  {
    id: serial("id").primaryKey(),
    subscriptionId: integer("subscription_id")
      .notNull()
      .references(() => paymentSubscriptions.id, { onDelete: "cascade" }),
    providerPaymentId: text("provider_payment_id"),
    eventType: text("event_type").notNull(),
    amountPaise: integer("amount_paise").notNull(),
    currency: text("currency").notNull().default("INR"),
    status: text("status").notNull(),
    eventId: integer("event_id").references(() => paymentEvents.id, {
      onDelete: "set null",
    }),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [index("payment_ledger_subscription_id_idx").on(table.subscriptionId)]
);

/**
 * Course entitlement table. `source` must be `admin_grant` or
 * `verified_payment`; browser redirects never create an active row.
 */
export const enrollments = pgTable(
  "enrollments",
  {
    id: serial("id").primaryKey(),
    studentId: integer("student_id")
      .notNull()
      .references(() => students.id, { onDelete: "cascade" }),
    courseId: integer("course_id")
      .notNull()
      .references(() => courses.id, { onDelete: "cascade" }),
    status: text("status").notNull().default("active"),
    source: text("source").notNull(),
    grantedByEventId: integer("granted_by_event_id").references(
      () => paymentEvents.id,
      { onDelete: "set null" }
    ),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    revokedAt: timestamp("revoked_at"),
  },
  (table) => [
    uniqueIndex("enrollments_student_course_uidx").on(
      table.studentId,
      table.courseId
    ),
    index("enrollments_student_status_idx").on(table.studentId, table.status),
  ]
);

export type AdminAuditLogRow = typeof adminAuditLogs.$inferSelect;
export type StudentRow = typeof students.$inferSelect;
export type LessonRow = typeof lessons.$inferSelect;
export type EnrollmentRow = typeof enrollments.$inferSelect;
export type PaymentSubscriptionRow = typeof paymentSubscriptions.$inferSelect;
export type PaymentEventRow = typeof paymentEvents.$inferSelect;
export type PaymentLedgerRow = typeof paymentLedger.$inferSelect;

export type SiteSettingsRow = typeof siteSettings.$inferSelect;
export type OfferRow = typeof offers.$inferSelect;
export type CourseRow = typeof courses.$inferSelect;
export type MembershipTierRow = typeof membershipTiers.$inferSelect;
export type AppScreenshotRow = typeof appScreenshots.$inferSelect;
export type FaqRow = typeof faqs.$inferSelect;
export type SupportInquiryRow = typeof supportInquiries.$inferSelect;
