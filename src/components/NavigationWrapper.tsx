"use client";

import { useLanguage } from "@/context/LanguageContext";
import Navigation from "./Navigation";

export default function NavigationWrapper() {
  const { locale, setLocale } = useLanguage();

  return (
    <Navigation
      locale={locale}
      onLocaleChange={setLocale}
    />
  );
}
