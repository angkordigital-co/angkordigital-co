"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function SkipLink() {
  const { t } = useLanguage();

  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-solar-500 focus:text-navy-950 focus:rounded-lg focus:font-semibold focus:outline-none focus:ring-2 focus:ring-solar-400 focus:ring-offset-2 focus:ring-offset-navy-950 transition-all"
    >
      {t("Skip to main content", "រំលងទៅខ្លឹមសារសំខាន់")}
    </a>
  );
}
