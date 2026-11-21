"use client";

import React from "react";
import { ArrowRight, Check } from "lucide-react";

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

const PLANS: PricingPlan[] = [
  {
    id: "free",
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Build strong foundations at your own pace.",
    ctaLabel: "Start for free",
    features: [
      "Selected free courses",
      "Basic learning materials",
      "Crypto news",
      "Community access",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    price: "$9.99",
    period: "/ month",
    description: "Unlock the complete learning experience.",
    ctaLabel: "Choose Premium",
    popular: true,
    features: [
      "All educational courses",
      "Advanced lessons",
      "Exclusive materials",
      "Premium articles",
      "Progress tracking",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    price: "$19.99",
    period: "/ month",
    description: "Go deeper with expert support and resources.",
    ctaLabel: "Choose Pro",
    features: [
      "Everything in Premium",
      "Advanced courses",
      "Educational webinars",
      "Downloadable resources",
      "Priority support",
    ],
  },
];

export default function PricingSection() {
  return (
    <section
      id="pricing"
      className="bg-[#F8FAFC] text-slate-900 py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Centered Header[cite: 9] */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs font-bold tracking-widest uppercase text-[#635BFF] mb-2.5">
            FLEXIBLE LEARNING
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0F172A]">
            Choose the plan that fits you
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-500">
            Start free. Upgrade whenever you&apos;re ready to go deeper.
          </p>
        </div>

        {/* 3-Column Pricing Cards[cite: 9] */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`relative bg-white rounded-2xl p-8 transition-all ${
                plan.popular
                  ? "border-2 border-[#7C3AED] shadow-xl shadow-indigo-500/10 lg:-mt-2"
                  : "border border-slate-200/80 shadow-2xs hover:shadow-md"
              }`}
            >
              {/* Most Popular Pill Badge[cite: 9] */}
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="inline-block px-4 py-1 rounded-full bg-gradient-to-r from-[#635BFF] to-[#7C3AED] text-white text-[11px] font-bold tracking-wider uppercase shadow-sm whitespace-nowrap">
                    MOST POPULAR
                  </span>
                </div>
              )}

              {/* Plan Name[cite: 9] */}
              <h3 className="text-xl font-bold text-[#0F172A]">{plan.name}</h3>

              {/* Price & Period[cite: 9] */}
              <div className="mt-4 flex items-baseline gap-1.5">
                <span className="text-4xl sm:text-[42px] font-extrabold tracking-tight text-[#0F172A]">
                  {plan.price}
                </span>
                <span className="text-sm font-medium text-slate-500">
                  {plan.period}
                </span>
              </div>

              {/* Description[cite: 9] */}
              <p className="mt-3 text-sm text-slate-500 leading-relaxed">
                {plan.description}
              </p>

              {/* Full-Width CTA Button[cite: 9] */}
              <button
                type="button"
                className={`mt-7 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm transition-all cursor-pointer ${
                  plan.popular
                    ? "bg-gradient-to-r from-[#635BFF] to-[#7C3AED] hover:from-[#5249F5] hover:to-[#6D28D9] text-white shadow-md shadow-indigo-500/25"
                    : "bg-white hover:bg-indigo-50/60 text-[#635BFF] border border-slate-200 hover:border-indigo-300"
                }`}
              >
                <span>{plan.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* Divider[cite: 9] */}
              <div className="my-7 border-t border-slate-100" />

              {/* Feature Checklist[cite: 9] */}
              <ul className="space-y-3.5">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 text-sm text-slate-600"
                  >
                    <span className="w-5 h-5 rounded-full bg-indigo-50 text-[#635BFF] flex items-center justify-center shrink-0">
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