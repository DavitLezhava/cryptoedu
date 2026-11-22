"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Library,
  Clock,
  Bookmark,
  BookOpen,
  ArrowRight,
  ChevronRight,
  User,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { AuthUser, getCurrentUser, logoutUser } from "@/lib/auth";
import { usePreferences } from "@/lib/preferences";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

interface EnrolledCourseSummary {
  id: string;
  title: string;
  progress: number;
  level: string;
}

interface SavedArticleSummary {
  id: string;
  title: string;
  category: string;
  date: string;
}

export default function ProfilePage() {
  const router = useRouter();
  const { t } = usePreferences();

  const [user, setUser] = useState<AuthUser | null>(null);
  const [loadingUser, setLoadingUser] = useState(true);

  // Ready for backend/SQLite progress & bookmarks data; defaults to 0s matching reference
  const enrolledCourses: EnrolledCourseSummary[] = [];
  const savedArticles: SavedArticleSummary[] = [];

  useEffect(() => {
    let active = true;
    getCurrentUser()
      .then((current) => {
        if (active) setUser(current);
      })
      .finally(() => {
        if (active) setLoadingUser(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const displayName = user?.name?.trim() || "Alex";
  const planName = "Free";
  const averageCompletion =
    enrolledCourses.length === 0
      ? 0
      : Math.round(
          enrolledCourses.reduce((acc, c) => acc + c.progress, 0) /
            enrolledCourses.length
        );

  async function handleLogout() {
    await logoutUser();
    setUser(null);
    router.push("/login");
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#0B0D1E] text-slate-900 dark:text-white transition-colors duration-300">
      <Navbar />

      {/* Hero Section with Subtle Grid + Purple Glow */}
      <section className="relative overflow-hidden border-b border-slate-200/80 dark:border-indigo-500/15 bg-white dark:bg-[#0B0D1E] pt-16 pb-20 sm:pt-20 sm:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.05)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(148,163,184,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.07)_1px,transparent_1px)] bg-[size:56px_56px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/4 w-[640px] h-[280px] rounded-full bg-indigo-500/15 dark:bg-[#6D28D9]/25 blur-[120px]"
        />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#7C3AED] dark:text-[#8B5CF6]">
            {t("LEARNER DASHBOARD")}
          </p>

          <h1 className="mt-3 text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {loadingUser
              ? t("Welcome back, {name}", { name: displayName })
              : t("Welcome back, {name}", { name: displayName })}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300/90 max-w-2xl mx-auto">
            {t(
              "Track your learning, revisit saved insights, and manage your CryptoLearn plan."
            )}
          </p>
        </div>
      </section>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
        {/* Top Row: Active Subscription Banner + 3 Stat Cards */}
        <section
          aria-label={t("Learning overview")}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
        >
          {/* Left Subscription Card */}
          <div className="lg:col-span-7 rounded-2xl p-7 sm:p-9 bg-gradient-to-br from-[#231B5E] via-[#171738] to-[#11152A] dark:from-[#221B5B] dark:via-[#141731] dark:to-[#0F1327] text-white border border-indigo-400/20 dark:border-indigo-500/20 flex flex-col justify-between shadow-lg dark:shadow-none">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#936BFF]">
                {t("ACTIVE SUBSCRIPTION")}
              </p>

              <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                {t(planName)}
              </h2>

              <p className="mt-2.5 text-sm sm:text-base text-slate-300/90 max-w-md">
                {t(
                  "Build your foundation with free courses and community access."
                )}
              </p>
            </div>

            <div className="mt-8">
              <Link
                href="/subscriptions"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-sm font-semibold text-white transition-colors"
              >
                <span>{t("Explore upgrades")}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right 3 Stat Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            {/* Enrolled Courses */}
            <div className="rounded-2xl bg-white dark:bg-[#101429] border border-slate-200/90 dark:border-indigo-500/15 px-6 py-4 flex items-center gap-4 shadow-2xs dark:shadow-none">
              <div className="w-11 h-11 rounded-xl bg-indigo-50 dark:bg-[#1C193A] border border-indigo-100 dark:border-indigo-500/20 text-[#7C3AED] dark:text-[#8B5CF6] flex items-center justify-center shrink-0">
                <Library className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-extrabold leading-tight text-slate-900 dark:text-white tabular-nums">
                  {enrolledCourses.length}
                </p>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  {t("Enrolled courses")}
                </p>
              </div>
            </div>

            {/* Average Completion */}
            <div className="rounded-2xl bg-white dark:bg-[#101429] border border-slate-200/90 dark:border-indigo-500/15 px-6 py-4 flex items-center gap-4 shadow-2xs dark:shadow-none">
              <div className="w-11 h-11 rounded-xl bg-cyan-50 dark:bg-[#12263A] border border-cyan-100 dark:border-cyan-500/20 text-[#0891B2] dark:text-[#22D3EE] flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-extrabold leading-tight text-slate-900 dark:text-white tabular-nums">
                  {averageCompletion}%
                </p>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  {t("Average completion")}
                </p>
              </div>
            </div>

            {/* Saved Articles */}
            <div className="rounded-2xl bg-white dark:bg-[#101429] border border-slate-200/90 dark:border-indigo-500/15 px-6 py-4 flex items-center gap-4 shadow-2xs dark:shadow-none">
              <div className="w-11 h-11 rounded-xl bg-indigo-50 dark:bg-[#1C193A] border border-indigo-100 dark:border-indigo-500/20 text-[#7C3AED] dark:text-[#8B5CF6] flex items-center justify-center shrink-0">
                <Bookmark className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-extrabold leading-tight text-slate-900 dark:text-white tabular-nums">
                  {savedArticles.length}
                </p>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  {t("Saved articles")}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Continue Learning: Your Courses */}
        <section aria-labelledby="your-courses-heading" className="space-y-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#7C3AED] dark:text-[#8B5CF6]">
                {t("CONTINUE LEARNING")}
              </p>
              <h2
                id="your-courses-heading"
                className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white"
              >
                {t("Your courses")}
              </h2>
            </div>

            <Link
              href="/courses"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7C3AED] dark:text-[#8B5CF6] hover:text-[#6D28D9] dark:hover:text-[#A78BFA] transition-colors shrink-0"
            >
              <span>{t("Browse all courses")}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {enrolledCourses.length === 0 ? (
            <div className="rounded-2xl bg-white dark:bg-[#101429] border border-slate-200/90 dark:border-indigo-500/15 p-6 sm:px-8 sm:py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-2xs dark:shadow-none">
              <div className="flex items-start sm:items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-indigo-50 dark:bg-[#1C193A] border border-indigo-100 dark:border-indigo-500/20 text-[#7C3AED] dark:text-[#8B5CF6] flex items-center justify-center shrink-0">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    {t("Your learning journey starts here")}
                  </h3>
                  <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
                    {t(
                      "Enroll in a course and your completion progress will appear here."
                    )}
                  </p>
                </div>
              </div>

              <Link
                href="/courses"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-sm font-semibold shadow-md shadow-purple-600/20 transition-colors shrink-0"
              >
                {t("Explore courses")}
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {enrolledCourses.map((course) => (
                <div
                  key={course.id}
                  className="rounded-2xl bg-white dark:bg-[#101429] border border-slate-200/90 dark:border-indigo-500/15 p-6 space-y-3"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#7C3AED] dark:text-[#8B5CF6]">
                      {t(course.level)}
                    </span>
                    <span className="font-bold text-slate-900 dark:text-white tabular-nums">
                      {course.progress}%
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {course.title}
                  </h3>
                  <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-white/10 overflow-hidden">
                    <div
                      className="h-full bg-[#7C3AED] rounded-full"
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Reading List: Bookmarked Articles */}
        <section
          aria-labelledby="bookmarked-articles-heading"
          className="space-y-5"
        >
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#7C3AED] dark:text-[#8B5CF6]">
                {t("READING LIST")}
              </p>
              <h2
                id="bookmarked-articles-heading"
                className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white"
              >
                {t("Bookmarked articles")}
              </h2>
            </div>

            <Link
              href="/news"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7C3AED] dark:text-[#8B5CF6] hover:text-[#6D28D9] dark:hover:text-[#A78BFA] transition-colors shrink-0"
            >
              <span>{t("Visit news")}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {savedArticles.length === 0 ? (
            <div className="rounded-2xl bg-white dark:bg-[#101429] border border-slate-200/90 dark:border-indigo-500/15 p-6 sm:px-8 sm:py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-2xs dark:shadow-none">
              <div className="flex items-start sm:items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-indigo-50 dark:bg-[#1C193A] border border-indigo-100 dark:border-indigo-500/20 text-[#7C3AED] dark:text-[#8B5CF6] flex items-center justify-center shrink-0">
                  <Bookmark className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    {t("No saved articles yet")}
                  </h3>
                  <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
                    {t(
                      "Bookmark useful stories in News to build your personal reading list."
                    )}
                  </p>
                </div>
              </div>

              <Link
                href="/news"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-sm font-semibold shadow-md shadow-purple-600/20 transition-colors shrink-0"
              >
                {t("Find articles")}
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {savedArticles.map((article) => (
                <div
                  key={article.id}
                  className="rounded-2xl bg-white dark:bg-[#101429] border border-slate-200/90 dark:border-indigo-500/15 p-6 space-y-2"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#7C3AED] dark:text-[#8B5CF6]">
                      {t(article.category)}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400">
                      {article.date}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {article.title}
                  </h3>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Account Settings Link */}
        <section
          aria-label={t("Account settings")}
          className="pt-2 flex flex-col items-center"
        >
          <Link
            href="/profile/settings"
            className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-white dark:bg-[#101429] hover:bg-slate-100 dark:hover:bg-[#151A34] border border-slate-200/90 dark:border-indigo-500/20 text-sm font-semibold text-slate-800 dark:text-slate-200 shadow-2xs dark:shadow-none transition-colors"
          >
            <User className="w-4 h-4 text-slate-500 dark:text-slate-400" />
            <span>{t("Account settings")}</span>
            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}