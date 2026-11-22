"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { usePreferences } from "@/lib/preferences";

interface InsightArticle {
  id: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  href: string;
  gradientClass: string;
  iconType: "bitcoin" | "diamond" | "infinity";
}

function InsightBannerArtwork({ type }: { type: InsightArticle["iconType"] }) {
  if (type === "bitcoin") {
    return (
      <>
        <div className="w-40 h-40 rounded-full border border-white/15 flex items-center justify-center">
          <div className="w-28 h-28 rounded-full border border-white/20 flex items-center justify-center">
            <span className="text-4xl sm:text-5xl font-bold text-white select-none">
              ₿
            </span>
          </div>
        </div>
      </>
    );
  }

  if (type === "diamond") {
    return (
      <div className="relative w-40 h-40 flex items-center justify-center">
        <div className="w-28 h-28 border border-white/15 rotate-45 flex items-center justify-center">
          <div className="w-16 h-16 border border-white/20 flex items-center justify-center">
            <div className="w-6 h-6 bg-white -rotate-45 rounded-[2px] shadow-xs" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-40 h-40 flex items-center justify-center">
      <div className="w-28 h-28 border border-white/15 rotate-45 flex items-center justify-center">
        <div className="w-20 h-20 border border-white/20 flex items-center justify-center">
          <span className="text-4xl font-semibold text-white -rotate-45 select-none leading-none">
            ∞
          </span>
        </div>
      </div>
    </div>
  );
}

export default function LatestInsights() {
  const { t } = usePreferences();

  const insights: InsightArticle[] = [
    {
      id: "bitcoin-fixed-supply",
      category: t("Bitcoin"),
      date: "Mar 18, 2026",
      title: t("Why Bitcoin's Fixed Supply Changes the Conversation"),
      excerpt: t(
        "A beginner-friendly look at scarcity, issuance, and the 21 million limit."
      ),
      href: "/news",
      gradientClass: "from-[#E66400] via-[#F28C00] to-[#F7B500]",
      iconType: "bitcoin",
    },
    {
      id: "ethereum-settlement-layer",
      category: t("Ethereum"),
      date: "Mar 16, 2026",
      title: t("Ethereum: The Global Settlement Layer Explained"),
      excerpt: t(
        "How Ethereum coordinates applications and value across the open internet."
      ),
      href: "/news",
      gradientClass: "from-[#17288C] via-[#1D3FC4] to-[#295CE6]",
      iconType: "diamond",
    },
    {
      id: "defi-without-jargon",
      category: t("DeFi"),
      date: "Mar 14, 2026",
      title: t("DeFi Without the Jargon: A Practical Guide"),
      excerpt: t(
        "Understand lending, swapping, and liquidity through real-world analogies."
      ),
      href: "/news",
      gradientClass: "from-[#9B1C6E] via-[#C4277A] to-[#E03B8B]",
      iconType: "infinity",
    },
  ];

  return (
    <section
      id="insights"
      className="bg-slate-50 dark:bg-[#0B0D1E] text-slate-900 dark:text-white pb-24 pt-4 px-4 sm:px-6 lg:px-8 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto">
        {/* Eyebrow */}
        <p className="text-xs font-bold tracking-widest uppercase text-[#7C3AED] dark:text-[#8B5CF6] mb-2">
          {t("STAY INFORMED")}
        </p>

        {/* Section Header + Link */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {t("Latest crypto insights")}
            </h2>
            <p className="mt-2 text-base text-slate-600 dark:text-slate-400">
              {t("Clear, balanced updates without the hype.")}
            </p>
          </div>

          <Link
            href="/news"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7C3AED] dark:text-[#8B5CF6] hover:text-[#6D28D9] dark:hover:text-[#A78BFA] transition-colors shrink-0"
          >
            <span>{t("Visit news hub")}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Insights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {insights.map((article) => (
            <article
              key={article.id}
              className="group bg-white dark:bg-[#101429] rounded-2xl border border-slate-200/90 dark:border-indigo-500/15 shadow-2xs dark:shadow-none hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-500/35 transition-all overflow-hidden flex flex-col"
            >
              {/* Top Gradient Banner */}
              <div
                className={`relative h-56 sm:h-64 bg-gradient-to-br ${article.gradientClass} overflow-hidden flex items-center justify-center`}
              >
                <InsightBannerArtwork type={article.iconType} />
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  {/* Category + Date */}
                  <div className="flex items-center justify-between gap-3 mb-3 text-xs">
                    <span className="font-semibold text-[#7C3AED] dark:text-[#8B5CF6]">
                      {article.category}
                    </span>
                    <time className="text-slate-500 dark:text-slate-400 tabular-nums">
                      {article.date}
                    </time>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white group-hover:text-[#7C3AED] dark:group-hover:text-[#A78BFA] transition-colors leading-snug">
                    {article.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                {/* Read More Link */}
                <div className="mt-6 pt-2">
                  <Link
                    href={article.href}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7C3AED] dark:text-[#8B5CF6] hover:text-[#6D28D9] dark:hover:text-[#A78BFA] transition-colors"
                  >
                    <span>{t("Read more")}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}