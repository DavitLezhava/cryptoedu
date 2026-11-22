"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { usePreferences } from "@/lib/preferences";

type TopicIconType = "bitcoin" | "diamond" | "hexagon" | "infinity";

interface TopicItem {
  id: string;
  labelKey: string;
  href: string;
  iconType: TopicIconType;
}

const TOPICS: TopicItem[] = [
  { id: "bitcoin", labelKey: "Bitcoin", href: "/courses", iconType: "bitcoin" },
  { id: "ethereum", labelKey: "Ethereum", href: "/courses", iconType: "diamond" },
  { id: "blockchain", labelKey: "Blockchain", href: "/courses", iconType: "hexagon" },
  { id: "defi", labelKey: "DeFi", href: "/courses", iconType: "infinity" },
  { id: "web3", labelKey: "Web3", href: "/courses", iconType: "bitcoin" },
  { id: "wallet-security", labelKey: "Wallet Security", href: "/courses", iconType: "diamond" },
  { id: "nfts", labelKey: "NFTs", href: "/news", iconType: "hexagon" },
  { id: "stablecoins", labelKey: "Stablecoins", href: "/news", iconType: "infinity" },
];

function TopicIcon({ type }: { type: TopicIconType }) {
  switch (type) {
    case "bitcoin":
      return <span className="text-sm font-bold leading-none">₿</span>;
    case "diamond":
      return (
        <span className="w-2.5 h-2.5 bg-[#7C3AED] dark:bg-[#8B5CF6] rotate-45 rounded-[1px]" />
      );
    case "hexagon":
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none">
          <path
            d="M12 3L19.8 7.5V16.5L12 21L4.2 16.5V7.5L12 3Z"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "infinity":
      return <span className="text-base font-bold leading-none">∞</span>;
  }
}

export default function PopularTopics() {
  const { t } = usePreferences();

  return (
    <section
      id="topics"
      className="bg-slate-50 dark:bg-[#0B0D1E] text-slate-900 dark:text-white py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-200/80 dark:border-indigo-500/15 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Eyebrow & Heading */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold tracking-widest uppercase text-[#7C3AED] dark:text-[#8B5CF6] mb-3">
              {t("POPULAR TOPICS")}
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
              {t("Explore the world of digital finance")}
            </h2>
          </div>

          {/* Right Column: 2x4 Topic Cards Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {TOPICS.map((topic) => (
              <Link
                key={topic.id}
                href={topic.href}
                className="group flex items-center justify-between bg-white dark:bg-[#101429] rounded-2xl border border-slate-200/90 dark:border-indigo-500/15 px-5 py-4 shadow-2xs dark:shadow-none hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-500/35 transition-all"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-indigo-50 dark:bg-[#1C193A] border border-indigo-100 dark:border-indigo-500/20 text-[#7C3AED] dark:text-[#8B5CF6] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <TopicIcon type={topic.iconType} />
                  </div>
                  <span className="text-sm sm:text-base font-bold text-slate-900 dark:text-white group-hover:text-[#7C3AED] dark:group-hover:text-[#A78BFA] transition-colors">
                    {t(topic.labelKey)}
                  </span>
                </div>

                <ChevronRight className="w-4 h-4 text-slate-400 dark:text-slate-500 group-hover:text-[#7C3AED] dark:group-hover:text-[#A78BFA] group-hover:translate-x-0.5 transition-all" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}