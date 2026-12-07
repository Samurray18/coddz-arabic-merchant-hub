import { createContext, useContext, useEffect, useSyncExternalStore, type ReactNode } from "react";
import type { Lang } from "@/lib/coddz";
import {
  getLoadedTranslation,
  getStoredLang,
  LANGUAGE_STORAGE_KEY,
  loadTranslation,
  type TranslationBundle,
} from "@/lib/i18n";

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: TranslationBundle;
  dir: "rtl" | "ltr";
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const listeners = new Set<() => void>();
const storageListeners = new WeakMap<() => void, (event: StorageEvent) => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);

  if (typeof window !== "undefined") {
    const onStorage = (event: StorageEvent) => {
      if (event.key === LANGUAGE_STORAGE_KEY) listener();
    };
    storageListeners.set(listener, onStorage);
    window.addEventListener("storage", onStorage);
  }

  return () => {
    listeners.delete(listener);
    const onStorage = storageListeners.get(listener);
    if (onStorage) {
      window.removeEventListener("storage", onStorage);
      storageListeners.delete(listener);
    }
  };
}

function notify() {
  listeners.forEach((listener) => listener());
}

// The server cannot read localStorage, so every SSR render starts in Arabic.
// useSyncExternalStore keeps that server snapshot for hydration and then swaps
// in the stored language on the client without a hydration mismatch.
function getServerSnapshot(): Lang {
  return "ar";
}

function setLang(next: Lang) {
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
    } catch {
      // Storage can be unavailable in private or sandboxed contexts.
    }
  }
  notify();
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribe, getStoredLang, getServerSnapshot);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  // Load the active non-Arabic bundle (code-split chunk), then re-render.
  // Until it arrives getLoadedTranslation falls back to Arabic, matching SSR.
  useEffect(() => {
    let cancelled = false;
    loadTranslation(lang).then(() => {
      if (!cancelled) notify();
    });
    return () => {
      cancelled = true;
    };
  }, [lang]);

  const value: LanguageContextValue = {
    lang,
    setLang,
    t: getLoadedTranslation(lang),
    dir: lang === "ar" ? "rtl" : "ltr",
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}

export function useT() {
  return useLanguage().t;
}
