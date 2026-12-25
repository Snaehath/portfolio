import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import german from "@/messages/de.json";
import type { LocalizedText } from "@/lib/data";

export type Locale = "en" | "de";
/** Interface strings use their English text as the key; only German needs a lookup. */
export type TranslationKey = keyof typeof german;

interface I18nContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
}

const STORAGE_KEY = "portfolio-locale";
const I18nContext = createContext<I18nContextValue | null>(null);

export const TranslationProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [locale, setLocale] = useState<Locale>(() =>
    window.localStorage.getItem(STORAGE_KEY)?.toLowerCase() === "de" ? "de" : "en"
  );

  useEffect(() => {
    document.documentElement.lang = locale;
    window.localStorage.setItem(STORAGE_KEY, locale);
  }, [locale]);

  const value = useMemo(() => ({ locale, setLocale }), [locale]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export const useLocale = (): I18nContextValue => {
  const context = useContext(I18nContext);
  if (!context) throw new Error("useLocale must be used within TranslationProvider");
  return context;
};

/** `t` translates interface strings; `tx` picks the current language from portfolio content. */
export const useTranslations = () => {
  const { locale } = useLocale();
  const t = useCallback(
    (key: TranslationKey, values: Record<string, string | number> = {}): string =>
      (locale === "de" ? german[key] : key).replace(/\{(\w+)\}/g, (match, name: string) => String(values[name] ?? match)),
    [locale]
  );
  const tx = useCallback((text: LocalizedText): string => text[locale], [locale]);
  return { t, tx };
};
