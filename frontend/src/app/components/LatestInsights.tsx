"use client";

import React from "react";
import { ArrowRight } from "lucide-react";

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

const INSIGHTS: InsightArticle[] = [
  {
    id: "bitcoin-fixed-supply",
    category: "Bitcoin",
    date: "Mar 18, 2026",
    title: "Why Bitcoin's Fixed Supply Changes the Conversation",
    excerpt:
      "A beginner-friendly look at scarcity, issuance, and the 21 million limit.",
    href: "#insight-bitcoin-fixed-supply",
    gradientClass: "from-[#E66400] via-[#F28C00] to-[#F7B500]",
    iconType: "bitcoin",
  },
  {
    id: "ethereum-settlement-layer",
    category: "Ethereum",
    date: "Mar 16, 2026",
    title: "Ethereum: The Global Settlement Layer Explained",
    excerpt:
      "How Ethereum coordinates applications and value across the open internet.",
    href: "#insight-ethereum-settlement-layer",
    gradientClass: "from-[#17288C] via-[#1D3FC4] to-[#295CE6]",
    iconType: "diamond",
  },
  {
    id: "defi-without-jargon",
    category: "DeFi",
    date: "Mar 14, 2026",
    title: "DeFi Without the Jargon: A Practical Guide",
    excerpt:
      "Understand lending, swapping, and liquidity through real-world analogies.",
    href: "#insight-defi-without-jargon",
    gradientClass: "from-[#9B1C6E] via-[#C4277A] to-[#E03B8B]",
    iconType: "infinity",
  },
];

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
  return (
    <section
      id="insights"
      className="bg-[#F8FAFC] text-slate-900 pb-24 pt-4 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Eyebrow */}
        <p className="text-xs font-bold tracking-widest uppercase text-[#635BFF] mb-2">
          STAY INFORMED
        </p>

        {/* Section Header + Link */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A]">
              Latest crypto insights
            </h2>
            <p className="mt-2 text-base text-slate-500">
              Clear, balanced updates without the hype.
            </p>
          </div>

          <a
            href="#news-hub"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#635BFF] hover:text-[#4F46E5] transition-colors shrink-0"
          >
            <span>Visit news hub</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Insights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {INSIGHTS.map((article) => (
            <article
              key={article.id}
              className="group bg-white rounded-2xl border border-slate-200/80 shadow-2xs hover:shadow-md transition-all overflow-hidden flex flex-col"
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
                    <span className="font-semibold text-[#635BFF]">
                      {article.category}
                    </span>
                    <time className="text-slate-400 tabular-nums">
                      {article.date}
                    </time>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl font-bold text-[#0F172A] group-hover:text-[#635BFF] transition-colors leading-snug">
                    {article.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="mt-2.5 text-sm sm:text-base text-slate-500 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                {/* Read More Link */}
                <div className="mt-6 pt-2">
                  <a
                    href={article.href}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#635BFF] hover:text-[#4F46E5] transition-colors"
                  >
                    <span>Read more</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}