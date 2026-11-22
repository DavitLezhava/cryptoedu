"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Sparkles,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  AlertCircle,
  X,
} from "lucide-react";
import { loginUser } from "@/lib/auth";
import { usePreferences } from "@/lib/preferences";
import Hero from "../components/Hero";

export default function LoginPage() {
  const router = useRouter();
  const { t } = usePreferences();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await loginUser({ email, password });
      router.push("/");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : t("Something went wrong.")
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#12132A]">
      {/* Visible blurred landing page background */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none scale-[1.02] blur-[6px] opacity-80"
      >
        <Hero />
      </div>

      {/* Translucent dark overlay so background shapes & text show through */}
      <div className="fixed inset-0 z-20 overflow-y-auto bg-[#0B0D1E]/60 backdrop-blur-sm flex items-center justify-center py-10 px-4 sm:px-6">
        <div className="relative w-full max-w-md mx-auto rounded-2xl bg-[#161936]/90 backdrop-blur-xl border border-indigo-400/20 shadow-[0_24px_80px_rgba(0,0,0,0.7)] px-6 py-8 sm:px-8 text-white">
          {/* Top Sparkle Badge + Close Button */}
          <div className="flex items-center justify-between mb-5">
            <Link
              href="/"
              className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#635BFF] to-[#7C3AED] flex items-center justify-center text-white shadow-lg shadow-indigo-600/30 hover:scale-[1.02] transition-transform"
              title={t("Back to home")}
            >
              <Sparkles className="w-5 h-5" />
            </Link>

            <Link
              href="/"
              aria-label={t("Close")}
              className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </Link>
          </div>

          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#818CF8]">
            {t("Welcome back")}
          </p>

          <h1 className="mt-1 text-2xl sm:text-[26px] font-extrabold tracking-tight text-white">
            {t("Sign in to your account")}
          </h1>

          <p className="mt-1.5 text-sm text-slate-300/80 leading-relaxed">
            {t("Sign in to continue your crypto learning journey.")}
          </p>

          {error && (
            <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-rose-500/15 border border-rose-500/30 px-4 py-3 text-sm text-rose-200">
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-rose-400" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-semibold text-slate-200 mb-1.5"
              >
                {t("Email address")}
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-700/80 bg-[#0D1023]/90 pl-10 pr-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-indigo-500/25 transition-colors"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="password"
                  className="block text-xs font-semibold text-slate-200"
                >
                  {t("Password")}
                </label>
                <Link
                  href="/forgot-password"
                  className="text-xs font-semibold text-[#818CF8] hover:text-[#A5B4FC] transition-colors"
                >
                  {t("Forgot password?")}
                </Link>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-slate-700/80 bg-[#0D1023]/90 pl-10 pr-11 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-indigo-500/25 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={t("Toggle password visibility")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#635BFF] to-[#7C3AED] hover:from-[#5249F5] hover:to-[#6D28D9] disabled:opacity-60 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 transition-all cursor-pointer"
            >
              <span>{loading ? t("Signing in...") : t("Sign in")}</span>
              {!loading && <ArrowRight className="w-4 h-4" />}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-300/80">
            {t("Don't have an account?")}{" "}
            <Link
              href="/signup"
              className="font-semibold text-[#818CF8] hover:text-[#A5B4FC] transition-colors"
            >
              {t("Create one free")}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}