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
  if (typeof window === "undefined") return "km";

  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === "en" || stored === "km") return stored;

  // Check browser preference
  const browserLang = navigator.language.toLowerCase();
  if (browserLang.startsWith("km")) return "km";
  if (browserLang.startsWith("en")) return "en";

  return "km"; // Default to Khmer
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("km");
  const [isHydrated, setIsHydrated] = useState(false);

  // Hydrate from localStorage on mount
  useEffect(() => {
    setLocaleState(getInitialLocale());
    setIsHydrated(true);
  }, []);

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

  // Prevent hydration mismatch by rendering with default until hydrated
  if (!isHydrated) {
    return (
      <LanguageContext.Provider value={{ locale: "km", setLocale, t: (_en, km) => km }}>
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
