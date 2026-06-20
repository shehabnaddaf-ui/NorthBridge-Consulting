"use client";

import { useLanguage } from "@/src/hooks/useLanguage";

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      className="flex items-center rounded-sm border border-white/10 bg-white/5 p-0.5 backdrop-blur-sm"
      role="group"
      aria-label={language === "en" ? t.nav.switchToArabic : t.nav.switchToEnglish}
    >
      <button
        type="button"
        onClick={() => setLanguage("en")}
        aria-pressed={language === "en"}
        className={`rounded-sm px-3 py-1.5 text-xs font-medium tracking-wider uppercase transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
          language === "en"
            ? "bg-accent text-bg-primary shadow-[0_2px_12px_rgba(20,184,166,0.3)]"
            : "text-text-secondary hover:text-text-primary"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLanguage("ar")}
        aria-pressed={language === "ar"}
        className={`rounded-sm px-3 py-1.5 text-xs font-medium tracking-wider transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
          language === "ar"
            ? "bg-accent text-bg-primary shadow-[0_2px_12px_rgba(20,184,166,0.3)]"
            : "text-text-secondary hover:text-text-primary"
        }`}
      >
        AR
      </button>
    </div>
  );
}
