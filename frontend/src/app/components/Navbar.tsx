"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Globe, ChevronDown, Moon, Sun, Menu, X, LogOut } from "lucide-react";
import { AuthUser, getCurrentUser, logoutUser } from "@/lib/auth";
import { LocaleCode, usePreferences } from "@/lib/preferences";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggleTheme, locale, setLocale, t } = usePreferences();

  const [langOpen, setLangOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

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

  return (
    <header className="sticky top-0 z-50 w-full bg-white dark:bg-slate-950 border-b border-slate-100 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-sm group-hover:scale-105 transition-transform">
            ₿
          </div>
          <span className="text-xl font-bold tracking-tight text-indigo-700 dark:text-indigo-400">
            CryptoEdu
          </span>
        </Link>

        {/* Right Controls */}
        <div className="flex items-center gap-3 sm:gap-5">
          {/* Language Switcher (English / Georgian) */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setLangOpen((prev) => !prev)}
              className="hidden md:flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
            >
              <Globe className="w-4 h-4 text-slate-500 dark:text-slate-400" />
              <span>{locale === "en" ? t("english") : t("georgian")}</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {langOpen && (
              <div className="absolute right-0 mt-2 w-40 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-lg py-1 z-50">
                <button
                  type="button"
                  onClick={() => handleSelectLanguage("en")}
                  className={`w-full text-left px-3.5 py-2 text-sm transition-colors cursor-pointer ${
                    locale === "en"
                      ? "font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50/60 dark:bg-indigo-950/50"
                      : "text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                  }`}
                >
                  {t("english")} (EN)
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectLanguage("ka")}
                  className={`w-full text-left px-3.5 py-2 text-sm transition-colors cursor-pointer ${
                    locale === "ka"
                      ? "font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50/60 dark:bg-indigo-950/50"
                      : "text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                  }`}
                >
                  {t("georgian")} (KA)
                </button>
              </div>
            )}
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>

          {/* Auth Controls */}
          {!checkingAuth && user ? (
            <div className="flex items-center gap-3">
              <span className="hidden sm:inline-block text-sm font-semibold text-slate-700 dark:text-slate-200">
                {user.name}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>{t("logout")}</span>
              </button>
            </div>
          ) : (
            !checkingAuth && (
              <>
                <Link
                  href="/login"
                  className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                >
                  {t("login")}
                </Link>
                <Link
                  href="/signup"
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-xs sm:text-sm font-semibold shadow-sm hover:opacity-90 transition-opacity"
                >
                  {t("signup")}
                </Link>
              </>
            )
          )}

          {/* Mobile / Drawer Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            className="p-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Dropdown Navigation Drawer */}
      {menuOpen && (
        <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 py-4 space-y-3 shadow-lg">
          <a
            href="#courses"
            className="block text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400"
          >
            {t("courses")}
          </a>
          <a
            href="#insights"
            className="block text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400"
          >
            {t("insights")}
          </a>
          <a
            href="#pricing"
            className="block text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400"
          >
            {t("pricing")}
          </a>

          {/* Mobile Language Switcher */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center gap-3 md:hidden">
            <button
              type="button"
              onClick={() => handleSelectLanguage("en")}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
                locale === "en"
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => handleSelectLanguage("ka")}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
                locale === "ka"
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
              }`}
            >
              ქართული
            </button>
          </div>

          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center gap-4">
            {user ? (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-rose-600 hover:text-rose-700 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>
                  {t("logout")} ({user.name})
                </span>
              </button>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400"
                >
                  {t("login")}
                </Link>
                <Link
                  href="/signup"
                  className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700"
                >
                  {t("signup")}
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}