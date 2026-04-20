"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import Link from "next/link";
import { navigationItems } from "@/data/services";

interface NavigationProps {
  locale?: "en" | "km";
  onLocaleChange?: (locale: "en" | "km") => void;
}

// UK Flag SVG
function UKFlag({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 60 30" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
      <clipPath id="uk">
        <rect width="60" height="30" />
      </clipPath>
      <g clipPath="url(#uk)">
        <rect width="60" height="30" fill="#012169" />
        <path d="M0,0 60,30 M60,0 0,30" stroke="#fff" strokeWidth="6" />
        <path d="M0,0 60,30 M60,0 0,30" clipPath="url(#uk)" stroke="#C8102E" strokeWidth="4" />
        <path d="M30,0 V30 M0,15 H60" stroke="#fff" strokeWidth="10" />
        <path d="M30,0 V30 M0,15 H60" stroke="#C8102E" strokeWidth="6" />
      </g>
    </svg>
  );
}

// Cambodia Flag SVG
function CambodiaFlag({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 75 50" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
      <rect width="75" height="50" fill="#032EA1" />
      <rect width="75" height="25" y="12.5" fill="#E00025" />
      <g fill="#fff">
        {/* Simplified Angkor Wat temple */}
        <rect x="30" y="22" width="15" height="10" />
        <rect x="33" y="18" width="9" height="6" />
        <rect x="35" y="15" width="5" height="5" />
        <rect x="36.5" y="12" width="2" height="4" />
      </g>
    </svg>
  );
}

