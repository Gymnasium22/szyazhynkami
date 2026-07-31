"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

const STORAGE_KEY = "tayamnisy-visited";
const listeners = new Set<() => void>();
const EMPTY: number[] = Object.freeze([]) as unknown as number[];

function emit() {
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function parseVisitedParam(raw: string | null): number[] {
  if (!raw) return [];
  return raw
    .split(",")
    .map((s) => Number(s.trim()))
    .filter((n) => Number.isFinite(n) && n > 0);
}

function readVisited(): number[] {
  if (typeof window === "undefined") return EMPTY;
  try {
    const fromUrl = parseVisitedParam(
      new URLSearchParams(window.location.search).get("visited")
    );
    if (fromUrl.length) return Array.from(new Set(fromUrl));
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as number[];
      if (Array.isArray(parsed)) {
        return parsed.filter((n) => Number.isFinite(n) && n > 0);
      }
    }
  } catch {
    /* ignore */
  }
  return EMPTY;
}

let cache: number[] = EMPTY;
let cacheKey = "";

function getSnapshot(): number[] {
  const next = readVisited();
  const key = next.length ? next.join(",") : "";
  if (key !== cacheKey) {
    cache = next.length ? next : EMPTY;
    cacheKey = key;
  }
  return cache;
}

function getServerSnapshot(): number[] {
  return EMPTY;
}

function writeUrlVisited(ids: number[]) {
  if (typeof window === "undefined") return;
  try {
    const url = new URL(window.location.href);
    if (ids.length === 0) url.searchParams.delete("visited");
    else url.searchParams.set("visited", ids.join(","));
    window.history.replaceState({}, "", url.toString());
  } catch {
    /* ignore */
  }
}

function persist(next: number[]) {
  cache = next.length ? next : EMPTY;
  cacheKey = next.join(",");
  try {
    if (next.length) localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
  writeUrlVisited(next);
  emit();
}

export function useVisitedPlaces() {
  const visited = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const markVisited = useCallback((id: number) => {
    const prev = getSnapshot();
    if (prev.includes(id)) return;
    persist([...prev, id]);
  }, []);

  const resetVisited = useCallback(() => {
    persist([]);
  }, []);

  const getShareUrl = useCallback(() => {
    if (typeof window === "undefined") return "";
    const url = new URL(window.location.href);
    const ids = getSnapshot();
    if (ids.length) url.searchParams.set("visited", ids.join(","));
    else url.searchParams.delete("visited");
    try {
      const lang = localStorage.getItem("tayamnisy-lang");
      if (lang === "be" || lang === "ru") url.searchParams.set("lang", lang);
    } catch {
      /* ignore */
    }
    return url.toString();
  }, []);

  return useMemo(
    () => ({
      visited,
      markVisited,
      resetVisited,
      ready: true,
      getShareUrl,
    }),
    [visited, markVisited, resetVisited, getShareUrl]
  );
}
