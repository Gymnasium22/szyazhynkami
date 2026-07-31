"use client";

import { useCallback, useSyncExternalStore } from "react";
import { Sparkles } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";

const KEY = "tayamnisy-hint-seen";
const listeners = new Set<() => void>();

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function getSnapshot(): boolean {
  try {
    return !localStorage.getItem(KEY);
  } catch {
    return false;
  }
}

function getServerSnapshot(): boolean {
  // всегда false на сервере — без hydration mismatch
  return false;
}

export function FirstVisitHint() {
  const { t } = useLang();
  const show = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const dismiss = useCallback(() => {
    try {
      localStorage.setItem(KEY, "1");
    } catch {
      /* ignore */
    }
    listeners.forEach((l) => l());
  }, []);

  if (!show) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-[1500] mx-auto max-w-md sm:left-auto sm:right-6">
      <div className="rounded-2xl border border-forest-200 bg-white p-4 shadow-2xl shadow-forest-950/20">
        <div className="flex gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest-100 text-forest-700">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-forest-900">{t.hint.title}</p>
            <p className="mt-1 text-sm leading-relaxed text-forest-600">
              {t.hint.text}
            </p>
            <button
              type="button"
              onClick={dismiss}
              className="mt-3 rounded-xl bg-forest-700 px-4 py-2 text-sm font-semibold text-white"
            >
              {t.hint.gotIt}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
