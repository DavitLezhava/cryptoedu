"use client";

import React, { useMemo, useState } from "react";
import {
  Clock,
  BookOpen,
  ArrowRight,
  Infinity as InfinityIcon,
  Target,
  Hexagon,
  X,
  CheckCircle2,
} from "lucide-react";
import { usePreferences } from "@/lib/preferences";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

type LevelFilter = "All" | "Beginner" | "Intermediate";
type CourseLevel = "Beginner" | "Intermediate";
type CourseVisual =
  | "bitcoin"
  | "hexagon"
  | "diamond"
  | "target-diamond"
  | "infinity"
  | "target";

interface CourseItem {
  id: string;
  number: string;
  badge: string;
  level: CourseLevel;
  duration: string;
  lessonsCount: number;
  title: string;
  description: string;
  gradient: string;
  visual: CourseVisual;
  modules: string[];
}

const LEVEL_FILTERS: LevelFilter[] = ["All", "Beginner", "Intermediate"];

export default function CoursesPage() {
  const { t } = usePreferences();

  const [selectedLevel, setSelectedLevel] = useState<LevelFilter>("All");
  const [activeCourse, setActiveCourse] = useState<CourseItem | null>(null);

  const courses: CourseItem[] = [
    {
      id: "intro-to-cryptocurrency",
      number: "01",
      badge: t("FREE COURSE"),
      level: "Beginner",
      duration: "2h 15m",
      lessonsCount: 12,
      title: t("Introduction to Cryptocurrency"),
      description: t(
        "Understand digital currencies, how they work, and why they matter."
      ),
      gradient: "from-[#6D28D9] via-[#7C3AED] to-[#A855F7]",
      visual: "bitcoin",
      modules: [
        t("What makes digital currency different from traditional money"),
        t("Public ledgers, transactions, and network participants"),
        t("Key terminology and avoiding common misconceptions"),
      ],
    },
    {
      id: "blockchain-fundamentals",
      number: "02",
      badge: t("FREE COURSE"),
      level: "Beginner",
      duration: "3h 10m",
      lessonsCount: 16,
      title: t("Blockchain Fundamentals"),
      description: t(
        "Learn the technology powering a new generation of the internet."
      ),
      gradient: "from-[#0F766E] via-[#0D9488] to-[#14B8A6]",
      visual: "hexagon",
      modules: [
        t("Blocks, cryptographic hashes, and immutability"),
        t("Distributed nodes and peer-to-peer verification"),
        t("Consensus concepts and public vs. permissioned networks"),
      ],
    },
    {
      id: "bitcoin-basics",
      number: "03",
      badge: t("FREE COURSE"),
      level: "Beginner",
      duration: "2h 40m",
      lessonsCount: 14,
      title: t("Bitcoin Basics"),
      description: t(
        "Explore Bitcoin's origin, network, mining, and economic principles."
      ),
      gradient: "from-[#EA580C] via-[#F97316] to-[#F59E0B]",
      visual: "bitcoin",
      modules: [
        t("Origins of Bitcoin and its peer-to-peer design"),
        t("Fixed supply, halvings, and issuance schedule"),
        t("How mining secures blocks and confirms transactions"),
      ],
    },
    {
      id: "ethereum-fundamentals",
      number: "04",
      badge: t("FREE COURSE"),
      level: "Intermediate",
      duration: "3h 30m",
      lessonsCount: 18,
      title: t("Ethereum Fundamentals"),
      description: t(
        "Discover smart contracts, gas, validators, and the Ethereum ecosystem."
      ),
      gradient: "from-[#1D4ED8] via-[#2563EB] to-[#3B82F6]",
      visual: "diamond",
      modules: [
        t("Accounts, transactions, and the Ethereum Virtual Machine"),
        t("Smart contracts and programmable application logic"),
        t("Gas fees, proof-of-stake validators, and layer-2 rollups"),
      ],
    },
    {
      id: "crypto-wallets-security",
      number: "05",
      badge: t("FREE COURSE"),
      level: "Beginner",
      duration: "1h 50m",
      lessonsCount: 10,
      title: t("Crypto Wallets & Security"),
      description: t(
        "Protect your assets with practical wallet and security knowledge."
      ),
      gradient: "from-[#047857] via-[#059669] to-[#10B981]",
      visual: "target-diamond",
      modules: [
        t("Hot wallets, cold storage, and seed phrase fundamentals"),
        t("Spotting phishing attempts, fake links, and social scams"),
        t("Everyday operational security habits for learners"),
      ],
    },
    {
      id: "introduction-to-defi",
      number: "06",
      badge: t("FREE COURSE"),
      level: "Intermediate",
      duration: "3h 05m",
      lessonsCount: 15,
      title: t("Introduction to DeFi"),
      description: t(
        "Get to know decentralized exchanges, lending, liquidity, and risk."
      ),
      gradient: "from-[#BE185D] via-[#DB2777] to-[#EC4899]",
      visual: "infinity",
      modules: [
        t("How decentralized exchanges and liquidity pools work"),
        t("On-chain lending, borrowing, and collateralization"),
        t("Smart contract risk, slippage, and protocol evaluation"),
      ],
    },
    {
      id: "introduction-to-web3",
      number: "07",
      badge: t("FREE COURSE"),
      level: "Beginner",
      duration: "2h 20m",
      lessonsCount: 11,
      title: t("Introduction to Web3"),
      description: t(
        "Understand ownership, identity, dApps, and the decentralized web."
      ),
      gradient: "from-[#4338CA] via-[#5B21B6] to-[#7C3AED]",
      visual: "target",
      modules: [
        t("Evolution of web architecture and user ownership"),
        t("Wallet-based identity and decentralized applications"),
        t("Communities, governance, and real-world use cases"),
      ],
    },
  ];

  const filteredCourses = useMemo(() => {
    if (selectedLevel === "All") return courses;
    return courses.filter((course) => course.level === selectedLevel);
  }, [selectedLevel, courses]);

  function renderCourseVisual(visual: CourseVisual) {
    return (
      <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
        <div className="pointer-events-none absolute w-44 h-44 rounded-full border border-white/15" />
        <div className="pointer-events-none absolute w-64 h-64 rounded-full border border-white/10" />

        {visual === "bitcoin" && (
          <span className="relative text-white text-5xl font-extrabold select-none drop-shadow">
            ₿
          </span>
        )}
        {visual === "hexagon" && (
          <Hexagon className="relative w-11 h-11 text-white stroke-[2.6]" />
        )}
        {visual === "diamond" && (
          <span className="relative w-8 h-8 rotate-45 bg-white rounded-[3px] shadow" />
        )}
        {visual === "target-diamond" && (
          <span className="relative w-10 h-10 rounded-full border-[3px] border-white flex items-center justify-center">
            <span className="w-3.5 h-3.5 rotate-45 bg-white rounded-[1px]" />
          </span>
        )}
        {visual === "infinity" && (
          <InfinityIcon className="relative w-12 h-12 text-white stroke-[2.2]" />
        )}
        {visual === "target" && (
          <Target className="relative w-11 h-11 text-white stroke-[2.2]" />
        )}
      </div>
    );
  }

  function getFilterLabel(filter: LevelFilter) {
    if (filter === "All") return t("All courses");
    return t(filter);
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
            {t("LEARN AT YOUR PACE")}
          </p>

          <h1 className="mt-3 text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {t("Explore Free Crypto Courses")}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300/90 max-w-2xl mx-auto">
            {t(
              "Build lasting knowledge through clear, practical lessons. No prior experience required."
            )}
          </p>
        </div>
      </section>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 space-y-8">
        {/* Filter Pills + Course Count */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label={t("Filter courses by difficulty")}
            className="flex flex-wrap items-center gap-2.5"
          >
            {LEVEL_FILTERS.map((filter) => {
              const isActive = selectedLevel === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedLevel(filter)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#7C3AED] text-white shadow-md shadow-purple-600/25"
                      : "bg-white dark:bg-[#11152A] text-slate-700 dark:text-slate-300 border border-slate-200/90 dark:border-indigo-500/15 hover:border-indigo-300 dark:hover:border-indigo-500/35"
                  }`}
                >
                  {getFilterLabel(filter)}
                </button>
              );
            })}
          </div>

          <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
            {filteredCourses.length === 1
              ? t("1 course")
              : t("{count} courses", { count: filteredCourses.length })}
          </p>
        </div>

        {/* Courses Grid */}
        <section
          aria-label={t("Available courses")}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredCourses.map((course) => (
            <article
              key={course.id}
              className="group rounded-2xl overflow-hidden bg-white dark:bg-[#101429] border border-slate-200/90 dark:border-indigo-500/15 hover:border-indigo-300 dark:hover:border-indigo-500/35 shadow-sm dark:shadow-none flex flex-col justify-between transition-all duration-200"
            >
              <div>
                {/* Top Colored Banner */}
                <div
                  className={`relative h-52 bg-gradient-to-br ${course.gradient}`}
                >
                  <span className="absolute top-4 left-4 z-10 px-2.5 py-1 rounded-md bg-white text-slate-900 text-[10px] font-extrabold uppercase tracking-[0.12em] shadow-sm">
                    {course.badge}
                  </span>

                  {renderCourseVisual(course.visual)}

                  <span className="absolute bottom-3.5 right-4 z-10 text-xs font-semibold text-white/80 tracking-wider">
                    {course.number}
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#7C3AED] dark:text-[#8B5CF6]">
                      {t(course.level)}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                      <Clock className="w-3.5 h-3.5" />
                      {course.duration}
                    </span>
                  </div>

                  <h2 className="text-xl font-bold leading-snug text-slate-900 dark:text-white group-hover:text-[#7C3AED] dark:group-hover:text-[#A78BFA] transition-colors">
                    {course.title}
                  </h2>

                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {course.description}
                  </p>
                </div>
              </div>

              {/* Card Footer Row */}
              <div className="px-6 py-4 border-t border-slate-100 dark:border-indigo-500/10 flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>
                    {t("{count} lessons", { count: course.lessonsCount })}
                  </span>
                </span>

                <button
                  type="button"
                  onClick={() => setActiveCourse(course)}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#7C3AED] dark:text-[#8B5CF6] hover:text-[#6D28D9] dark:hover:text-[#A78BFA] transition-colors cursor-pointer"
                >
                  <span>{t("Start learning")}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </article>
          ))}
        </section>
      </main>

      {/* Course Overview Modal */}
      {activeCourse && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="course-modal-title"
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveCourse(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl bg-white dark:bg-[#12162E] border border-slate-200 dark:border-indigo-500/25 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className={`h-36 bg-gradient-to-br ${activeCourse.gradient} relative flex items-center justify-center`}
            >
              <span className="absolute top-4 left-4 px-2.5 py-1 rounded-md bg-white text-slate-900 text-[10px] font-extrabold uppercase tracking-[0.12em]">
                {activeCourse.badge}
              </span>
              {renderCourseVisual(activeCourse.visual)}
              <button
                type="button"
                onClick={() => setActiveCourse(null)}
                aria-label={t("Close")}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/30 hover:bg-black/50 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-7 space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="px-2.5 py-1 rounded-md bg-indigo-50 dark:bg-[#1E1A3D] font-semibold text-[#7C3AED] dark:text-[#A78BFA]">
                  {t(activeCourse.level)}
                </span>
                <span className="text-slate-500 dark:text-slate-400">
                  {activeCourse.duration}
                </span>
                <span className="text-slate-500 dark:text-slate-400">
                  {t("{count} lessons", { count: activeCourse.lessonsCount })}
                </span>
              </div>

              <h2
                id="course-modal-title"
                className="text-2xl font-extrabold text-slate-900 dark:text-white"
              >
                {activeCourse.title}
              </h2>

              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {activeCourse.description}
              </p>

              <div className="pt-2 space-y-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {t("What you will cover")}
                </h3>
                <ul className="space-y-2">
                  {activeCourse.modules.map((mod) => (
                    <li
                      key={mod}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#7C3AED] dark:text-[#8B5CF6] mt-0.5 shrink-0" />
                      <span>{mod}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveCourse(null)}
                  className="px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors cursor-pointer"
                >
                  {t("Close")}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}