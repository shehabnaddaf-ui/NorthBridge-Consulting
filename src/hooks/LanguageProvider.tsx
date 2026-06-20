"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import {
  LANGUAGE_STORAGE_KEY,
  type Language,
} from "@/src/constants/translations";
import {
  LanguageContext,
  useLanguageContextValue,
} from "@/src/hooks/useLanguage";

function readStoredLanguage(): Language {
  if (typeof window === "undefined") return "en";

  const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
  return stored === "ar" ? "ar" : "en";
}

function applyDocumentLanguage(language: Language) {
  const root = document.documentElement;
  root.lang = language;
  root.dir = language === "ar" ? "rtl" : "ltr";
  document.body.dataset.language = language;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window === "undefined") return "en";
    return readStoredLanguage();
  });

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next);
    localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
    applyDocumentLanguage(next);
  }, []);

  useEffect(() => {
    applyDocumentLanguage(language);
  }, [language]);

  const value = useLanguageContextValue(language, setLanguage);

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}
