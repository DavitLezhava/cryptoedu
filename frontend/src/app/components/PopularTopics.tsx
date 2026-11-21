"use client";

import React from "react";
import { ChevronRight } from "lucide-react";

type TopicIconType = "bitcoin" | "diamond" | "hexagon" | "infinity";

interface TopicItem {
  id: string;
  label: string;
  href: string;
  iconType: TopicIconType;
}

const TOPICS: TopicItem[] = [
  { id: "bitcoin", label: "Bitcoin", href: "#topic-bitcoin", iconType: "bitcoin" },
  { id: "ethereum", label: "Ethereum", href: "#topic-ethereum", iconType: "diamond" },
  { id: "blockchain", label: "Blockchain", href: "#topic-blockchain", iconType: "hexagon" },
  { id: "defi", label: "DeFi", href: "#topic-defi", iconType: "infinity" },
  { id: "web3", label: "Web3", href: "#topic-web3", iconType: "bitcoin" },
  { id: "wallet-security", label: "Wallet Security", href: "#topic-wallet-security", iconType: "diamond" },
  { id: "nfts", label: "NFTs", href: "#topic-nfts", iconType: "hexagon" },
  { id: "stablecoins", label: "Stablecoins", href: "#topic-stablecoins", iconType: "infinity" },
];

function TopicIcon({ type }: { type: TopicIconType }) {
  switch (type) {
    case "bitcoin":
      return <span className="text-sm font-bold leading-none">₿</span>;
    case "diamond":
      return <span className="w-2.5 h-2.5 bg-[#635BFF] rotate-45 rounded-[1px]" />;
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
  return (
    <section
      id="topics"
      className="bg-[#F8FAFC] text-slate-900 py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-200/60"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Eyebrow & Heading[cite: 7] */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold tracking-widest uppercase text-[#635BFF] mb-3">
              POPULAR TOPICS
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0F172A] leading-[1.15]">
              Explore the world of digital finance
            </h2>
          </div>

          {/* Right Column: 2x4 Topic Cards Grid[cite: 7] */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {TOPICS.map((topic) => (
              <a
                key={topic.id}
                href={topic.href}
                className="group flex items-center justify-between bg-white rounded-2xl border border-slate-200/80 px-5 py-4 shadow-2xs hover:shadow-md hover:border-indigo-200 transition-all"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-indigo-50 text-[#635BFF] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <TopicIcon type={topic.iconType} />
                  </div>
                  <span className="text-sm sm:text-base font-bold text-[#0F172A] group-hover:text-[#635BFF] transition-colors">
                    {topic.label}
                  </span>
                </div>

                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#635BFF] group-hover:translate-x-0.5 transition-all" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}