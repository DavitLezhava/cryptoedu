"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw, Home } from "lucide-react";
import { usePreferences } from "@/lib/preferences";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  const { t } = usePreferences();

  useEffect(() => {
    console.error("Route error boundary caught:", error);
  }, [error]);

  return (
    <main className="relative overflow-hidden min-h-[calc(100vh-4rem)] bg-slate-50 dark:bg-[#12132A] text-slate-900 dark:text-white flex items-center justify-center px-4 py-16 transition-colors duration-300">
      <div className="pointer-events-none absolute -top-24 left-1/3 w-[420px] h-[420px] rounded-full bg-rose-500/10 dark:bg-rose-600/15 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 w-[420px] h-[420px] rounded-full bg-indigo-500/15 dark:bg-indigo-600/20 blur-[120px]" />

      <div className="relative max-w-lg w-full text-center space-y-6 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 p-8 sm:p-10 shadow-xl">
        <div className="mx-auto w-14 h-14 rounded-2xl bg-rose-500/10 dark:bg-rose-500/20 text-rose-600 dark:text-rose-400 flex items-center justify-center">
          <AlertTriangle className="w-7 h-7" />
        </div>

        <p className="text-sm font-bold uppercase tracking-widest text-rose-600 dark:text-rose-400">
          {t("Something went wrong")}
        </p>

        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          {t("Unexpected error")}
        </h1>

        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          {t(
            "We hit a snag while loading this section. You can try again or return to the home page."
          )}
        </p>

        {error?.digest && (
          <p className="text-xs font-mono text-slate-400 dark:text-slate-500">
            Error ID: {error.digest}
          </p>
        )}

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white text-sm font-semibold shadow-lg shadow-indigo-600/25 transition-all cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{t("Try again")}</span>
          </button>

          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-sm font-semibold transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>{t("Back to home")}</span>
          </Link>
        </div>
      </div>
    </main>
  );
}