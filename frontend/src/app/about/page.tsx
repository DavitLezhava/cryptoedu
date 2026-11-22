"use client";

import React from "react";
import {
  Sparkles,
  Globe,
  BookOpen,
  ShieldCheck,
  Layers,
  Languages,
} from "lucide-react";
import { usePreferences } from "@/lib/preferences";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

interface WhyChooseItem {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}

export default function AboutPage() {
  const { t } = usePreferences();

  const whyChooseItems: WhyChooseItem[] = [
    {
      icon: BookOpen,
      title: t("Made for beginners"),
      description: t("Clear explanations start with what you know."),
    },
    {
      icon: ShieldCheck,
      title: t("Balanced & responsible"),
      description: t("Education first, without hype or financial advice."),
    },
    {
      icon: Layers,
      title: t("Expert-led curriculum"),
      description: t("Structured content reviewed for clarity and accuracy."),
    },
    {
      icon: Languages,
      title: t("Global by design"),
      description: t("Eight languages and an inclusive community."),
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#0B0D1E] text-slate-900 dark:text-white transition-colors duration-300">
      <Navbar />

      {/* Hero Section with Grid + Purple Glow */}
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
            {t("ABOUT CRYPTOLEARN")}
          </p>

          <h1 className="mt-3 text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.08] text-slate-900 dark:text-white">
            {t("Empowering Everyone Through Crypto")}
            <span className="block mt-1">{t("Education")}</span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-300/90 max-w-2xl mx-auto">
            {t(
              "We make the ideas shaping digital finance clear, practical, and accessible to everyone."
            )}
          </p>
        </div>
      </section>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-20 sm:space-y-24">
        {/* Our Story + Visual Card */}
        <section
          aria-labelledby="our-story-heading"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
        >
          <div className="lg:col-span-5 space-y-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#7C3AED] dark:text-[#8B5CF6]">
              {t("OUR STORY")}
            </p>

            <h2
              id="our-story-heading"
              className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-[1.15] text-slate-900 dark:text-white"
            >
              {t("Clarity in a fast-moving world")}
            </h2>

            <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300/90">
              {t(
                "CryptoLearn was created around a simple belief: everyone deserves the opportunity to understand the technologies transforming money, ownership, and the internet."
              )}
            </p>

            <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300/90">
              {t(
                "Instead of overwhelming jargon or hype, we focus on structured, plain-language education and practical knowledge—so you can make informed decisions with confidence."
              )}
            </p>
          </div>

          {/* Right Purple Card with Floating Stat Badges */}
          <div className="lg:col-span-7">
            <div className="relative rounded-3xl min-h-[300px] sm:min-h-[340px] bg-gradient-to-br from-[#2B1F68] via-[#3A2585] to-[#231954] dark:from-[#261B5E] dark:via-[#342178] dark:to-[#1E1549] border border-indigo-400/20 p-6 sm:p-8 flex items-center justify-center overflow-hidden shadow-xl">
              {/* Top-Right Badge: 50K+ Learners */}
              <div className="absolute top-6 right-6 sm:top-8 sm:right-8 rounded-2xl bg-white text-slate-900 px-4 py-2.5 shadow-lg">
                <div className="text-base sm:text-lg font-extrabold leading-tight">
                  50K+
                </div>
                <div className="text-[11px] font-medium text-slate-500">
                  {t("Learners")}
                </div>
              </div>

              {/* Center Emblem */}
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white/15 border border-white/25 backdrop-blur-sm flex items-center justify-center text-white text-4xl sm:text-5xl font-bold shadow-2xl">
                ₿
              </div>

              {/* Bottom-Left Badge: 120+ Countries */}
              <div className="absolute bottom-6 left-6 sm:bottom-8 sm:left-8 rounded-2xl bg-white text-slate-900 px-4 py-2.5 shadow-lg">
                <div className="text-base sm:text-lg font-extrabold leading-tight">
                  120+
                </div>
                <div className="text-[11px] font-medium text-slate-500">
                  {t("Countries")}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision Cards */}
        <section
          aria-label={t("Mission and vision")}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {/* Mission Card */}
          <div className="rounded-2xl bg-white dark:bg-[#101429] border border-slate-200/90 dark:border-indigo-500/15 p-7 sm:p-8 shadow-sm dark:shadow-none">
            <div className="w-11 h-11 rounded-xl bg-indigo-50 dark:bg-[#1C193A] border border-indigo-100 dark:border-indigo-500/20 flex items-center justify-center text-[#7C3AED] dark:text-[#8B5CF6] mb-6">
              <Sparkles className="w-5 h-5" />
            </div>

            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#7C3AED] dark:text-[#8B5CF6]">
              {t("OUR MISSION")}
            </p>

            <h2 className="mt-2.5 text-2xl sm:text-[26px] font-extrabold tracking-tight text-slate-900 dark:text-white">
              {t("Make crypto education accessible to all.")}
            </h2>

            <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">
              {t(
                "We break down barriers with free foundational courses, inclusive language, and learning experiences built around real people."
              )}
            </p>
          </div>

          {/* Vision Card */}
          <div className="rounded-2xl bg-white dark:bg-[#101429] border border-slate-200/90 dark:border-indigo-500/15 p-7 sm:p-8 shadow-sm dark:shadow-none">
            <div className="w-11 h-11 rounded-xl bg-indigo-50 dark:bg-[#1C193A] border border-indigo-100 dark:border-indigo-500/20 flex items-center justify-center text-[#7C3AED] dark:text-[#8B5CF6] mb-6">
              <Globe className="w-5 h-5" />
            </div>

            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#7C3AED] dark:text-[#8B5CF6]">
              {t("OUR VISION")}
            </p>

            <h2 className="mt-2.5 text-2xl sm:text-[26px] font-extrabold tracking-tight text-slate-900 dark:text-white">
              {t("A future shaped by informed participation.")}
            </h2>

            <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">
              {t(
                "We envision a world where anyone can confidently understand and engage with open, digital financial systems."
              )}
            </p>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section
          aria-labelledby="why-choose-us-heading"
          className="space-y-8"
        >
          <div className="space-y-2.5">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#7C3AED] dark:text-[#8B5CF6]">
              {t("WHY CHOOSE US")}
            </p>

            <h2
              id="why-choose-us-heading"
              className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white"
            >
              {t("Learn differently. Understand deeply.")}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {whyChooseItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl bg-white dark:bg-[#101429] border border-slate-200/90 dark:border-indigo-500/15 p-6 sm:p-7 shadow-sm dark:shadow-none transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-indigo-50 dark:bg-[#1C193A] border border-indigo-100 dark:border-indigo-500/20 flex items-center justify-center text-[#7C3AED] dark:text-[#8B5CF6] mb-6">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}