import React, { createContext, useContext, useState, useEffect } from "react";
import type { Language } from "@/i18n/translations";
import { getTranslation } from "@/i18n/translations";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (path: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    // Check localStorage first
    const saved = localStorage.getItem("webmind-language");
    if (saved === "pt-BR" || saved === "en") return saved;

    // Check browser language
    const browserLang = navigator.language;
    if (browserLang.startsWith("pt")) return "pt-BR";

    return "en";
  });

  useEffect(() => {
    localStorage.setItem("webmind-language", language);
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = (path: string) => getTranslation(language, path);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
