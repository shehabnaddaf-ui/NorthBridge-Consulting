"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
} from "react";
import {
  translations,
  type Language,
  type Translations,
} from "@/src/constants/translations";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
  t: Translations;
  isRtl: boolean;
};

export const LanguageContext = createContext<LanguageContextValue | null>(null);

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }

  return context;
}

export function useLanguageContextValue(
  language: Language,
  setLanguage: (language: Language) => void
): LanguageContextValue {
  const toggleLanguage = useCallback(() => {
    setLanguage(language === "en" ? "ar" : "en");
  }, [language, setLanguage]);

  return useMemo(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      t: translations[language],
      isRtl: language === "ar",
    }),
    [language, setLanguage, toggleLanguage]
  );
}
