"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Locale = "en" | "km";

const STORAGE_KEY = "angkor-digital-locale";

interface LanguageContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (en: string, km: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

function getInitialLocale(): Locale {
  if (typeof window === "undefined") return "en";

  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === "en" || stored === "km") return stored;

  // Check browser preference
  const browserLang = navigator.language.toLowerCase();
  if (browserLang.startsWith("km")) return "km";
  if (browserLang.startsWith("en")) return "en";

  return "en"; // Default to English for AI crawler discoverability; Khmer-preferring users toggle post-hydration
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [isHydrated, setIsHydrated] = useState(false);

  // Hydrate from localStorage on mount. setState-in-effect is
  // intentional here — we synchronise the client-only localStorage
  // state into React after SSR has emitted the English default.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const next = getInitialLocale();
    setLocaleState(next);
    setIsHydrated(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  // Persist locale changes to localStorage
  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale);
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, newLocale);
      // Update html lang attribute
      document.documentElement.lang = newLocale;
    }
  };

  const t = (en: string, km: string) => (locale === "en" ? en : km);

  // Prevent hydration mismatch by rendering with default (English) until hydrated.
  // SSR emits English content, which AI crawlers and non-JS user agents see.
  if (!isHydrated) {
    return (
      <LanguageContext.Provider value={{ locale: "en", setLocale, t: (en) => en }}>
        {children}
      </LanguageContext.Provider>
    );
  }

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
