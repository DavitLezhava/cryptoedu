"use client";

import React from "react";
import { ArrowRight } from "lucide-react";

interface CommunityStat {
  value: string;
  label: string;
}

const COMMUNITY_STATS: CommunityStat[] = [
  { value: "50K+", label: "Members" },
  { value: "120+", label: "Countries" },
  { value: "24/7", label: "Learning" },
];

export default function CommunityBanner() {
  return (
    <section
      id="community"
      className="bg-[#F8FAFC] py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#141736] via-[#211E56] to-[#3B2378] px-8 py-12 sm:px-14 sm:py-16 shadow-xl">
          {/* Subtle Ambient Glow */}
          <div className="pointer-events-none absolute -right-16 -bottom-16 w-80 h-80 rounded-full bg-purple-500/20 blur-3xl" />

          <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-10">
            {/* Left Column: Eyebrow, Heading, Subtitle, Cyan CTA[cite: 8] */}
            <div className="max-w-xl">
              <p className="text-xs font-bold tracking-widest uppercase text-[#38BDF8] mb-3">
                LEARN. CONNECT. GROW TOGETHER.
              </p>

              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-white leading-[1.15]">
                Join a community building the future
              </h2>

              <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
                Connect with curious learners, industry experts, and builders
                from around the world.
              </p>

              <div className="mt-8">
                <a
                  href="#join-community"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#00C2D1] hover:bg-[#06D6E6] text-[#0F172A] font-bold text-sm sm:text-base shadow-lg shadow-cyan-500/20 transition-all"
                >
                  <span>Join our community</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </a>
              </div>
            </div>

            {/* Right Column: 3 Key Stats[cite: 8] */}
            <div className="grid grid-cols-3 gap-6 sm:gap-10 lg:gap-12 shrink-0">
              {COMMUNITY_STATS.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
                    {stat.value}
                  </p>
                  <p className="mt-1.5 text-xs sm:text-sm font-medium text-slate-300">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}