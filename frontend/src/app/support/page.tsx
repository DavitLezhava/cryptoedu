"use client";

import React, { useState } from "react";
import {
  Headphones,
  Lock,
  Sparkles,
  Wallet,
  ArrowRight,
  Plus,
  X,
} from "lucide-react";
import { usePreferences } from "@/lib/preferences";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

interface SupportCardItem {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  actionHref: string;
  faqIndexToOpen?: number;
}

interface FaqItem {
  question: string;
  answer: string;
}

export default function SupportPage() {
  const { t } = usePreferences();

  // First FAQ open by default so visitors see an expanded answer right away
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [activeCardId, setActiveCardId] = useState<string | null>(null);

  const supportCards: SupportCardItem[] = [
    {
      id: "contact",
      icon: Headphones,
      title: t("Contact support"),
      description: t("Get help from our team at support@cryptolearn.com"),
      actionHref: "mailto:support@cryptolearn.com",
    },
    {
      id: "account",
      icon: Lock,
      title: t("Account help"),
      description: t("Password recovery, login, and security assistance."),
      actionHref: "#faq",
      faqIndexToOpen: 2,
    },
    {
      id: "technical",
      icon: Sparkles,
      title: t("Technical assistance"),
      description: t("Troubleshoot courses, video, and platform access."),
      actionHref: "#faq",
      faqIndexToOpen: 0,
    },
    {
      id: "subscription",
      icon: Wallet,
      title: t("Subscription support"),
      description: t(
        "Billing, plan changes, cancellations, and receipts."
      ),
      actionHref: "#faq",
      faqIndexToOpen: 3,
    },
  ];

  const faqs: FaqItem[] = [
    {
      question: t("Is CryptoLearn suitable for complete beginners?"),
      answer: t(
        "Yes. Our foundational courses assume no prior knowledge and explain each concept in plain language."
      ),
    },
    {
      question: t("Does CryptoLearn provide financial advice?"),
      answer: t(
        "No. CryptoLearn is strictly an educational platform and does not provide personalized investment, legal, or financial advice."
      ),
    },
    {
      question: t("How do I reset my password?"),
      answer: t(
        "Go to the Log in page and select Forgot password? to receive password recovery instructions for your account."
      ),
    },
    {
      question: t("Can I cancel my subscription anytime?"),
      answer: t(
        "Yes. You can manage or cancel your subscription anytime from your account subscription settings before your next billing cycle."
      ),
    },
    {
      question: t("Are free courses really free?"),
      answer: t(
        "Yes. Core introductory courses and lessons are available at no cost so you can start learning right away."
      ),
    },
  ];

  function handleCardClick(card: SupportCardItem) {
    setActiveCardId(card.id);
    if (typeof card.faqIndexToOpen === "number") {
      setOpenFaqIndex(card.faqIndexToOpen);
    }
  }

  function handleToggleFaq(idx: number) {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#0B0D1E] text-slate-900 dark:text-white transition-colors duration-300">
      <Navbar />

      {/* Hero Banner with Subtle Grid + Purple Glow */}
      <section className="relative overflow-hidden border-b border-slate-200/80 dark:border-indigo-500/15 bg-white dark:bg-[#0B0D1E] pt-16 pb-20 sm:pt-20 sm:pb-24">
        {/* Grid Pattern Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.05)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(148,163,184,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.07)_1px,transparent_1px)] bg-[size:56px_56px]"
        />

        {/* Ambient Purple Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/4 w-[620px] h-[280px] rounded-full bg-indigo-500/15 dark:bg-[#6D28D9]/25 blur-[120px]"
        />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#7C3AED] dark:text-[#8B5CF6]">
            {t("CRYPTOLEARN SUPPORT")}
          </p>

          <h1 className="mt-3 text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {t("How Can We Help You?")}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300/90 max-w-2xl mx-auto">
            {t("Find quick answers or connect with our friendly support team.")}
          </p>
        </div>
      </section>

      {/* Main Content: 4 Support Cards + FAQ Section */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-24">
        {/* 4 Support Category Cards */}
        <section
          aria-label={t("Support options")}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {supportCards.map((card) => {
            const Icon = card.icon;
            const isHighlighted = activeCardId === card.id;

            return (
              <div
                key={card.id}
                className={`group rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 border ${
                  isHighlighted
                    ? "bg-white dark:bg-[#13172D] border-[#7C3AED] dark:border-[#8B5CF6] shadow-lg shadow-purple-600/10"
                    : "bg-white dark:bg-[#11152A] border-slate-200/90 dark:border-indigo-500/15 hover:border-indigo-300 dark:hover:border-indigo-500/35 shadow-sm dark:shadow-none"
                }`}
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-indigo-50 dark:bg-[#1E1A3D] border border-indigo-100 dark:border-indigo-500/20 flex items-center justify-center text-[#7C3AED] dark:text-[#936BFF] mb-6">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                    {card.title}
                  </h2>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {card.description}
                  </p>
                </div>

                <div className="mt-7">
                  <a
                    href={card.actionHref}
                    onClick={() => handleCardClick(card)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7C3AED] dark:text-[#8B5CF6] hover:text-[#6D28D9] dark:hover:text-[#A78BFA] transition-colors"
                  >
                    <span>{t("Get help")}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </section>

        {/* Two-Column FAQ Section */}
        <section
          id="faq"
          aria-labelledby="faq-heading"
          className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
        >
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#7C3AED] dark:text-[#8B5CF6]">
              {t("FREQUENTLY ASKED QUESTIONS")}
            </p>

            <h2
              id="faq-heading"
              className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.12] text-slate-900 dark:text-white"
            >
              {t("Answers, without the wait")}
            </h2>

            <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400 max-w-sm">
              {t("Can't find what you're looking for? Email us at")}{" "}
              <a
                href="mailto:support@cryptolearn.com"
                className="font-medium text-[#7C3AED] dark:text-[#8B5CF6] hover:underline"
              >
                support@cryptolearn.com
              </a>
              .
            </p>
          </div>

          {/* Right Column: Accordion List */}
          <div className="lg:col-span-7 divide-y divide-slate-200 dark:divide-indigo-500/15 border-b border-slate-200 dark:border-indigo-500/15">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;

              return (
                <div key={faq.question} className="py-5">
                  <button
                    type="button"
                    onClick={() => handleToggleFaq(idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span className="text-base sm:text-[17px] font-bold text-slate-900 dark:text-white group-hover:text-[#7C3AED] dark:group-hover:text-[#A78BFA] transition-colors">
                      {faq.question}
                    </span>
                    <span className="shrink-0 text-[#7C3AED] dark:text-[#8B5CF6]">
                      {isOpen ? (
                        <X className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <p className="mt-3 pr-8 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300/90">
                      {faq.answer}
                    </p>
                  )}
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