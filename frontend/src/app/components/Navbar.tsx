"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Globe, ChevronDown, Moon, Sun, Menu, X, LogOut } from "lucide-react";
import { AuthUser, getCurrentUser, logoutUser } from "@/lib/auth";
import { LocaleCode, usePreferences } from "@/lib/preferences";

interface NavItem {
  label: string;
  href: string;
  matchPaths?: string[];
}

function getInitials(name?: string): string {
  if (!name) return "AL";
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "AL";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggleTheme, locale, setLocale, t } = usePreferences();

  const [langOpen, setLangOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  const navItems: NavItem[] = [
    { label: t("Home"), href: "/", matchPaths: ["/"] },
    { label: t("Courses"), href: "/courses", matchPaths: ["/courses"] },
    { label: t("News"), href: "/news", matchPaths: ["/news"] },
    {
      label: t("Subscriptions"),
      href: "/subscriptions",
      matchPaths: ["/subscriptions"],
    },
    { label: t("About"), href: "/about", matchPaths: ["/about"] },
    { label: t("Support"), href: "/support", matchPaths: ["/support"] },
  ];

  useEffect(() => {
    let active = true;
    setCheckingAuth(true);

    getCurrentUser()
      .then((current) => {
        if (active) setUser(current);
      })
      .finally(() => {
        if (active) setCheckingAuth(false);
      });

    return () => {
      active = false;
    };
  }, [pathname]);

  useEffect(() => {
    setMenuOpen(false);
    setLangOpen(false);
  }, [pathname]);

  function isNavActive(item: NavItem) {
    if (item.href === "/") {
      return pathname === "/";
    }
    return Boolean(item.matchPaths?.some((p) => pathname.startsWith(p)));
  }

  async function handleLogout() {
    await logoutUser();
    setUser(null);
    setMenuOpen(false);
    setLangOpen(false);
    router.refresh();
  }

  function handleSelectLanguage(nextLocale: LocaleCode) {
    setLocale(nextLocale);
    setLangOpen(false);
  }

  const initials = getInitials(user?.name);
  const isProfileActive = pathname.startsWith("/profile");

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 dark:bg-[#0B0D1E]/95 backdrop-blur-md border-b border-slate-200/80 dark:border-indigo-500/15 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#635BFF] to-[#8B5CF6] flex items-center justify-center text-white font-bold text-lg shadow-md shadow-indigo-600/25 group-hover:scale-105 transition-transform">
            ₿
          </div>
          <span className="text-xl font-extrabold tracking-tight">
            <span className="text-slate-900 dark:text-white">Crypto</span>
            <span className="text-[#8B5CF6] dark:text-[#936BFF]">Edu</span>
          </span>
        </Link>

        {/* Desktop Inline Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1 xl:gap-2"
        >
          {navItems.map((item) => {
            const active = isNavActive(item);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-all ${
                  active
                    ? "bg-indigo-50 dark:bg-[#1B1838] text-[#7C3AED] dark:text-[#A78BFA] font-semibold"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/70 dark:hover:bg-white/5"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0">
          {/* Language Switcher (English / Georgian) */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setLangOpen((prev) => !prev)}
              className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100/70 dark:hover:bg-white/5 transition-colors cursor-pointer"
            >
              <Globe className="w-4 h-4 text-slate-500 dark:text-slate-300" />
              <span>{locale === "en" ? t("English") : t("Georgian")}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-slate-400 transition-transform ${
                  langOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {langOpen && (
              <div className="absolute right-0 mt-2 w-40 rounded-xl bg-white dark:bg-[#14172F] border border-slate-200 dark:border-indigo-500/20 shadow-xl py-1 z-50">
                <button
                  type="button"
                  onClick={() => handleSelectLanguage("en")}
                  className={`w-full text-left px-3.5 py-2 text-sm transition-colors cursor-pointer ${
                    locale === "en"
                      ? "font-semibold text-[#7C3AED] dark:text-[#A78BFA] bg-indigo-50/70 dark:bg-indigo-950/50"
                      : "text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5"
                  }`}
                >
                  {t("English")} (EN)
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectLanguage("ka")}
                  className={`w-full text-left px-3.5 py-2 text-sm transition-colors cursor-pointer ${
                    locale === "ka"
                      ? "font-semibold text-[#7C3AED] dark:text-[#A78BFA] bg-indigo-50/70 dark:bg-indigo-950/50"
                      : "text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5"
                  }`}
                >
                  {t("Georgian")} (KA)
                </button>
              </div>
            )}
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={t("Toggle theme")}
            className="w-9 h-9 rounded-full border border-slate-200/80 dark:border-slate-700/80 bg-slate-50/80 dark:bg-[#13172D] flex items-center justify-center text-slate-700 dark:text-amber-300 hover:bg-slate-100 dark:hover:bg-[#1B203E] transition-colors cursor-pointer"
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4 text-amber-300" />
            ) : (
              <Moon className="w-4 h-4 text-slate-700" />
            )}
          </button>

          {/* Auth Controls */}
          {!checkingAuth && user ? (
            <div className="flex items-center gap-2 sm:gap-2.5">
              <Link
                href="/profile"
                title={user.name}
                className={`inline-flex items-center gap-2.5 px-2.5 py-1.5 rounded-full transition-colors whitespace-nowrap ${
                  isProfileActive
                    ? "bg-indigo-50 dark:bg-[#1B1838] text-[#7C3AED] dark:text-white"
                    : "hover:bg-slate-100/80 dark:hover:bg-white/5 text-slate-800 dark:text-white"
                }`}
              >
                <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#2596FF] via-[#5B68FF] to-[#8B5CF6] flex items-center justify-center text-white text-xs font-extrabold tracking-wide shadow-sm shrink-0">
                  {initials}
                </span>
                <span className="hidden sm:inline-block text-sm font-bold tracking-tight">
                  {t("My learning")}
                </span>
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5 text-xs font-semibold transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden md:inline">{t("Log out")}</span>
              </button>
            </div>
          ) : (
            !checkingAuth && (
              <div className="flex items-center gap-2 sm:gap-3">
                <Link
                  href="/login"
                  className="px-2 py-1.5 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-[#7C3AED] dark:hover:text-[#A78BFA] transition-colors whitespace-nowrap"
                >
                  {t("Log in")}
                </Link>
                <Link
                  href="/signup"
                  className="px-4 py-2 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs sm:text-sm font-semibold shadow-md shadow-purple-600/25 transition-colors whitespace-nowrap"
                >
                  {t("Sign up")}
                </Link>
              </div>
            )
          )}

          {/* Responsive Drawer Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={t("Toggle menu")}
            className="lg:hidden w-9 h-9 rounded-lg flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Dropdown Navigation Drawer */}
      {menuOpen && (
        <div className="lg:hidden bg-white dark:bg-[#0B0D1E] border-b border-slate-200 dark:border-indigo-500/15 px-4 sm:px-6 py-4 shadow-2xl">
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col items-center space-y-1.5"
          >
            {navItems.map((item) => {
              const active = isNavActive(item);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`w-full max-w-2xl text-center py-2.5 px-4 rounded-xl text-sm font-medium transition-colors ${
                    active
                      ? "bg-indigo-50 dark:bg-[#1B1838] text-[#7C3AED] dark:text-[#A78BFA] font-semibold"
                      : "text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100/70 dark:hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            {user && (
              <Link
                href="/profile"
                onClick={() => setMenuOpen(false)}
                className={`w-full max-w-2xl text-center py-2.5 px-4 rounded-xl text-sm font-medium transition-colors ${
                  isProfileActive
                    ? "bg-indigo-50 dark:bg-[#1B1838] text-[#7C3AED] dark:text-[#A78BFA] font-semibold"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100/70 dark:hover:bg-white/5"
                }`}
              >
                {t("My learning")}
              </Link>
            )}
          </nav>

          {/* Mobile Locale & Auth Footer inside Drawer */}
          <div className="mt-4 pt-3 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => handleSelectLanguage("en")}
              className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                locale === "en"
                  ? "bg-[#7C3AED] text-white"
                  : "bg-slate-100 dark:bg-[#14172F] text-slate-700 dark:text-slate-200"
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => handleSelectLanguage("ka")}
              className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                locale === "ka"
                  ? "bg-[#7C3AED] text-white"
                  : "bg-slate-100 dark:bg-[#14172F] text-slate-700 dark:text-slate-200"
              }`}
            >
              ქართული
            </button>

            {user && (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>
                  {t("Log out")} ({user.name})
                </span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}