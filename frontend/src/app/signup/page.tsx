"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  User,
  Mail,
  Phone,
  Calendar,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { resendVerificationEmail, signupUser } from "@/lib/auth";
import { usePreferences } from "@/lib/preferences";

export default function SignupPage() {
  const { t } = usePreferences();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [number, setNumber] = useState("");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [learningUpdates, setLearningUpdates] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [registeredEmail, setRegisteredEmail] = useState<string | null>(null);
  const [resending, setResending] = useState(false);
  const [resendMessage, setResendMessage] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setResendMessage(null);

    const parsedAge = Number(age);
    if (!parsedAge || parsedAge < 13 || parsedAge > 120) {
      setError(t("Age must be between 13 and 120."));
      return;
    }

    if (password.length < 8) {
      setError(t("Password must be at least 8 characters long."));
      return;
    }

    if (password !== repeatPassword) {
      setError(t("Passwords do not match."));
      return;
    }

    setLoading(true);
    try {
      const normalizedEmail = email.trim().toLowerCase();
      await signupUser({
        name,
        email: normalizedEmail,
        age: parsedAge,
        number: number.trim() || undefined,
        password,
        repeat_password: repeatPassword,
      });
      setRegisteredEmail(normalizedEmail);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : t("Could not sign up.")
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleResend() {
    if (!registeredEmail || resending) return;
    setResending(true);
    setResendMessage(null);
    try {
      const res = await resendVerificationEmail(registeredEmail);
      setResendMessage(
        res.message || t("A new verification email has been sent.")
      );
    } catch (err) {
      setResendMessage(
        err instanceof Error
          ? err.message
          : t("Could not resend verification email.")
      );
    } finally {
      setResending(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 dark:bg-[#0B0D1E] flex flex-col justify-center py-10 px-4 sm:px-6 relative overflow-hidden transition-colors duration-300">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -top-24 left-1/3 w-[440px] h-[440px] rounded-full bg-indigo-600/20 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 w-[440px] h-[440px] rounded-full bg-purple-600/20 blur-[130px]" />

      <div className="relative w-full max-w-md mx-auto rounded-2xl bg-[#14172F]/95 border border-indigo-500/20 shadow-[0_24px_80px_rgba(0,0,0,0.65)] px-6 py-8 sm:px-8 text-white">
        {/* Top Sparkle Badge + Eyebrow */}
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
            className="text-xs font-medium text-slate-400 hover:text-slate-200 transition-colors"
          >
            {t("Back to home")}
          </Link>
        </div>

        {registeredEmail ? (
          <div className="space-y-5 py-2">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <CheckCircle2 className="w-6 h-6" />
            </div>

            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#818CF8]">
                {t("Verify your email")}
              </p>
              <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-white">
                {t("Check your inbox")}
              </h1>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                {t("We sent a verification link to")}{" "}
                <span className="font-semibold text-white">
                  {registeredEmail}
                </span>
                .{" "}
                {t("Click the link in that email to activate your account before signing in.")}
              </p>
            </div>

            {resendMessage && (
              <div className="rounded-xl bg-indigo-500/15 border border-indigo-500/30 px-4 py-3 text-xs text-indigo-200">
                {resendMessage}
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link
                href="/login"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#635BFF] to-[#7C3AED] hover:from-[#5249F5] hover:to-[#6D28D9] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 transition-all"
              >
                <span>{t("Go to sign in")}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                type="button"
                onClick={handleResend}
                disabled={resending}
                className="inline-flex items-center justify-center rounded-xl border border-slate-700/80 bg-[#0D1023] hover:bg-white/5 px-4 py-3 text-xs font-semibold text-slate-200 transition-colors cursor-pointer disabled:opacity-60"
              >
                {resending ? t("Sending...") : t("Resend email")}
              </button>
            </div>
          </div>
        ) : (
          <>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#818CF8]">
              {t("Start learning")}
            </p>

            <h1 className="mt-1 text-2xl sm:text-[26px] font-extrabold tracking-tight text-white">
              {t("Create your account")}
            </h1>

            <p className="mt-1.5 text-sm text-slate-400 leading-relaxed">
              {t(
                "Save course progress, join the community, and learn at your own pace."
              )}
            </p>

            {error && (
              <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 px-4 py-3 text-sm text-rose-300">
                <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-rose-400" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {/* Full Name */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs font-semibold text-slate-300 mb-1.5"
                >
                  {t("Full name")}
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t("Your name")}
                    className="w-full rounded-xl border border-slate-700/80 bg-[#0D1023] pl-10 pr-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-indigo-500/25 transition-colors"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-semibold text-slate-300 mb-1.5"
                >
                  {t("Email address")}
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-700/80 bg-[#0D1023] pl-10 pr-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-indigo-500/25 transition-colors"
                  />
                </div>
              </div>

              {/* Age & Phone Number Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="age"
                    className="block text-xs font-semibold text-slate-300 mb-1.5"
                  >
                    {t("Age")}
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="age"
                      type="number"
                      min={13}
                      max={120}
                      required
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      placeholder="21"
                      className="w-full rounded-xl border border-slate-700/80 bg-[#0D1023] pl-10 pr-3 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-indigo-500/25 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="number"
                    className="block text-xs font-semibold text-slate-300 mb-1.5"
                  >
                    {t("Phone (optional)")}
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="number"
                      type="tel"
                      value={number}
                      onChange={(e) => setNumber(e.target.value)}
                      placeholder="+9955XXXXXXXX"
                      className="w-full rounded-xl border border-slate-700/80 bg-[#0D1023] pl-10 pr-3 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-indigo-500/25 transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="block text-xs font-semibold text-slate-300 mb-1.5"
                >
                  {t("Password")}
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={t("At least 8 characters")}
                    className="w-full rounded-xl border border-slate-700/80 bg-[#0D1023] pl-10 pr-11 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-indigo-500/25 transition-colors"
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

              {/* Repeat Password */}
              <div>
                <label
                  htmlFor="repeatPassword"
                  className="block text-xs font-semibold text-slate-300 mb-1.5"
                >
                  {t("Repeat password")}
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="repeatPassword"
                    type={showPassword ? "text" : "password"}
                    required
                    value={repeatPassword}
                    onChange={(e) => setRepeatPassword(e.target.value)}
                    placeholder={t("Repeat your password")}
                    className="w-full rounded-xl border border-slate-700/80 bg-[#0D1023] pl-10 pr-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-indigo-500/25 transition-colors"
                  />
                </div>
              </div>

              {/* Learning Updates Checkbox */}
              <label className="flex items-center gap-2.5 pt-1 text-xs text-slate-300 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={learningUpdates}
                  onChange={(e) => setLearningUpdates(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-600 bg-[#0D1023] text-[#7C3AED] focus:ring-[#7C3AED] focus:ring-offset-0"
                />
                <span>{t("Send me learning updates")}</span>
              </label>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#635BFF] to-[#7C3AED] hover:from-[#5249F5] hover:to-[#6D28D9] disabled:opacity-60 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 transition-all cursor-pointer"
              >
                <span>
                  {loading ? t("Creating account...") : t("Create free account")}
                </span>
                {!loading && <ArrowRight className="w-4 h-4" />}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-400">
              {t("Already have an account?")}{" "}
              <Link
                href="/login"
                className="font-semibold text-[#818CF8] hover:text-[#A5B4FC] transition-colors"
              >
                {t("Log in")}
              </Link>
            </p>
          </>
        )}
      </div>
    </div>
  );
}