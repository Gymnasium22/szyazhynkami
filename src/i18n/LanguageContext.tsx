"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";
import { dictionaries, type Dictionary, type Lang } from "./index";

const STORAGE_KEY = "tayamnisy-lang";
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function readLang(): Lang {
  if (typeof window === "undefined") return "ru";
  try {
    const p = new URLSearchParams(window.location.search).get("lang");
    if (p === "be" || p === "ru") return p;
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "be" || saved === "ru") return saved;
  } catch {
    /* ignore */
  }
  return "ru";
}

let cachedLang: Lang = "ru";

function getSnapshot(): Lang {
  const next = readLang();
  cachedLang = next;
  return cachedLang;
}

function getServerSnapshot(): Lang {
  return "ru";
}

type Ctx = {
  lang: Lang;
  t: Dictionary;
  setLang: (l: Lang) => void;
};

const LanguageContext = createContext<Ctx | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setLang = useCallback((l: Lang) => {
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* ignore */
    }
    if (typeof window !== "undefined") {
      try {
        const url = new URL(window.location.href);
        url.searchParams.set("lang", l);
        window.history.replaceState({}, "", url.toString());
      } catch {
        /* ignore */
      }
      document.documentElement.lang = l === "be" ? "be" : "ru";
    }
    cachedLang = l;
    emit();
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "be" ? "be" : "ru";
  }, [lang]);

  const value = useMemo(
    () => ({ lang, t: dictionaries[lang], setLang }),
    [lang, setLang]
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used within LanguageProvider");
  return ctx;
}
