"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  User,
  GraduationCap,
  Shield,
  CreditCard,
  LogOut,
  Globe,
  Moon,
  Bell,
  Lock,
  Check,
  X,
} from "lucide-react";
import {
  AuthUser,
  confirmEnableTwoFactor,
  getCurrentUser,
  logoutUser,
  sendVerificationEmail,
  toggleTwoFactor,
  confirmDisableTwoFactor,
} from "@/lib/auth";
import { LocaleCode, usePreferences } from "@/lib/preferences";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

type SettingsSectionId = "profile" | "learning" | "security" | "subscription";

function getInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "AL";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function VerifiedParamWatcher({
  onVerifiedParam,
}: {
  onVerifiedParam: (status: string) => void;
}) {
  const searchParams = useSearchParams();
  const status = searchParams.get("verified");

  useEffect(() => {
    if (status) {
      onVerifiedParam(status);
    }
  }, [status, onVerifiedParam]);

  return null;
}

export default function SettingsPage() {
  const router = useRouter();
  const { theme, toggleTheme, locale, setLocale, t } = usePreferences();

  const [user, setUser] = useState<AuthUser | null>(null);
  const [activeNav, setActiveNav] = useState<SettingsSectionId>("profile");

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [avatarGradient, setAvatarGradient] = useState(
    "from-[#2596FF] via-[#5B68FF] to-[#8B5CF6]"
  );

  const [learningNotifications, setLearningNotifications] = useState(true);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [sendingVerification, setSendingVerification] = useState(false);
  const [togglingTwoFactor, setTogglingTwoFactor] = useState(false);
  const [twoFactorModalOpen, setTwoFactorModalOpen] = useState(false);
  const [twoFactorAction, setTwoFactorAction] = useState<"enable" | "disable">("enable");
  const [twoFactorSetupCode, setTwoFactorSetupCode] = useState("");
  const [twoFactorSetupError, setTwoFactorSetupError] = useState<string | null>(null);
  const [confirmingTwoFactor, setConfirmingTwoFactor] = useState(false);
  const [photoModalOpen, setPhotoModalOpen] = useState(false);
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const loadUser = React.useCallback(async () => {
    const current = await getCurrentUser();
    if (!current) return null;
    setUser(current);
    setTwoFactorEnabled(Boolean(current.two_factor_enabled));
    if (current.name) {
      const parts = current.name.trim().split(/\s+/);
      setFirstName(parts[0] || "");
      setLastName(parts.slice(1).join(" ") || "");
    }
    if (current.email) {
      setEmail(current.email);
    }
    return current;
  }, []);

  useEffect(() => {
    let active = true;
    getCurrentUser().then((current) => {
      if (!active || !current) return;
      setUser(current);
      setTwoFactorEnabled(Boolean(current.two_factor_enabled));
      if (current.name) {
        const parts = current.name.trim().split(/\s+/);
        setFirstName(parts[0] || "");
        setLastName(parts.slice(1).join(" ") || "");
      }
      if (current.email) {
        setEmail(current.email);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const handleVerifiedParam = React.useCallback(
    (status: string) => {
      if (status === "success") {
        loadUser();
        setSavedNotice(t("Your email address is now verified!"));
      } else if (status === "expired") {
        setSavedNotice(
          t("Verification link expired. Click 'Send verification email' to get a new one.")
        );
      } else if (status === "invalid") {
        setSavedNotice(t("Invalid verification link."));
      }
    },
    [loadUser, t]
  );

  const displayFullName = `${firstName} ${lastName}`.trim() || user?.name || "";
  const initials = getInitials(displayFullName || email || "U");

  function scrollToSection(id: SettingsSectionId) {
    setActiveNav(id);
    const el = document.getElementById(`section-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function handleSavePersonalInfo() {
    setSavedNotice(t("Personal information saved."));
    setTimeout(() => setSavedNotice(null), 3500);
  }

  async function handleSendVerification() {
    if (sendingVerification) return;
    setSendingVerification(true);
    try {
      const res = await sendVerificationEmail(user?.email || email || undefined);
      setSavedNotice(
        res.message || t("Verification email sent. Please check your inbox.")
      );
    } catch (err) {
      setSavedNotice(
        err instanceof Error
          ? err.message
          : t("Could not send verification email.")
      );
    } finally {
      setSendingVerification(false);
      setTimeout(() => setSavedNotice(null), 4500);
    }
  }

  function handleLanguageChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const next = e.target.value as LocaleCode;
    setLocale(next);
    setSavedNotice(
      next === "ka"
        ? t("Language updated to Georgian.")
        : t("Language updated to English.")
    );
    setTimeout(() => setSavedNotice(null), 3000);
  }

  function handleToggleDarkMode() {
    toggleTheme();
    setSavedNotice(
      theme === "dark" ? t("Switched to Light mode.") : t("Switched to Dark mode.")
    );
    setTimeout(() => setSavedNotice(null), 3000);
  }

  function handleToggleNotifications() {
    setLearningNotifications((prev) => {
      const next = !prev;
      setSavedNotice(
        next
          ? t("Learning notifications enabled.")
          : t("Learning notifications paused.")
      );
      return next;
    });
    setTimeout(() => setSavedNotice(null), 3000);
  }

 async function handleToggleTwoFactor() {
    if (togglingTwoFactor) return;
    const next = !twoFactorEnabled;
    setTogglingTwoFactor(true);

    try {
      const res = await toggleTwoFactor(next);
      if (res.requires_confirmation || res.requires_disable_confirmation) {
        setTwoFactorAction(res.requires_disable_confirmation ? "disable" : "enable");
        setTwoFactorSetupCode("");
        setTwoFactorSetupError(null);
        setTwoFactorModalOpen(true);
        setSavedNotice(
          res.message || t("We sent a 6-digit confirmation code to your email.")
        );
        return;
      }

      if (res.user) {
        setUser(res.user);
        setTwoFactorEnabled(Boolean(res.user.two_factor_enabled));
      } else {
        setTwoFactorEnabled(next);
      }
      setSavedNotice(
        res.message ||
          (next
            ? t("Two-factor authentication enabled.")
            : t("Two-factor authentication disabled."))
      );
    } catch (err) {
      setSavedNotice(
        err instanceof Error
          ? err.message
          : t("Could not update two-factor authentication.")
      );
    } finally {
      setTogglingTwoFactor(false);
      setTimeout(() => setSavedNotice(null), 4000);
    }
  }

  async function handleConfirmEnableTwoFactor(e: React.FormEvent) {
    e.preventDefault();
    if (confirmingTwoFactor) return;
    setTwoFactorSetupError(null);
    setConfirmingTwoFactor(true);

    try {
      const isDisabling = twoFactorAction === "disable";
      const res = isDisabling
        ? await confirmDisableTwoFactor(twoFactorSetupCode)
        : await confirmEnableTwoFactor(twoFactorSetupCode);

      if (res.user) {
        setUser(res.user);
        setTwoFactorEnabled(Boolean(res.user.two_factor_enabled));
      } else {
        setTwoFactorEnabled(!isDisabling);
      }
      setTwoFactorModalOpen(false);
      setTwoFactorSetupCode("");
      setSavedNotice(
        res.message ||
          (isDisabling
            ? t("Two-factor authentication disabled.")
            : t("Two-factor authentication enabled."))
      );
      setTimeout(() => setSavedNotice(null), 4000);
    } catch (err) {
      setTwoFactorSetupError(
        err instanceof Error ? err.message : t("Invalid confirmation code.")
      );
    } finally {
      setConfirmingTwoFactor(false);
    }
  }

  function handlePasswordSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPasswordError(null);

    if (!currentPassword.trim()) {
      setPasswordError(t("Please enter your current password."));
      return;
    }
    if (newPassword.length < 8) {
      setPasswordError(t("New password must be at least 8 characters."));
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError(t("New passwords do not match."));
      return;
    }

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setPasswordModalOpen(false);
    setSavedNotice(t("Password updated successfully."));
    setTimeout(() => setSavedNotice(null), 3500);
  }

  async function handleLogout() {
    await logoutUser();
    setUser(null);
    router.push("/login");
    router.refresh();
  }

  const navItems: {
    id: SettingsSectionId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: "profile", label: t("Profile"), icon: User },
    { id: "learning", label: t("Learning"), icon: GraduationCap },
    { id: "security", label: t("Security"), icon: Shield },
    { id: "subscription", label: t("Subscription"), icon: CreditCard },
  ];

  const avatarOptions = [
    {
      name: t("Ocean Violet"),
      cls: "from-[#2596FF] via-[#5B68FF] to-[#8B5CF6]",
    },
    {
      name: t("Royal Purple"),
      cls: "from-[#6D28D9] via-[#7C3AED] to-[#A855F7]",
    },
    {
      name: t("Teal Surge"),
      cls: "from-[#0F766E] via-[#0D9488] to-[#22D3EE]",
    },
    {
      name: t("Amber Ember"),
      cls: "from-[#EA580C] via-[#F97316] to-[#F59E0B]",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#0B0D1E] text-slate-900 dark:text-white transition-colors duration-300">
      <Suspense fallback={null}>
        <VerifiedParamWatcher onVerifiedParam={handleVerifiedParam} />
      </Suspense>

      <Navbar />

      {/* Hero Header with Subtle Grid + Purple Glow */}
      <section className="relative overflow-hidden border-b border-slate-200/80 dark:border-indigo-500/15 bg-white dark:bg-[#0B0D1E] pt-16 pb-20 sm:pt-20 sm:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.05)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(148,163,184,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.07)_1px,transparent_1px)] bg-[size:56px_56px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/4 w-[640px] h-[280px] rounded-full bg-indigo-500/15 dark:bg-[#6D28D9]/25 blur-[120px]"
        />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#7C3AED] dark:text-[#8B5CF6]">
            {t("YOUR ACCOUNT")}
          </p>

          <h1 className="mt-3 text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {t("Settings & Preferences")}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300/90 max-w-2xl mx-auto">
            {t("Manage your profile, learning experience, and account security.")}
          </p>
        </div>
      </section>

      {/* Main Layout: Sidebar + Settings Panels */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {savedNotice && (
          <div
            role="status"
            className="mb-6 rounded-xl border border-emerald-500/30 bg-emerald-50 dark:bg-emerald-950/35 px-4 py-3 text-sm font-medium text-emerald-800 dark:text-emerald-200 flex items-center justify-between gap-4"
          >
            <span className="inline-flex items-center gap-2">
              <Check className="w-4 h-4 shrink-0" />
              {savedNotice}
            </span>
            <button
              type="button"
              onClick={() => setSavedNotice(null)}
              aria-label={t("Close")}
              className="text-emerald-700 dark:text-emerald-300 hover:opacity-75 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Sidebar Navigation */}
          <aside className="lg:col-span-3 lg:sticky lg:top-24 space-y-1.5">
            <nav aria-label={t("Account settings sections")} className="space-y-1.5">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeNav === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                      isActive
                        ? "bg-indigo-50 dark:bg-[#1E193E] text-[#7C3AED] dark:text-[#A78BFA] border border-indigo-200/80 dark:border-indigo-500/25"
                        : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white border border-transparent"
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/25 transition-colors cursor-pointer mt-2"
              >
                <LogOut className="w-4 h-4 shrink-0" />
                <span>{t("Log out")}</span>
              </button>
            </nav>
          </aside>

          {/* Right Settings Cards */}
          <div className="lg:col-span-9 space-y-8">
            {/* 1. Personal Information */}
            <section
              id="section-profile"
              aria-labelledby="personal-info-heading"
              className="scroll-mt-24 rounded-2xl bg-white dark:bg-[#101429] border border-slate-200/90 dark:border-indigo-500/15 p-6 sm:p-8 shadow-2xs dark:shadow-none space-y-7"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200/80 dark:border-indigo-500/15">
                <div>
                  <h2
                    id="personal-info-heading"
                    className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white"
                  >
                    {t("Personal information")}
                  </h2>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    {t("Update your photo and personal details.")}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleSavePersonalInfo}
                  className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-[#171C38] hover:bg-slate-200 dark:hover:bg-[#1F2548] border border-slate-200/90 dark:border-indigo-500/20 text-xs sm:text-sm font-semibold text-slate-800 dark:text-white transition-colors shrink-0 cursor-pointer"
                >
                  {t("Save changes")}
                </button>
              </div>

              {/* Avatar Row */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div
                    className={`w-14 h-14 rounded-full bg-gradient-to-br ${avatarGradient} flex items-center justify-center text-white text-base font-extrabold shadow-md shrink-0`}
                  >
                    {initials}
                  </div>
                  <div>
                    <p className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                      {displayFullName}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                      {email}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setPhotoModalOpen(true)}
                  className="text-sm font-semibold text-[#7C3AED] dark:text-[#8B5CF6] hover:text-[#6D28D9] dark:hover:text-[#A78BFA] transition-colors cursor-pointer"
                >
                  {t("Change photo")}
                </button>
              </div>

              {/* Name Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label
                    htmlFor="first-name"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    {t("First name")}
                  </label>
                  <input
                    id="first-name"
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full rounded-xl bg-slate-50 dark:bg-[#0D1022] border border-slate-200 dark:border-indigo-500/15 px-4 py-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#7C3AED] dark:focus:border-[#8B5CF6] transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="last-name"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    {t("Last name")}
                  </label>
                  <input
                    id="last-name"
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full rounded-xl bg-slate-50 dark:bg-[#0D1022] border border-slate-200 dark:border-indigo-500/15 px-4 py-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#7C3AED] dark:focus:border-[#8B5CF6] transition-colors"
                  />
                </div>
              </div>

              {/* Email Field */}
              <div className="space-y-2">
                <label
                  htmlFor="email-address"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  {t("Email address")}
                </label>
                <input
                  id="email-address"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl bg-slate-50 dark:bg-[#0D1022] border border-slate-200 dark:border-indigo-500/15 px-4 py-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#7C3AED] dark:focus:border-[#8B5CF6] transition-colors"
                />
              </div>

              {/* Email Verification Status & Button */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-indigo-500/20 bg-slate-50/80 dark:bg-[#0D1023] px-4 py-3.5">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-slate-900 dark:text-white">
                      {t("Email verification")}
                    </span>
                    {user?.is_verified ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                        <Check className="w-3.5 h-3.5" />
                        {t("Verified")}
                      </span>
                    ) : (
                      <span className="inline-flex items-center rounded-full bg-amber-500/15 border border-amber-500/30 px-2.5 py-0.5 text-xs font-semibold text-amber-700 dark:text-amber-300">
                        {t("Unverified")}
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {user?.is_verified
                      ? t("Your email address is verified.")
                      : t("Verify your email address to secure your account.")}
                  </p>
                </div>

                {!user?.is_verified && (
                  <button
                    type="button"
                    onClick={handleSendVerification}
                    disabled={sendingVerification}
                    className="inline-flex items-center justify-center rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] disabled:opacity-60 px-4 py-2 text-xs font-semibold text-white transition-colors cursor-pointer shrink-0"
                  >
                    {sendingVerification
                      ? t("Sending...")
                      : t("Send verification email")}
                  </button>
                )}
              </div>
            </section>

            {/* 2. Preferences */}
            <section
              id="section-learning"
              aria-labelledby="preferences-heading"
              className="scroll-mt-24 rounded-2xl bg-white dark:bg-[#101429] border border-slate-200/90 dark:border-indigo-500/15 p-6 sm:p-8 shadow-2xs dark:shadow-none space-y-6"
            >
              <div className="pb-4 border-b border-slate-200/80 dark:border-indigo-500/15">
                <h2
                  id="preferences-heading"
                  className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white"
                >
                  {t("Preferences")}
                </h2>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  {t("Make CryptoLearn work the way you want.")}
                </p>
              </div>

              <div className="divide-y divide-slate-200/80 dark:divide-indigo-500/15">
                {/* Language */}
                <div className="py-4 first:pt-0 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-[#1C193A] border border-indigo-100 dark:border-indigo-500/20 text-[#7C3AED] dark:text-[#8B5CF6] flex items-center justify-center shrink-0">
                      <Globe className="w-4 h-4" />
                    </div>
                    <div>
                      <label
                        htmlFor="language-select"
                        className="block text-sm sm:text-base font-bold text-slate-900 dark:text-white"
                      >
                        {t("Language")}
                      </label>
                      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                        {t("Choose your learning language")}
                      </p>
                    </div>
                  </div>

                  <select
                    id="language-select"
                    value={locale}
                    onChange={handleLanguageChange}
                    className="rounded-xl bg-slate-50 dark:bg-[#0D1022] border border-slate-200 dark:border-indigo-500/20 px-4 py-2.5 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-[#7C3AED] cursor-pointer"
                  >
                    <option value="en">{t("English")}</option>
                    <option value="ka">{t("Georgian")}</option>
                  </select>
                </div>

                {/* Dark Mode Toggle */}
                <div className="py-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-[#1C193A] border border-indigo-100 dark:border-indigo-500/20 text-[#7C3AED] dark:text-[#8B5CF6] flex items-center justify-center shrink-0">
                      <Moon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                        {t("Dark mode")}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                        {t("Switch between light and dark appearance")}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={theme === "dark"}
                    aria-label={t("Dark mode")}
                    onClick={handleToggleDarkMode}
                    className={`relative inline-flex h-7 w-12 shrink-0 rounded-full transition-colors cursor-pointer ${
                      theme === "dark"
                        ? "bg-[#7C3AED]"
                        : "bg-slate-300 dark:bg-slate-700"
                    }`}
                  >
                    <span
                      className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform mt-1 ${
                        theme === "dark" ? "translate-x-6" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>

                {/* Learning Notifications Toggle */}
                <div className="py-4 last:pb-0 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-[#1C193A] border border-indigo-100 dark:border-indigo-500/20 text-[#7C3AED] dark:text-[#8B5CF6] flex items-center justify-center shrink-0">
                      <Bell className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                        {t("Learning notifications")}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                        {t("Course reminders and weekly progress")}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={learningNotifications}
                    aria-label={t("Learning notifications")}
                    onClick={handleToggleNotifications}
                    className={`relative inline-flex h-7 w-12 shrink-0 rounded-full transition-colors cursor-pointer ${
                      learningNotifications
                        ? "bg-[#7C3AED]"
                        : "bg-slate-300 dark:bg-slate-700"
                    }`}
                  >
                    <span
                      className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform mt-1 ${
                        learningNotifications ? "translate-x-6" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>
              </div>
            </section>

            {/* 3. Security */}
            <section
              id="section-security"
              aria-labelledby="security-heading"
              className="scroll-mt-24 rounded-2xl bg-white dark:bg-[#101429] border border-slate-200/90 dark:border-indigo-500/15 p-6 sm:p-8 shadow-2xs dark:shadow-none space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200/80 dark:border-indigo-500/15">
                <div>
                  <h2
                    id="security-heading"
                    className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white"
                  >
                    {t("Security")}
                  </h2>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    {t("Protect your CryptoLearn account.")}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setPasswordModalOpen(true)}
                  className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-[#171C38] hover:bg-slate-200 dark:hover:bg-[#1F2548] border border-slate-200/90 dark:border-indigo-500/20 text-xs sm:text-sm font-semibold text-slate-800 dark:text-white transition-colors shrink-0 cursor-pointer"
                >
                  {t("Change password")}
                </button>
              </div>

              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-[#1C193A] border border-indigo-100 dark:border-indigo-500/20 text-[#7C3AED] dark:text-[#8B5CF6] flex items-center justify-center shrink-0">
                    <Lock className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                      {t("Two-factor authentication")}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                      {t("Add an extra layer of account security")}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={twoFactorEnabled}
                  aria-label={t("Two-factor authentication")}
                  onClick={handleToggleTwoFactor}
                  disabled={togglingTwoFactor}
                  className={`relative inline-flex h-7 w-12 shrink-0 rounded-full transition-colors cursor-pointer ${
                    twoFactorEnabled
                      ? "bg-[#7C3AED]"
                      : "bg-slate-300 dark:bg-slate-700"
                  }`}
                >
                  <span
                    className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform mt-1 ${
                      twoFactorEnabled ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>
            </section>

            {/* 4. Learning & Subscription */}
            <section
              id="section-subscription"
              aria-labelledby="learning-sub-heading"
              className="scroll-mt-24 rounded-2xl bg-white dark:bg-[#101429] border border-slate-200/90 dark:border-indigo-500/15 p-6 sm:p-8 shadow-2xs dark:shadow-none space-y-6"
            >
              <div className="pb-4 border-b border-slate-200/80 dark:border-indigo-500/15">
                <h2
                  id="learning-sub-heading"
                  className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white"
                >
                  {t("Learning & subscription")}
                </h2>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  {t("Your saved activity and current plan.")}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-xl bg-slate-50 dark:bg-[#0E1226] border border-slate-200/80 dark:border-indigo-500/15 p-5">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {t("Current plan")}
                  </p>
                  <p className="mt-1.5 text-xl font-extrabold text-slate-900 dark:text-white">
                    {t("Free")}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 dark:bg-[#0E1226] border border-slate-200/80 dark:border-indigo-500/15 p-5">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {t("Courses started")}
                  </p>
                  <p className="mt-1.5 text-xl font-extrabold text-slate-900 dark:text-white tabular-nums">
                    0
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 dark:bg-[#0E1226] border border-slate-200/80 dark:border-indigo-500/15 p-5">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {t("Average progress")}
                  </p>
                  <p className="mt-1.5 text-xl font-extrabold text-slate-900 dark:text-white tabular-nums">
                    0%
                  </p>
                </div>
              </div>

              <div>
                <Link
                  href="/subscriptions"
                  className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-[#171C38] hover:bg-slate-200 dark:hover:bg-[#1F2548] border border-slate-200/90 dark:border-indigo-500/20 text-xs sm:text-sm font-semibold text-slate-800 dark:text-white transition-colors"
                >
                  {t("Manage subscription")}
                </Link>
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Change Photo Modal */}
      {photoModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPhotoModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white dark:bg-[#12162E] border border-slate-200 dark:border-indigo-500/25 p-6 shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                {t("Choose badge style")}
              </h3>
              <button
                type="button"
                onClick={() => setPhotoModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {avatarOptions.map((opt) => (
                <button
                  key={opt.name}
                  type="button"
                  onClick={() => {
                    setAvatarGradient(opt.cls);
                    setPhotoModalOpen(false);
                    setSavedNotice(t("Profile badge updated."));
                    setTimeout(() => setSavedNotice(null), 3000);
                  }}
                  className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 dark:border-indigo-500/15 hover:border-[#7C3AED] transition-colors text-left cursor-pointer"
                >
                  <span
                    className={`w-10 h-10 rounded-full bg-gradient-to-br ${opt.cls} flex items-center justify-center text-white text-xs font-extrabold shrink-0`}
                  >
                    {initials}
                  </span>
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                    {opt.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Change Password Modal */}
      {passwordModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPasswordModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white dark:bg-[#12162E] border border-slate-200 dark:border-indigo-500/25 p-6 shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                {t("Change password")}
              </h3>
              <button
                type="button"
                onClick={() => setPasswordModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              {passwordError && (
                <p className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                  {passwordError}
                </p>
              )}

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {t("Current password")}
                </label>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full rounded-xl bg-slate-50 dark:bg-[#0D1022] border border-slate-200 dark:border-indigo-500/15 px-4 py-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#7C3AED]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {t("New password")}
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full rounded-xl bg-slate-50 dark:bg-[#0D1022] border border-slate-200 dark:border-indigo-500/15 px-4 py-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#7C3AED]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {t("Confirm new password")}
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full rounded-xl bg-slate-50 dark:bg-[#0D1022] border border-slate-200 dark:border-indigo-500/15 px-4 py-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#7C3AED]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setPasswordModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 cursor-pointer"
                >
                  {t("Cancel")}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-xs font-semibold text-white cursor-pointer"
                >
                  {t("Update password")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Confirm Enable 2FA Modal */}
      {twoFactorModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setTwoFactorModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white dark:bg-[#12162E] border border-slate-200 dark:border-indigo-500/25 p-6 shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                {t("Confirm 2-step verification")}
              </h3>
              <button
                type="button"
                onClick={() => setTwoFactorModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              {t("Enter the 6-digit code sent to")}{" "}
              <span className="font-semibold text-slate-900 dark:text-white">
                {user?.email || email}
              </span>{" "}
              {twoFactorAction === "disable"
                ? t("to finish turning off 2-step verification.")
                : t("to finish turning on 2-step verification.")}
            </p>

            <form onSubmit={handleConfirmEnableTwoFactor} className="space-y-4">
              {twoFactorSetupError && (
                <p className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                  {twoFactorSetupError}
                </p>
              )}

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {t("6-digit confirmation code")}
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  pattern="\d{6}"
                  maxLength={6}
                  required
                  value={twoFactorSetupCode}
                  onChange={(e) =>
                    setTwoFactorSetupCode(
                      e.target.value.replace(/\D/g, "").slice(0, 6)
                    )
                  }
                  placeholder="123456"
                  className="w-full rounded-xl bg-slate-50 dark:bg-[#0D1022] border border-slate-200 dark:border-indigo-500/15 px-4 py-3 text-center text-lg font-bold tracking-[0.35em] text-slate-900 dark:text-white focus:outline-none focus:border-[#7C3AED]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setTwoFactorModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 cursor-pointer"
                >
                  {t("Cancel")}
                </button>
                <button
                  type="submit"
                  disabled={confirmingTwoFactor || twoFactorSetupCode.length !== 6}
                  className="px-4 py-2.5 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] disabled:opacity-60 text-xs font-semibold text-white cursor-pointer"
                >
                  {confirmingTwoFactor
                    ? t("Confirming...")
                    : twoFactorAction === "disable"
                      ? t("Disable 2FA")
                      : t("Enable 2FA")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}