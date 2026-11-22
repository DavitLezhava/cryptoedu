"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { usePreferences } from "@/lib/preferences";

interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  ctaLabel: string;
  popular?: boolean;
  features: string[];
}

export default function PricingSection() {
  const { t } = usePreferences();

  const plans: PricingPlan[] = [
    {
      id: "free",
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
      id: "premium",
      name: t("Premium"),
      price: "$9.99",
      period: t("/ month"),
      description: t("Unlock the complete learning experience."),
      ctaLabel: t("Choose Premium"),
      popular: true,
      features: [
        t("All educational courses"),
        t("Advanced lessons"),
        t("Exclusive materials"),
        t("Premium articles"),
        t("Progress tracking"),
      ],
    },
    {
      id: "pro",
      name: t("Pro"),
      price: "$19.99",
      period: t("/ month"),
      description: t("Go deeper with expert support and resources."),
      ctaLabel: t("Choose Pro"),
      features: [
        t("Everything in Premium"),
        t("Advanced courses"),
        t("Educational webinars"),
        t("Downloadable resources"),
        t("Priority support"),
      ],
    },
  ];

  return (
    <section
      id="pricing"
      className="bg-slate-50 dark:bg-[#0B0D1E] text-slate-900 dark:text-white py-24 px-4 sm:px-6 lg:px-8 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs font-bold tracking-widest uppercase text-[#7C3AED] dark:text-[#8B5CF6] mb-2.5">
            {t("FLEXIBLE LEARNING")}
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-slate-900 dark:text-white">
            {t("Choose the plan that fits you")}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-400">
            {t("Start free. Upgrade whenever you're ready to go deeper.")}
          </p>
        </div>

        {/* 3-Column Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-2xl p-8 transition-all ${
                plan.popular
                  ? "bg-white dark:bg-[#12162E] border-2 border-[#7C3AED] shadow-xl shadow-indigo-500/10 dark:shadow-[0_0_40px_rgba(124,58,237,0.18)] lg:-mt-2"
                  : "bg-white dark:bg-[#101429] border border-slate-200/90 dark:border-indigo-500/15 shadow-2xs dark:shadow-none hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-500/35"
              }`}
            >
              {/* Most Popular Pill Badge */}
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="inline-block px-4 py-1 rounded-full bg-gradient-to-r from-[#635BFF] to-[#7C3AED] text-white text-[11px] font-bold tracking-wider uppercase shadow-sm whitespace-nowrap">
                    {t("MOST POPULAR")}
                  </span>
                </div>
              )}

              {/* Plan Name */}
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                {plan.name}
              </h3>

              {/* Price & Period */}
              <div className="mt-4 flex items-baseline gap-1.5">
                <span className="text-4xl sm:text-[42px] font-extrabold tracking-tight text-slate-900 dark:text-white">
                  {plan.price}
                </span>
                <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  {plan.period}
                </span>
              </div>

              {/* Description */}
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {plan.description}
              </p>

              {/* Full-Width CTA Link */}
              <Link
                href="/subscriptions"
                className={`mt-7 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm transition-all cursor-pointer ${
                  plan.popular
                    ? "bg-gradient-to-r from-[#635BFF] to-[#7C3AED] hover:from-[#5249F5] hover:to-[#6D28D9] text-white shadow-md shadow-indigo-500/25"
                    : "bg-white dark:bg-[#161B36] hover:bg-indigo-50/60 dark:hover:bg-[#1E2446] text-[#7C3AED] dark:text-[#A78BFA] border border-slate-200 dark:border-indigo-500/20 hover:border-indigo-300 dark:hover:border-indigo-500/35"
                }`}
              >
                <span>{plan.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              {/* Divider */}
              <div className="my-7 border-t border-slate-100 dark:border-indigo-500/15" />

              {/* Feature Checklist */}
              <ul className="space-y-3.5">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300"
                  >
                    <span className="w-5 h-5 rounded-full bg-indigo-50 dark:bg-[#1C193A] text-[#7C3AED] dark:text-[#8B5CF6] flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 stroke-[2.75]" />
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}