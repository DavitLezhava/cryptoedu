"use client";

import React from "react";
import {
  BookOpen,
  Shield,
  Circle,
  Users,
  ChevronRight,
  LucideIcon,
} from "lucide-react";
import { usePreferences } from "@/lib/preferences";

interface FeatureItem {
  id: string;
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
}

export default function FeaturesSection() {
  const { t } = usePreferences();

  const features: FeatureItem[] = [
    {
      id: "structured-learning",
      title: t("Structured learning"),
      description: t(
        "Follow guided paths from essential concepts to advanced topics."
      ),
      href: "/courses",
      icon: BookOpen,
    },
    {
      id: "safe-responsible",
      title: t("Safe & responsible"),
      description: t(
        "Learn security, risk awareness, and good habits from day one."
      ),
      href: "/about",
      icon: Shield,
    },
    {
      id: "track-progress",
      title: t("Track your progress"),
      description: t(
        "Build momentum with clear milestones and course completion."
      ),
      href: "/subscriptions",
      icon: Circle,
    },
    {
      id: "learn-together",
      title: t("Learn together"),
      description: t(
        "Ask questions and grow with a global community of learners."
      ),
      href: "#community",
      icon: Users,
    },
  ];

  return (
    <section
      id="features"
      className="bg-slate-50 dark:bg-[#0B0D1E] text-slate-900 dark:text-white pb-24 pt-6 px-4 sm:px-6 lg:px-8 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto">
        {/* Eyebrow */}
        <p className="text-xs font-bold tracking-widest uppercase text-[#7C3AED] dark:text-[#8B5CF6] mb-2">
          {t("LEARN WITH CONFIDENCE")}
        </p>

        {/* Heading & Subtitle */}
        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {t("Everything you need to get started")}
          </h2>
          <p className="mt-2.5 text-base sm:text-lg text-slate-600 dark:text-slate-400">
            {t(
              "Practical resources that turn complex ideas into knowledge you can use."
            )}
          </p>
        </div>

        {/* 2x2 Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.id}
                className="group bg-white dark:bg-[#101429] rounded-2xl border border-slate-200/90 dark:border-indigo-500/15 p-8 sm:p-9 shadow-2xs dark:shadow-none hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-500/35 transition-all"
              >
                {/* Icon Box */}
                <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-[#1C193A] border border-indigo-100 dark:border-indigo-500/20 text-[#7C3AED] dark:text-[#8B5CF6] flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                  <Icon className="w-5 h-5 stroke-[2]" />
                </div>

                {/* Card Title */}
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  {feature.title}
                </h3>

                {/* Card Description */}
                <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                  {feature.description}
                </p>

                {/* Learn More Link */}
                <a
                  href={feature.href}
                  className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-[#7C3AED] dark:text-[#8B5CF6] hover:text-[#6D28D9] dark:hover:text-[#A78BFA] transition-colors"
                >
                  <span>{t("Learn more")}</span>
                  <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}