import React from "react";
import type { Metadata } from "next";
import { getCurrentStudent } from "@/lib/student-auth";
import { getEnrolledCoursesWithLessons } from "@/lib/entitlements";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StudentPortal } from "@/components/StudentPortal";
import { getPublicSiteData } from "@/lib/site-data";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Student Learning Portal",
  description: "Sign in to access your enrolled CARDEXIO courses and lessons.",
  robots: { index: false, follow: false },
};

export default async function LearnPage() {
  const [{ settings }, student] = await Promise.all([
    getPublicSiteData(),
    getCurrentStudent(),
  ]);
  const courses = student ? await getEnrolledCoursesWithLessons(student.id) : [];

  return (
    <div className="min-h-screen bg-[#050507] text-[#f5f3ff]">
      <Navbar settings={settings} />
      <main id="main-content" className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#e6c687]">
          Student Workspace
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold gold-text-gradient">
          Your Learning Portal
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#b9aed4]">
          Create an account or sign in to view enrolled courses and lessons.
          Paid course access is granted only after a verified server-side
          payment or an explicit administrator grant.
        </p>
        <div className="mt-8">
          <StudentPortal
            initialStudent={student}
            initialCourses={courses}
          />
        </div>
      </main>
      <Footer settings={settings} />
    </div>
  );
}
