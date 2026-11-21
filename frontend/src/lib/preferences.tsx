"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

export type ThemeMode = "light" | "dark";
export type LocaleCode = "en" | "ka";

type CatalogMap = Record<string, string>;

const DEFAULT_LOCALE: LocaleCode = "ka";

interface PreferencesContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  locale: LocaleCode;
  setLocale: (locale: LocaleCode) => void;
  t: (msgid: string, vars?: Record<string, string | number>) => string;
  loadingLocale: boolean;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

export function PreferencesProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [locale, setLocaleState] = useState<LocaleCode>(DEFAULT_LOCALE);
  const [catalog, setCatalog] = useState<CatalogMap>({});
  const [loadingLocale, setLoadingLocale] = useState<boolean>(false);
  const [ready, setReady] = useState<boolean>(false);

  // Restore saved preferences once, on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem("cryptolearn_theme");
    const savedLang = localStorage.getItem("cryptolearn_lang");

    setTheme(savedTheme === "dark" || savedTheme === "light" ? savedTheme : "light");
    setLocaleState(savedLang === "en" || savedLang === "ka" ? savedLang : DEFAULT_LOCALE);
    setReady(true);
  }, []);

  // Apply and persist theme (only after saved values were restored)
  useEffect(() => {
    if (!ready) return;
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("cryptolearn_theme", theme);
  }, [theme, ready]);

  // Apply and persist locale, then load the catalog
  useEffect(() => {
    if (!ready) return;

    document.documentElement.lang = locale;
    localStorage.setItem("cryptolearn_lang", locale);

    const cacheKey = `cryptolearn_i18n_${locale}`;
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      try {
        setCatalog(JSON.parse(cached));
      } catch {
        // ignore malformed cache
      }
    }

    let active = true;
    setLoadingLocale(true);

    fetch(`/api/i18n/catalog?lang=${locale}`, { credentials: "include" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data?.messages) return;
        setCatalog(data.messages);
        localStorage.setItem(cacheKey, JSON.stringify(data.messages));
      })
      .catch(() => {
        // keep cached or fallback strings if offline
      })
      .finally(() => {
        if (active) setLoadingLocale(false);
      });

    return () => {
      active = false;
    };
  }, [locale, ready]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }, []);

  const setLocale = useCallback((next: LocaleCode) => {
    setLocaleState(next);
  }, []);

  const t = useCallback(
    (msgid: string, vars?: Record<string, string | number>) => {
      let text = catalog[msgid] || msgid;
      if (vars) {
        for (const [k, v] of Object.entries(vars)) {
          text = text.replaceAll(`{${k}}`, String(v));
        }
      }
      return text;
    },
    [catalog]
  );

  return (
    <PreferencesContext.Provider
      value={{ theme, toggleTheme, locale, setLocale, t, loadingLocale }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  const ctx = useContext(PreferencesContext);
  if (!ctx) {
    throw new Error("usePreferences must be used within PreferencesProvider");
  }
  return ctx;
}