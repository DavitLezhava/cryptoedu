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

interface FeatureItem {
  id: string;
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
}

const FEATURES: FeatureItem[] = [
  {
    id: "structured-learning",
    title: "Structured learning",
    description:
      "Follow guided paths from essential concepts to advanced topics.",
    href: "#paths",
    icon: BookOpen,
  },
  {
    id: "safe-responsible",
    title: "Safe & responsible",
    description:
      "Learn security, risk awareness, and good habits from day one.",
    href: "#safety",
    icon: Shield,
  },
  {
    id: "track-progress",
    title: "Track your progress",
    description:
      "Build momentum with clear milestones and course completion.",
    href: "#progress",
    icon: Circle,
  },
  {
    id: "learn-together",
    title: "Learn together",
    description:
      "Ask questions and grow with a global community of learners.",
    href: "#community",
    icon: Users,
  },
];

export default function FeaturesSection() {
  return (
    <section
      id="features"
      className="bg-[#F8FAFC] text-slate-900 pb-24 pt-6 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Eyebrow[cite: 4] */}
        <p className="text-xs font-bold tracking-widest uppercase text-[#635BFF] mb-2">
          LEARN WITH CONFIDENCE
        </p>

        {/* Heading & Subtitle[cite: 4] */}
        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A]">
            Everything you need to get started
          </h2>
          <p className="mt-2.5 text-base sm:text-lg text-slate-500">
            Practical resources that turn complex ideas into knowledge you can use.
          </p>
        </div>

        {/* 2x2 Feature Cards Grid[cite: 4] */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.id}
                className="group bg-white rounded-2xl border border-slate-200/80 p-8 sm:p-9 shadow-2xs hover:shadow-md hover:border-indigo-200 transition-all"
              >
                {/* Soft Lavender Icon Box[cite: 4] */}
                <div className="w-12 h-12 rounded-xl bg-indigo-50 text-[#635BFF] flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                  <Icon className="w-5 h-5 stroke-[2]" />
                </div>

                {/* Card Title[cite: 4] */}
                <h3 className="text-xl font-bold text-[#0F172A]">
                  {feature.title}
                </h3>

                {/* Card Description[cite: 4] */}
                <p className="mt-2 text-sm sm:text-base text-slate-500 leading-relaxed">
                  {feature.description}
                </p>

                {/* Learn More Link[cite: 4] */}
                <a
                  href={feature.href}
                  className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-[#635BFF] hover:text-[#4F46E5] transition-colors"
                >
                  <span>Learn more</span>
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