"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, Star, HelpCircle } from "lucide-react";
import { usePreferences } from "@/lib/preferences";

export default function Hero() {
  const { t } = usePreferences();

  return (
    <section className="relative overflow-hidden bg-slate-50 dark:bg-[#12132A] text-slate-900 dark:text-white min-h-[calc(100vh-4rem)] flex items-center transition-colors duration-300">
      {/* Ambient Radial Glows */}
      <div className="pointer-events-none absolute -top-24 left-1/4 w-[500px] h-[500px] rounded-full bg-indigo-500/15 dark:bg-indigo-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-10 w-[450px] h-[450px] rounded-full bg-purple-500/15 dark:bg-purple-600/25 blur-[130px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* LEFT COLUMN: Copy, CTAs, Social Proof */}
          <div className="lg:col-span-7 space-y-8">
            {/* Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 dark:bg-white/5 border border-indigo-500/20 dark:border-white/10 text-xs font-semibold tracking-wider uppercase text-indigo-700 dark:text-indigo-200">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>{t("Crypto Education, Made Simple")}</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12]">
              <span className="block text-slate-900 dark:text-white">
                {t("Understand Crypto.")}
              </span>
              <span className="block bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-500 dark:from-indigo-400 dark:via-purple-400 dark:to-indigo-300 bg-clip-text text-transparent">
                {t("Build Your Future.")}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
              {t(
                "Discover cryptocurrency, blockchain, and Web3 through simple, accessible education designed for curious minds."
              )}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                href="/signup"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white font-semibold text-sm sm:text-base shadow-lg shadow-indigo-600/25 transition-all cursor-pointer"
              >
                <span>{t("Start learning")}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href="#courses"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 border border-slate-200 dark:border-white/15 text-slate-800 dark:text-white font-semibold text-sm sm:text-base shadow-sm dark:shadow-none transition-all cursor-pointer"
              >
                <span>{t("Explore courses")}</span>
                <ArrowRight className="w-4 h-4 text-slate-500 dark:text-slate-300" />
              </a>
            </div>

            {/* Social Proof Bar */}
            <div className="pt-4 flex flex-wrap items-center gap-6">
              {/* Stacked Avatars + Learner Count */}
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2.5">
                  <span className="w-9 h-9 rounded-full bg-indigo-600 text-white border-2 border-slate-50 dark:border-[#12132A] flex items-center justify-center text-xs font-bold">
                    MK
                  </span>
                  <span className="w-9 h-9 rounded-full bg-sky-500 text-white border-2 border-slate-50 dark:border-[#12132A] flex items-center justify-center text-xs font-bold">
                    JO
                  </span>
                  <span className="w-9 h-9 rounded-full bg-rose-500 text-white border-2 border-slate-50 dark:border-[#12132A] flex items-center justify-center text-xs font-bold">
                    AL
                  </span>
                  <span className="w-9 h-9 rounded-full bg-slate-200 dark:bg-slate-700 border-2 border-slate-50 dark:border-[#12132A] flex items-center justify-center text-xs font-semibold text-slate-700 dark:text-slate-200">
                    +
                  </span>
                </div>
                <div className="text-xs sm:text-sm">
                  <p className="font-bold text-slate-900 dark:text-white">50,000+</p>
                  <p className="text-slate-500 dark:text-slate-400">
                    {t("active learners worldwide")}
                  </p>
                </div>
              </div>

              <div className="hidden sm:block h-8 w-px bg-slate-200 dark:bg-white/10" />

              {/* Star Rating */}
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-900 dark:text-white text-sm">
                  4.9
                </span>
                <div className="flex items-center gap-0.5 text-amber-400">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Orbital Graphic & Floating Progress Cards */}
          <div className="lg:col-span-5 relative flex items-center justify-center min-h-[380px] sm:min-h-[440px]">
            {/* Concentric Orbit Rings */}
            <div className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-full border border-indigo-500/15 dark:border-white/10 flex items-center justify-center">
              <div className="w-52 h-52 sm:w-72 sm:h-72 rounded-full border border-indigo-500/20 dark:border-indigo-400/15 bg-indigo-500/5 flex items-center justify-center">
                {/* Center Bitcoin Sphere */}
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-br from-indigo-500 via-purple-500 to-indigo-700 shadow-2xl shadow-purple-600/35 dark:shadow-purple-600/50 flex items-center justify-center border border-white/25">
                  <span className="text-4xl sm:text-5xl font-extrabold text-white">
                    ₿
                  </span>
                </div>
              </div>

              {/* Orbiting Pink Token Badge (Top) */}
              <div className="absolute -top-4 left-1/4 w-12 h-12 rounded-full bg-gradient-to-br from-pink-500 to-rose-500 p-1 shadow-lg shadow-pink-500/30 flex items-center justify-center">
                <div className="w-full h-full rounded-full border-2 border-white/80 flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full border-2 border-white" />
                </div>
              </div>

              {/* Orbiting Cyan Diamond Badge (Right) */}
              <div className="absolute top-1/3 -right-5 w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 to-teal-500 shadow-lg shadow-cyan-500/30 flex items-center justify-center">
                <div className="w-4 h-4 bg-white rotate-45 rounded-[2px]" />
              </div>

              {/* Floating Card 1: 7 Day Streak */}
              <div className="animate-float-slow absolute bottom-14 -left-4 sm:-left-10 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-100 dark:border-slate-800 rounded-2xl px-4 py-3 shadow-xl dark:shadow-2xl flex items-center gap-3 min-w-[175px]">
                <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 font-extrabold text-base flex items-center justify-center">
                  7
                </div>
                <div>
                  <p className="text-[11px] font-medium text-slate-400">
                    {t("Day streak")}
                  </p>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-100">
                    {t("Keep it going!")}
                  </p>
                </div>
              </div>

              {/* Floating Card 2: Course Progress */}
              <div className="animate-float-delayed absolute -bottom-6 right-0 sm:-right-4 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-100 dark:border-slate-800 rounded-2xl px-4 py-3 shadow-xl dark:shadow-2xl flex items-center gap-3 min-w-[185px]">
                <div className="w-9 h-9 rounded-full border-[3px] border-indigo-200 dark:border-indigo-900 border-t-indigo-600 dark:border-t-indigo-400 flex items-center justify-center" />
                <div>
                  <p className="text-[11px] font-medium text-slate-400">
                    {t("Your progress")}
                  </p>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-100">
                    {t("72% complete")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom-Right Help Button */}
      <button
        type="button"
        aria-label={t("Help and disclaimers")}
        className="fixed bottom-5 right-5 w-10 h-10 rounded-full bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 shadow-lg flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
      >
        <HelpCircle className="w-5 h-5" />
      </button>
    </section>
  );
}