export default function Navigation({
  locale = "km",
  onLocaleChange,
}: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const servicesButtonRef = useRef<HTMLButtonElement>(null);

  const handleLocaleToggle = (newLocale: "en" | "km") => {
    if (onLocaleChange) {
      onLocaleChange(newLocale);
    }
  };

  // Handle keyboard navigation for dropdown
  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsServicesOpen(false);
        servicesButtonRef.current?.focus();
      } else if (event.key === "ArrowDown" && isServicesOpen) {
        event.preventDefault();
        const firstItem = dropdownRef.current?.querySelector("a");
        firstItem?.focus();
      }
    },
    [isServicesOpen]
  );

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsServicesOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-navy-950/80 backdrop-blur-lg border-b border-navy-800/50" role="banner">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label={locale === "km" ? "ម៉ឺនុយចម្បង" : "Main navigation"}>
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold tracking-tight text-slate-50 font-[family-name:var(--font-display)]">
              Angkor Digital
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:gap-8">
            <Link
              href="/"
              className="text-sm font-medium text-slate-300 hover:text-slate-50 transition-colors duration-150"
            >
              {locale === "km" ? "ទំព័រដើម" : "Home"}
            </Link>

            {/* Services Dropdown */}
            <div className="relative" ref={dropdownRef} onKeyDown={handleKeyDown}>
              <button
                ref={servicesButtonRef}
                onMouseEnter={() => setIsServicesOpen(true)}
                onMouseLeave={() => setIsServicesOpen(false)}
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                aria-expanded={isServicesOpen}
                aria-haspopup="menu"
                aria-controls="services-menu"
                className="flex items-center gap-1 text-sm font-medium text-slate-300 hover:text-slate-50 transition-colors duration-150"
              >
                {locale === "km" ? "សេវាកម្ម" : "Services"}
                <svg
                  className={`w-4 h-4 transition-transform duration-150 ${isServicesOpen ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {/* Dropdown Menu */}
              <div
                id="services-menu"
                role="menu"
                aria-label={locale === "km" ? "សេវាកម្ម" : "Services"}
                onMouseEnter={() => setIsServicesOpen(true)}
                onMouseLeave={() => setIsServicesOpen(false)}
                className={`absolute top-full left-0 mt-2 w-72 rounded-xl glass shadow-xl transition-all duration-300 ${
                  isServicesOpen
                    ? "opacity-100 visible translate-y-0"
                    : "opacity-0 invisible -translate-y-2"
                }`}
              >
                <div className="p-2">
                  {navigationItems.map((item) => (
                    <a
                      key={item.id}
                      href={item.href}
                      role="menuitem"
                      onClick={() => setIsServicesOpen(false)}
                      className="block px-4 py-2.5 rounded-lg text-sm text-slate-300 hover:bg-navy-700/50 hover:text-solar-500 focus:bg-navy-700/50 focus:text-solar-500 focus:outline-none transition-colors duration-150"
                    >
                      {locale === "km" ? item.name.km : item.name.en}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <a
              href="/about"
              className="text-sm font-medium text-slate-300 hover:text-slate-50 transition-colors duration-150"
            >
              {locale === "km" ? "អំពីយើង" : "About"}
            </a>

            <a
              href="/contact"
              className="text-sm font-medium text-slate-300 hover:text-slate-50 transition-colors duration-150"
            >
              {locale === "km" ? "ទំនាក់ទំនង" : "Contact"}
            </a>

            {/* Language Toggle with Flags */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleLocaleToggle("en")}
                className={`w-8 h-6 rounded overflow-hidden border-2 transition-all duration-150 ${
                  locale === "en"
                    ? "border-solar-500 shadow-sm shadow-solar-500/30"
                    : "border-transparent opacity-60 hover:opacity-100"
                }`}
                aria-label="Switch to English"
                title="English"
              >
                <UKFlag className="w-full h-full" />
              </button>
              <button
                onClick={() => handleLocaleToggle("km")}
                className={`w-8 h-6 rounded overflow-hidden border-2 transition-all duration-150 ${
                  locale === "km"
                    ? "border-solar-500 shadow-sm shadow-solar-500/30"
                    : "border-transparent opacity-60 hover:opacity-100"
                }`}
                aria-label="Switch to Khmer"
                title="ភាសាខ្មែរ"
              >
                <CambodiaFlag className="w-full h-full" />
              </button>
            </div>

            {/* CTA Button */}
            <Link
              href="/geo-audit"
              className="px-4 py-2 text-sm font-semibold text-navy-950 bg-solar-500 rounded-full hover:bg-solar-400 hover:shadow-glow transition-all duration-150"
            >
              {locale === "km" ? "ការពិនិត្យ GEO ឥតគិតថ្លៃ" : "Free GEO Audit"}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-3">
            {/* Mobile Language Flags */}
            <div className="flex items-center gap-1">
              <button
                onClick={() => handleLocaleToggle("en")}
                className={`w-7 h-5 rounded overflow-hidden border-2 transition-all duration-150 ${
                  locale === "en"
                    ? "border-solar-500"
                    : "border-transparent opacity-60"
                }`}
                aria-label="Switch to English"
              >
                <UKFlag className="w-full h-full" />
              </button>
              <button
                onClick={() => handleLocaleToggle("km")}
                className={`w-7 h-5 rounded overflow-hidden border-2 transition-all duration-150 ${
                  locale === "km"
                    ? "border-solar-500"
                    : "border-transparent opacity-60"
                }`}
                aria-label="Switch to Khmer"
              >
                <CambodiaFlag className="w-full h-full" />
              </button>
            </div>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
              className="p-2 text-slate-300 hover:text-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-500 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950 rounded-lg"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            isMenuOpen ? "max-h-screen pb-4" : "max-h-0"
          }`}
        >
          <div className="flex flex-col gap-2 pt-4">
            <Link
              href="/"
              className="px-4 py-2 text-sm font-medium text-slate-300 hover:bg-navy-800 rounded-lg"
            >
              {locale === "km" ? "ទំព័រដើម" : "Home"}
            </Link>

            {/* Mobile Services Accordion */}
            <div>
              <button
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                className="w-full flex items-center justify-between px-4 py-2 text-sm font-medium text-slate-300 hover:bg-navy-800 rounded-lg"
              >
                {locale === "km" ? "សេវាកម្ម" : "Services"}
                <svg
                  className={`w-4 h-4 transition-transform ${isServicesOpen ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  isServicesOpen ? "max-h-screen" : "max-h-0"
                }`}
              >
                <div className="pl-4 pt-1 space-y-1">
                  {navigationItems.map((item) => (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={() => {
                        setIsServicesOpen(false);
                        setIsMenuOpen(false);
                      }}
                      className="block px-4 py-2 text-sm text-slate-400 hover:bg-navy-800 hover:text-solar-500 rounded-lg"
                    >
                      {locale === "km" ? item.name.km : item.name.en}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <a
              href="/about"
              className="px-4 py-2 text-sm font-medium text-slate-300 hover:bg-navy-800 rounded-lg"
            >
              {locale === "km" ? "អំពីយើង" : "About"}
            </a>

            <a
              href="/contact"
              className="px-4 py-2 text-sm font-medium text-slate-300 hover:bg-navy-800 rounded-lg"
            >
              {locale === "km" ? "ទំនាក់ទំនង" : "Contact"}
            </a>

            <div className="px-4 pt-2">
              <Link
                href="/geo-audit"
                onClick={() => setIsMenuOpen(false)}
                className="block w-full px-4 py-2 text-sm font-semibold text-center text-navy-950 bg-solar-500 rounded-full hover:bg-solar-400"
              >
                {locale === "km" ? "ការពិនិត្យ GEO ឥតគិតថ្លៃ" : "Free GEO Audit"}
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
