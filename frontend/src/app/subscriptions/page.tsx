"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Minus } from "lucide-react";
import { usePreferences } from "@/lib/preferences";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

type PlanId = "Free" | "Premium" | "Pro";

interface PricingPlan {
  id: PlanId;
  name: string;
  price: string;
  period: string;
  description: string;
  popular?: boolean;
  ctaLabel: string;
  features: string[];
}

interface ComparisonRow {
  feature: string;
  free: boolean;
  premium: boolean;
  pro: boolean;
}

export default function SubscriptionsPage() {
  const router = useRouter();
  const { t } = usePreferences();

  const [currentPlan, setCurrentPlan] = useState<PlanId>("Free");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const plans: PricingPlan[] = [
    {
      id: "Free",
      name: t("Free"),
      price: "$0",
      period: t("forever"),
      description: t("Build strong foundations at your own pace."),
      ctaLabel: t("Start for free"),
      features: [
        t("Selected free courses"),
        t("Basic learning materials"),
        t("Crypto news"),
        t("Community access"),
      ],
    },
    {
      id: "Premium",
      name: t("Premium"),
      price: "$9.99",
      period: t("/ month"),
      description: t("Unlock the complete learning experience."),
      popular: true,
      ctaLabel: t("Upgrade to Premium"),
      features: [
        t("All educational courses"),
        t("Advanced lessons"),
        t("Exclusive materials"),
        t("Premium articles"),
        t("Progress tracking"),
      ],
    },
    {
      id: "Pro",
      name: t("Pro"),
      price: "$19.99",
      period: t("/ month"),
      description: t("Go deeper with expert support and resources."),
      ctaLabel: t("Go Pro"),
      features: [
        t("Everything in Premium"),
        t("Advanced courses"),
        t("Educational webinars"),
        t("Downloadable resources"),
        t("Priority support"),
      ],
    },
  ];

  const comparisonRows: ComparisonRow[] = [
    {
      feature: t("Free courses"),
      free: true,
      premium: true,
      pro: true,
    },
    {
      feature: t("Crypto news & community"),
      free: true,
      premium: true,
      pro: true,
    },
    {
      feature: t("Full course library"),
      free: false,
      premium: true,
      pro: true,
    },
    {
      feature: t("Advanced lessons"),
      free: false,
      premium: false,
      pro: true,
    },
    {
      feature: t("Progress certificates"),
      free: false,
      premium: false,
      pro: false,
    },
    {
      feature: t("Webinars & downloads"),
      free: false,
      premium: false,
      pro: false,
    },
    {
      feature: t("Priority support"),
      free: false,
      premium: false,
      pro: false,
    },
  ];

  function handleSelectPlan(plan: PricingPlan) {
    setCurrentPlan(plan.id);
    setStatusMessage(
      t("Selected {plan} plan ({price} {period}).", {
        plan: plan.name,
        price: plan.price,
        period: plan.period,
      })
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#0B0D1E] text-slate-900 dark:text-white transition-colors duration-300">
      <Navbar />

      {/* Hero Header with Subtle Grid + Purple Glow */}
      <section className="relative overflow-hidden border-b border-slate-200/80 dark:border-indigo-500/15 bg-white dark:bg-[#0B0D1E] pt-16 pb-20 sm:pt-20 sm:pb-24">
        {/* Grid Overlay */}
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
            {t("SIMPLE, TRANSPARENT PRICING")}
          </p>

          <h1 className="mt-3 text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {t("Choose Your Learning Plan")}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300/90 max-w-2xl mx-auto">
            {t("Invest in knowledge at a level that works for you. Change or cancel anytime.")}
          </p>
        </div>
      </section>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-24">
        {statusMessage && (
          <div className="rounded-xl border border-indigo-500/30 bg-indigo-50 dark:bg-[#171A36] px-4 py-3 text-sm text-indigo-900 dark:text-indigo-200 flex items-center justify-between gap-4">
            <span>{statusMessage}</span>
            <button
              type="button"
              onClick={() => router.push("/signup")}
              className="text-xs font-bold uppercase tracking-wider text-[#7C3AED] dark:text-[#A78BFA] hover:underline shrink-0 cursor-pointer"
            >
              {t("Continue")} →
            </button>
          </div>
        )}

        {/* Pricing Cards Grid */}
        <section
          aria-label={t("Subscription plans")}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch pt-3"
        >
          {plans.map((plan) => {
            const isPopular = Boolean(plan.popular);
            const isSelected = currentPlan === plan.id;

            return (
              <div
                key={plan.id}
                className={`relative rounded-2xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-200 ${
                  isPopular
                    ? "bg-white dark:bg-[#12162E] border-2 border-[#7C3AED] dark:border-[#7C3AED] shadow-xl shadow-purple-600/15 dark:shadow-[0_0_40px_rgba(124,58,237,0.18)]"
                    : "bg-white dark:bg-[#101429] border border-slate-200/90 dark:border-indigo-500/15 shadow-sm dark:shadow-none"
                }`}
              >
                {isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center px-3.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-[0.14em] bg-[#7C3AED] text-white shadow-md">
                      {t("MOST POPULAR")}
                    </span>
                  </div>
                )}

                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                    {plan.name}
                  </h2>

                  <div className="mt-5 flex items-baseline gap-1.5">
                    <span className="text-4xl sm:text-[42px] font-extrabold tracking-tight text-slate-900 dark:text-white">
                      {plan.price}
                    </span>
                    <span className="text-sm text-slate-500 dark:text-slate-400">
                      {plan.period}
                    </span>
                  </div>

                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {plan.description}
                  </p>

                  {/* CTA Button */}
                  <button
                    type="button"
                    onClick={() => handleSelectPlan(plan)}
                    className={`mt-6 w-full py-3 px-4 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                      isPopular
                        ? "bg-[#7C3AED] hover:bg-[#6D28D9] text-white shadow-md shadow-purple-600/25"
                        : isSelected
                        ? "bg-indigo-50 dark:bg-[#1A1F3D] text-[#7C3AED] dark:text-[#A78BFA] border border-[#7C3AED]/40"
                        : "bg-slate-100 dark:bg-[#161B36] hover:bg-slate-200 dark:hover:bg-[#1E2446] text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-indigo-500/15"
                    }`}
                  >
                    {isSelected ? t("Current plan") : plan.ctaLabel}
                  </button>

                  <div className="my-7 border-t border-slate-200/80 dark:border-indigo-500/15" />

                  {/* Included Features */}
                  <ul className="space-y-3.5">
                    {plan.features.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300"
                      >
                        <span className="w-5 h-5 rounded-full bg-indigo-50 dark:bg-[#1C193A] text-[#7C3AED] dark:text-[#8B5CF6] flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </section>

        {/* Compare All Features Table */}
        <section
          aria-labelledby="compare-features-heading"
          className="space-y-8"
        >
          <h2
            id="compare-features-heading"
            className="text-center text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white"
          >
            {t("Compare all features")}
          </h2>

          <div className="overflow-x-auto rounded-2xl border border-slate-200/90 dark:border-indigo-500/15 bg-white dark:bg-[#101429]">
            <table className="w-full text-left border-collapse min-w-[540px]">
              <thead>
                <tr className="border-b border-slate-200 dark:border-indigo-500/15 text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                  <th className="py-4 px-6">{t("Features")}</th>
                  <th className="py-4 px-6 text-center">{t("Free")}</th>
                  <th className="py-4 px-6 text-center">{t("Premium")}</th>
                  <th className="py-4 px-6 text-center">{t("Pro")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80 dark:divide-indigo-500/15 text-sm">
                {comparisonRows.map((row) => (
                  <tr
                    key={row.feature}
                    className="hover:bg-slate-50/80 dark:hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="py-4 px-6 font-medium text-slate-800 dark:text-slate-200">
                      {row.feature}
                    </td>
                    <td className="py-4 px-6 text-center">
                      {row.free ? (
                        <Check className="w-4 h-4 text-[#7C3AED] dark:text-[#8B5CF6] mx-auto" />
                      ) : (
                        <Minus className="w-4 h-4 text-slate-400 dark:text-slate-500 mx-auto" />
                      )}
                    </td>
                    <td className="py-4 px-6 text-center">
                      {row.premium ? (
                        <Check className="w-4 h-4 text-[#7C3AED] dark:text-[#8B5CF6] mx-auto" />
                      ) : (
                        <Minus className="w-4 h-4 text-slate-400 dark:text-slate-500 mx-auto" />
                      )}
                    </td>
                    <td className="py-4 px-6 text-center">
                      {row.pro ? (
                        <Check className="w-4 h-4 text-[#7C3AED] dark:text-[#8B5CF6] mx-auto" />
                      ) : (
                        <Minus className="w-4 h-4 text-slate-400 dark:text-slate-500 mx-auto" />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-center text-sm text-slate-600 dark:text-slate-400">
            {t("Your current plan:")}{" "}
            <span className="font-bold text-slate-900 dark:text-white">
              {t(currentPlan)}
            </span>
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}