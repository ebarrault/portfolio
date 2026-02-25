import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

type Locale = "fr" | "en";

function getNested(obj: Record<string, unknown>, path: string): string | null {
  const val = path.split(".").reduce((o: unknown, k) => {
    if (o != null && typeof o === "object" && k in o) return (o as Record<string, unknown>)[k];
    return null;
  }, obj);
  return typeof val === "string" ? val : null;
}

const I18nContext = createContext<{
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
  tHtml: (key: string) => string;
} | null>(null);

const LOCALES_PATH = "/locales";

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    if (typeof window === "undefined") return "fr";
    const saved = localStorage.getItem("lang") as Locale | null;
    if (saved === "fr" || saved === "en") return saved;
    return navigator.language?.startsWith("en") ? "en" : "fr";
  });
  const [messages, setMessages] = useState<Record<string, unknown>>({});

  useEffect(() => {
    fetch(`${LOCALES_PATH}/${locale}.json`)
      .then((r) => r.json())
      .then(setMessages)
      .catch(() => setMessages({}));
  }, [locale]);

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    localStorage.setItem("lang", l);
  }, []);

  const t = useCallback(
    (key: string) => getNested(messages as Record<string, unknown>, key) ?? key,
    [messages]
  );

  const tHtml = useCallback(
    (key: string) => getNested(messages as Record<string, unknown>, key) ?? "",
    [messages]
  );

  useEffect(() => {
    document.documentElement.lang = locale === "fr" ? "fr" : "en";
  }, [locale]);

  return (
    <I18nContext.Provider value={{ locale, setLocale, t, tHtml }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
