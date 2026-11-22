"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  Infinity as InfinityIcon,
  Target,
  Hexagon,
  ArrowUpRight,
  X,
  Clock,
} from "lucide-react";
import { usePreferences } from "@/lib/preferences";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

type CategoryId =
  | "All"
  | "Bitcoin"
  | "Ethereum"
  | "Blockchain"
  | "DeFi"
  | "Web3"
  | "Market Insights";

interface ArticleItem {
  id: string;
  category: Exclude<CategoryId, "All">;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  body: string[];
  gradient: string;
  visualType: "bitcoin" | "ethereum" | "defi" | "web3" | "blockchain" | "market";
}

const CATEGORIES: CategoryId[] = [
  "All",
  "Bitcoin",
  "Ethereum",
  "Blockchain",
  "DeFi",
  "Web3",
  "Market Insights",
];

export default function NewsPage() {
  const { t } = usePreferences();

  const [selectedCategory, setSelectedCategory] = useState<CategoryId>("All");
  const [activeArticle, setActiveArticle] = useState<ArticleItem | null>(null);

  const featuredArticle: ArticleItem = {
    id: "featured-digital-money",
    category: "Market Insights",
    date: "Mar 20, 2026",
    readTime: t("8 min read"),
    title: t("A Beginner’s Guide to the Next Era of Digital Money"),
    excerpt: t(
      "What cryptocurrency means, why it exists, and how to approach this evolving space with confidence and curiosity."
    ),
    body: [
      t(
        "Digital money is built on open, verifiable networks that allow people to transfer value across borders without relying on a single central intermediary."
      ),
      t(
        "Understanding the fundamentals—how public ledgers record transactions, why cryptographic keys secure ownership, and what differentiates major networks—helps learners separate lasting utility from short-term market noise."
      ),
      t(
        "Approaching crypto with curiosity and clear risk awareness starts with mastering the basics before exploring specialized applications."
      ),
    ],
    gradient: "from-[#6D28D9] via-[#7C3AED] to-[#A855F7]",
    visualType: "bitcoin",
  };

  const articles: ArticleItem[] = [
    {
      id: "bitcoin-fixed-supply",
      category: "Bitcoin",
      date: "Mar 18, 2026",
      readTime: t("6 min read"),
      title: t("Why Bitcoin's Fixed Supply Changes the Conversation"),
      excerpt: t(
        "A beginner-friendly look at scarcity, issuance, and the 21 million limit."
      ),
      body: [
        t(
          "Unlike traditional currencies whose supply can expand through policy decisions, Bitcoin enforces a predictable issuance schedule capped at 21 million coins."
        ),
        t(
          "Roughly every four years, the block reward paid to miners is cut in half—an event known as the halving—gradually slowing the rate at which new bitcoins enter circulation."
        ),
      ],
      gradient: "from-[#EA580C] via-[#F97316] to-[#F59E0B]",
      visualType: "bitcoin",
    },
    {
      id: "ethereum-settlement-layer",
      category: "Ethereum",
      date: "Mar 16, 2026",
      readTime: t("7 min read"),
      title: t("Ethereum: The Global Settlement Layer Explained"),
      excerpt: t(
        "How Ethereum coordinates applications and value across the open internet."
      ),
      body: [
        t(
          "Ethereum extends blockchain technology beyond simple peer-to-peer transfers by enabling programmable smart contracts that execute automatically when conditions are met."
        ),
        t(
          "Today, Ethereum serves as a foundational settlement layer for decentralized applications, digital assets, and layer-2 scaling networks."
        ),
      ],
      gradient: "from-[#1D4ED8] via-[#2563EB] to-[#3B82F6]",
      visualType: "ethereum",
    },
    {
      id: "defi-without-jargon",
      category: "DeFi",
      date: "Mar 14, 2026",
      readTime: t("5 min read"),
      title: t("DeFi Without the Jargon: A Practical Guide"),
      excerpt: t(
        "Understand lending, swapping, and liquidity through real-world analogies."
      ),
      body: [
        t(
          "Decentralized Finance (DeFi) recreates core financial primitives—such as lending, borrowing, and asset exchange—using transparent smart contracts instead of traditional intermediaries."
        ),
        t(
          "By comparing liquidity pools to community-funded currency exchange booths, newcomers can grasp how automated market makers operate without complex math."
        ),
      ],
      gradient: "from-[#BE185D] via-[#DB2777] to-[#EC4899]",
      visualType: "defi",
    },
    {
      id: "digital-ownership-web3",
      category: "Web3",
      date: "Mar 11, 2026",
      readTime: t("6 min read"),
      title: t("What Digital Ownership Means for Web3"),
      excerpt: t(
        "From identity to creator economies, discover how ownership is evolving."
      ),
      body: [
        t(
          "In earlier eras of the web, accounts, content, and digital items lived inside platform-controlled databases."
        ),
        t(
          "Web3 introduces portable cryptographic wallets and verifiable digital assets so users and creators can carry their identity and creations across applications."
        ),
      ],
      gradient: "from-[#5B21B6] via-[#7C3AED] to-[#8B5CF6]",
      visualType: "web3",
    },
    {
      id: "blockchains-reach-agreement",
      category: "Blockchain",
      date: "Mar 8, 2026",
      readTime: t("7 min read"),
      title: t("How Blockchains Reach Agreement"),
      excerpt: t(
        "Proof of work, proof of stake, and consensus made clear for everyone."
      ),
      body: [
        t(
          "Without a central administrator, thousands of independent computers still need a reliable way to agree on which transactions are valid."
        ),
        t(
          "Consensus mechanisms such as Proof of Work and Proof of Stake align economic incentives so honest participation keeps the shared ledger secure."
        ),
      ],
      gradient: "from-[#0E7490] via-[#0891B2] to-[#06B6D4]",
      visualType: "blockchain",
    },
    {
      id: "reading-crypto-markets",
      category: "Market Insights",
      date: "Mar 5, 2026",
      readTime: t("5 min read"),
      title: t("Reading Crypto Markets Responsibly"),
      excerpt: t(
        "A calm, educational framework for interpreting volatility and market cycles."
      ),
      body: [
        t(
          "Crypto markets operate 24/7 globally and can experience sharp price swings driven by liquidity, macro news, and sentiment."
        ),
        t(
          "Focusing on long-term fundamentals, verifiable on-chain activity, and disciplined learning helps avoid emotional decision-making."
        ),
      ],
      gradient: "from-[#047857] via-[#059669] to-[#10B981]",
      visualType: "market",
    },
  ];

  const filteredArticles = useMemo(() => {
    if (selectedCategory === "All") return articles;
    return articles.filter((item) => item.category === selectedCategory);
  }, [selectedCategory, articles]);

  function renderBannerGraphic(visualType: ArticleItem["visualType"]) {
    return (
      <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
        {/* Subtle concentric geometric frame */}
        <div className="pointer-events-none absolute w-40 h-40 rotate-45 border border-white/15 rounded-2xl" />
        <div className="pointer-events-none absolute w-56 h-56 rotate-45 border border-white/10 rounded-3xl" />

        {visualType === "bitcoin" && (
          <span className="relative text-white text-5xl font-extrabold select-none drop-shadow">
            ₿
          </span>
        )}
        {visualType === "ethereum" && (
          <span className="relative w-8 h-8 rotate-45 bg-white rounded-[3px] shadow" />
        )}
        {visualType === "defi" && (
          <InfinityIcon className="relative w-12 h-12 text-white stroke-[2.2]" />
        )}
        {visualType === "web3" && (
          <Target className="relative w-11 h-11 text-white stroke-[2.2]" />
        )}
        {visualType === "blockchain" && (
          <Hexagon className="relative w-11 h-11 text-white stroke-[2.5]" />
        )}
        {visualType === "market" && (
          <ArrowUpRight className="relative w-12 h-12 text-white stroke-[2.6]" />
        )}
      </div>
    );
  }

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

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#7C3AED] dark:text-[#8B5CF6]">
            {t("KNOWLEDGE OVER NOISE")}
          </p>

          <h1 className="mt-3 text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {t("Crypto News & Insights")}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300/90 max-w-2xl mx-auto">
            {t(
              "Stay current with thoughtful reporting, useful explainers, and balanced market context."
            )}
          </p>
        </div>
      </section>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-12">
        {/* Featured Story Card */}
        <section aria-label={t("Featured story")}>
          <div className="rounded-3xl bg-white dark:bg-[#101429] border border-slate-200/90 dark:border-indigo-500/15 p-5 sm:p-8 shadow-sm dark:shadow-none grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
            {/* Left Purple Visual Card */}
            <div
              className={`lg:col-span-5 h-60 sm:h-72 rounded-2xl bg-gradient-to-br ${featuredArticle.gradient} relative overflow-hidden flex items-center justify-center shadow-lg`}
            >
              <div className="pointer-events-none absolute w-56 h-56 rounded-full border border-white/15" />
              <div className="pointer-events-none absolute w-80 h-80 rounded-full border border-white/10" />
              <span className="relative text-white text-6xl sm:text-7xl font-extrabold select-none drop-shadow">
                ₿
              </span>
            </div>

            {/* Right Story Content */}
            <div className="lg:col-span-7 space-y-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#7C3AED] dark:text-[#8B5CF6]">
                {t("FEATURED STORY")}
              </p>

              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-tight leading-[1.15] text-slate-900 dark:text-white">
                {featuredArticle.title}
              </h2>

              <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300/90">
                {featuredArticle.excerpt}
              </p>

              <div className="pt-1 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#7C3AED] dark:text-[#8B5CF6]">
                  {t(featuredArticle.category)}
                </span>
                <span className="text-slate-500 dark:text-slate-400">
                  {featuredArticle.date} · {featuredArticle.readTime}
                </span>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setActiveArticle(featuredArticle)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-sm font-semibold shadow-md shadow-purple-600/25 transition-colors cursor-pointer"
                >
                  <span>{t("Read featured article")}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Category Filter Bar */}
        <section aria-label={t("Filter articles by category")}>
          <div className="flex flex-wrap items-center gap-2.5">
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#7C3AED] text-white shadow-md shadow-purple-600/25"
                      : "bg-white dark:bg-[#11152A] text-slate-700 dark:text-slate-300 border border-slate-200/90 dark:border-indigo-500/15 hover:border-indigo-300 dark:hover:border-indigo-500/35"
                  }`}
                >
                  {t(category)}
                </button>
              );
            })}
          </div>
        </section>

        {/* Articles Grid */}
        <section
          aria-label={t("Latest articles")}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredArticles.map((article) => (
            <article
              key={article.id}
              className="group rounded-2xl overflow-hidden bg-white dark:bg-[#101429] border border-slate-200/90 dark:border-indigo-500/15 hover:border-indigo-300 dark:hover:border-indigo-500/35 shadow-sm dark:shadow-none flex flex-col justify-between transition-all duration-200"
            >
              <div>
                {/* Colored Visual Header */}
                <div
                  className={`h-48 bg-gradient-to-br ${article.gradient} relative`}
                >
                  {renderBannerGraphic(article.visualType)}
                </div>

                {/* Card Body */}
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#7C3AED] dark:text-[#8B5CF6]">
                      {t(article.category)}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400">
                      {article.date}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold leading-snug text-slate-900 dark:text-white group-hover:text-[#7C3AED] dark:group-hover:text-[#A78BFA] transition-colors">
                    {article.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-1">
                <button
                  type="button"
                  onClick={() => setActiveArticle(article)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7C3AED] dark:text-[#8B5CF6] hover:text-[#6D28D9] dark:hover:text-[#A78BFA] transition-colors cursor-pointer"
                >
                  <span>{t("Read more")}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </article>
          ))}
        </section>
      </main>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl bg-white dark:bg-[#12162E] border border-slate-200 dark:border-indigo-500/25 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className={`h-36 bg-gradient-to-br ${activeArticle.gradient} relative flex items-center justify-center`}
            >
              {renderBannerGraphic(activeArticle.visualType)}
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label={t("Close")}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/30 hover:bg-black/50 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="px-2.5 py-1 rounded-md bg-indigo-50 dark:bg-[#1E1A3D] font-semibold text-[#7C3AED] dark:text-[#A78BFA]">
                  {t(activeArticle.category)}
                </span>
                <span className="text-slate-500 dark:text-slate-400">
                  {activeArticle.date}
                </span>
                <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                  <Clock className="w-3.5 h-3.5" />
                  {activeArticle.readTime}
                </span>
              </div>

              <h2
                id="article-modal-title"
                className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight"
              >
                {activeArticle.title}
              </h2>

              <div className="space-y-3 pt-1 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {activeArticle.body.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}