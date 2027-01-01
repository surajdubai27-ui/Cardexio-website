"use client";

import React, { useState } from "react";
import { BookOpen, LogOut, LockKeyhole, ShieldCheck } from "lucide-react";

interface StudentUser {
  id: number;
  email: string;
  name: string;
  phone: string | null;
}

interface LessonItem {
  id: number;
  title: string;
  contentText: string;
  sortOrder: number;
}

interface EnrolledCourse {
  courseId: number;
  slug: string;
  title: string;
  shortDescription: string;
  category: string;
  lessons: LessonItem[];
}

interface StudentPortalProps {
  initialStudent: StudentUser | null;
  initialCourses: EnrolledCourse[];
}

const INPUT_CLASS =
  "mt-1.5 w-full rounded-xl border border-[#a855f7]/25 bg-[#08060f] px-3.5 py-2.5 text-sm text-white placeholder-[#6f648a] focus:border-[#e6c687] focus:outline-none";

export function StudentPortal({
  initialStudent,
  initialCourses,
}: StudentPortalProps) {
  const [student, setStudent] = useState<StudentUser | null>(initialStudent);
  const [courses, setCourses] = useState<EnrolledCourse[]>(initialCourses);
  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function refreshEnrollments() {
    const res = await fetch("/api/student/enrollments", { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      setCourses(data.courses ?? []);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const endpoint =
        mode === "register" ? "/api/student/register" : "/api/student/login";
      const payload =
        mode === "register"
          ? { name, email, password, phone: phone || null }
          : { email, password };
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to continue. Please try again.");
        return;
      }
      setStudent(data.user);
      setPassword("");
      await refreshEnrollments();
    } catch {
      setError("Network error. Please check your connection and retry.");
    } finally {
      setBusy(false);
    }
  }

  async function handleLogout() {
    setBusy(true);
    try {
      await fetch("/api/student/logout", { method: "POST" });
      setStudent(null);
      setCourses([]);
      setEmail("");
      setPassword("");
    } finally {
      setBusy(false);
    }
  }

  if (!student) {
    return (
      <div className="glass-panel mx-auto max-w-md rounded-3xl p-6 sm:p-8">
        <div className="flex gap-2 rounded-xl border border-white/10 bg-[#08060f] p-1">
          {(["login", "register"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => {
                setMode(tab);
                setError(null);
              }}
              className={`flex-1 rounded-lg py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                mode === tab
                  ? "bg-[#7c3aed]/35 text-white"
                  : "text-[#a99ec4] hover:text-white"
              }`}
            >
              {tab === "login" ? "Sign in" : "Create account"}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {mode === "register" && (
            <>
              <div>
                <label htmlFor="student-name" className="text-xs font-medium text-[#d7c69c]">
                  Full name
                </label>
                <input
                  id="student-name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={INPUT_CLASS}
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="student-phone" className="text-xs font-medium text-[#d7c69c]">
                  Mobile number (optional, needed for UPI AutoPay)
                </label>
                <input
                  id="student-phone"
                  type="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={INPUT_CLASS}
                  placeholder="+91 9876543210"
                />
              </div>
            </>
          )}
          <div>
            <label htmlFor="student-email" className="text-xs font-medium text-[#d7c69c]">
              Email address
            </label>
            <input
              id="student-email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={INPUT_CLASS}
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label htmlFor="student-password" className="text-xs font-medium text-[#d7c69c]">
              Password {mode === "register" ? "(10+ characters)" : ""}
            </label>
            <input
              id="student-password"
              type="password"
              autoComplete={mode === "register" ? "new-password" : "current-password"}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={INPUT_CLASS}
              placeholder="••••••••••"
            />
          </div>

          {error && (
            <p role="alert" className="rounded-lg border border-rose-400/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="btn-royal-primary w-full rounded-xl px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white disabled:opacity-60"
          >
            {busy ? "Please wait..." : mode === "register" ? "Create account" : "Sign in"}
          </button>
        </form>

        <p className="mt-5 flex items-start gap-2 text-[11px] leading-relaxed text-[#9e94b8]">
          <LockKeyhole className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#e6c687]" />
          Passwords are stored as salted scrypt hashes; sessions use HttpOnly
          cookies. This website never stores card or UPI credentials.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="glass-panel flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5">
        <div>
          <p className="font-display text-lg text-white">{student.name}</p>
          <p className="text-xs text-[#9e94b8]">{student.email}</p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          disabled={busy}
          className="btn-gold-ghost inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em]"
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign out
        </button>
      </div>

      <div className="flex items-center gap-2 text-xs text-[#9e94b8]">
        <ShieldCheck className="h-4 w-4 text-[#e6c687]" />
        Enrollment state is verified on the server before any lesson is shown.
      </div>

      {courses.length === 0 ? (
        <div className="glass-panel rounded-2xl p-8 text-center">
          <BookOpen className="mx-auto h-8 w-8 text-[#a855f7]" />
          <h2 className="mt-4 font-display text-lg text-white">
            No active enrollments yet
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#b9aed4]">
            Course access appears here only after an administrator grant or a
            verified payment event. No courses are unlocked by browser links or
            query parameters.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {courses.map((course) => (
            <section key={course.courseId} className="glass-panel rounded-2xl p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e6c687]">
                {course.category}
              </p>
              <h2 className="mt-2 font-display text-xl font-semibold text-white">
                {course.title}
              </h2>
              <p className="mt-2 text-sm text-[#b9aed4]">{course.shortDescription}</p>
              {course.lessons.length === 0 ? (
                <p className="mt-5 rounded-xl border border-white/10 bg-[#0b0815] p-4 text-xs text-[#9e94b8]">
                  Lessons for this course have not been published yet.
                </p>
              ) : (
                <ol className="mt-5 space-y-3">
                  {course.lessons.map((lesson, idx) => (
                    <li
                      key={lesson.id}
                      className="rounded-xl border border-white/10 bg-[#0b0815] p-4"
                    >
                      <h3 className="text-sm font-semibold text-[#f5e1b5]">
                        {idx + 1}. {lesson.title}
                      </h3>
                      <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-[#c6bddc]">
                        {lesson.contentText}
                      </p>
                    </li>
                  ))}
                </ol>
              )}
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
