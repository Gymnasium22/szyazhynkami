"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Award, Bookmark, ChevronDown, ChevronUp, Trees } from "lucide-react";
import {
  places as allPlaces,
  type Category,
  type Place,
  type Region,
} from "@/data/places";
import type { RouteId } from "@/data/routes";
import { placesForRoute, getRoutePlaceIds } from "@/data/routes";
import type { BasemapId } from "@/lib/mapBasemaps";
import { localizePlace } from "@/lib/localizePlace";
import { useVisitedPlaces } from "@/hooks/useVisitedPlaces";
import { useLang } from "@/i18n/LanguageContext";
import { LANG_LABEL } from "@/i18n";
import { QUIZ_PASS_SCORE, QUIZ_TOTAL } from "@/data/quiz";
import { Hero } from "@/components/Hero";
import { MapControls } from "@/components/MapControls";
import { PlaceModal } from "@/components/PlaceModal";
import { PlacesList } from "@/components/PlacesList";
import { Quiz } from "@/components/Quiz";
import { StatsStrip } from "@/components/StatsStrip";
import { TourBanner } from "@/components/TourBanner";
import { HowItWorks } from "@/components/HowItWorks";
import { Diploma } from "@/components/Diploma";
import { FirstVisitHint } from "@/components/FirstVisitHint";

const BelarusMap = dynamic(() => import("@/components/BelarusMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[min(72vh,680px)] w-full items-center justify-center rounded-2xl border border-forest-200 bg-forest-50 sm:h-[680px]">
      <div className="flex flex-col items-center gap-3 text-forest-600">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-forest-300 border-t-forest-700" />
        <p className="text-sm font-medium">…</p>
      </div>
    </div>
  ),
});

export function AppShell() {
  const { t, lang, setLang } = useLang();
  const mapSectionRef = useRef<HTMLElement>(null);
  const { visited, markVisited, resetVisited, getShareUrl } =
    useVisitedPlaces();

  const [search, setSearch] = useState("");
  const [region, setRegion] = useState<Region | "all">("all");
  const [category, setCategory] = useState<Category | "all">("all");
  // SSR-safe defaults (без window в initializer — иначе hydration mismatch)
  const [routeId, setRouteId] = useState<RouteId>("all");
  const [selected, setSelected] = useState<Place | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [focus, setFocus] = useState<{
    lat: number;
    lng: number;
    zoom?: number;
  } | null>(null);
  const [tourActive, setTourActive] = useState(false);
  const [tourIndex, setTourIndex] = useState(0);
  const [shareHint, setShareHint] = useState<string | null>(null);
  const [basemap, setBasemap] = useState<BasemapId>("scheme");
  const [listOpen, setListOpen] = useState(false);
  const [diplomaOpen, setDiplomaOpen] = useState(false);
  const [quizScore, setQuizScore] = useState<number | null>(null);

  // Восстановление route/quiz после mount (async — без cascade-render lint)
  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        const params = new URLSearchParams(window.location.search);
        const r = params.get("route");
        if (
          r === "all" ||
          r === "poozerie" ||
          r === "polesie" ||
          r === "symbols"
        ) {
          setRouteId(r);
        }
        const qs = localStorage.getItem("tayamnisy-quiz-score");
        if (qs != null && qs !== "") {
          const n = Number(qs);
          if (Number.isFinite(n)) setQuizScore(n);
        }
      } catch {
        /* ignore */
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const handleQuizCompleted = useCallback((score: number) => {
    setQuizScore(score);
    try {
      localStorage.setItem("tayamnisy-quiz-score", String(score));
    } catch {
      /* ignore */
    }
  }, []);

  const routePlaces = useMemo(() => placesForRoute(routeId), [routeId]);
  const routeIds = useMemo(
    () => new Set(getRoutePlaceIds(routeId)),
    [routeId]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return routePlaces.filter((p) => {
      if (region !== "all" && p.region !== region) return false;
      if (category !== "all" && p.category !== category) return false;
      if (!q) return true;
      const loc = localizePlace(p, lang);
      return (
        loc.name.toLowerCase().includes(q) ||
        loc.shortDesc.toLowerCase().includes(q) ||
        p.region.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    });
  }, [search, region, category, routePlaces, lang]);

  const localizedFiltered = useMemo(
    () => filtered.map((p) => localizePlace(p, lang)),
    [filtered, lang]
  );

  const localizedSelected = selected
    ? localizePlace(selected, lang)
    : null;

  const visitedOnRoute = visited.filter((id) => routeIds.has(id)).length;
  const routeTotal = routeIds.size;

  const diplomaEligible =
    visitedOnRoute >= routeTotal &&
    quizScore != null &&
    quizScore >= QUIZ_PASS_SCORE;

  const scrollToMap = useCallback(() => {
    mapSectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, []);

  const openPlace = useCallback(
    (place: Place) => {
      // always store raw place from data
      const raw = allPlaces.find((p) => p.id === place.id) ?? place;
      setSelected(raw);
      setModalOpen(true);
      markVisited(raw.id);
      setFocus({ lat: raw.lat, lng: raw.lng, zoom: 8.5 });
    },
    [markVisited]
  );

  const closeModal = useCallback(() => {
    setModalOpen(false);
    if (!tourActive) setSelected(null);
  }, [tourActive]);

  const startTour = useCallback(() => {
    scrollToMap();
    const list = filtered.length ? filtered : routePlaces;
    setTourActive(true);
    setTourIndex(0);
    const first = list[0];
    if (first) openPlace(first);
  }, [filtered, routePlaces, openPlace, scrollToMap]);

  const stopTour = useCallback(() => {
    setTourActive(false);
    setModalOpen(false);
    setSelected(null);
  }, []);

  const tourList = filtered.length ? filtered : routePlaces;

  const tourListRef = useRef(tourList);
  useEffect(() => {
    tourListRef.current = tourList;
  }, [tourList]);

  const tourNext = useCallback(() => {
    const list = tourListRef.current;
    setTourIndex((idx) => {
      if (idx >= list.length - 1) {
        queueMicrotask(() => stopTour());
        return idx;
      }
      const next = idx + 1;
      const place = list[next];
      if (place) queueMicrotask(() => openPlace(place));
      return next;
    });
  }, [openPlace, stopTour]);

  const tourPrev = useCallback(() => {
    const list = tourListRef.current;
    setTourIndex((idx) => {
      if (idx <= 0) return idx;
      const prev = idx - 1;
      const place = list[prev];
      if (place) queueMicrotask(() => openPlace(place));
      return prev;
    });
  }, [openPlace]);

  // Global keyboard when modal closed: Enter opens first filtered
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (modalOpen || diplomaOpen) return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (tourActive && e.key === "ArrowRight") {
        e.preventDefault();
        tourNext();
      }
      if (tourActive && e.key === "ArrowLeft") {
        e.preventDefault();
        tourPrev();
      }
      if (e.key === "Escape" && tourActive) {
        e.preventDefault();
        stopTour();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modalOpen, diplomaOpen, tourActive, tourNext, tourPrev, stopTour]);

  const handleShare = useCallback(async () => {
    const url = getShareUrl();
    const data = {
      title: t.hero.title,
      text: t.meta.description,
      url,
    };
    try {
      if (navigator.share) {
        await navigator.share(data);
        setShareHint(t.share.thanks);
      } else {
        await navigator.clipboard.writeText(url);
        setShareHint(t.share.copied);
      }
    } catch {
      try {
        await navigator.clipboard.writeText(url);
        setShareHint(t.share.copied);
      } catch {
        setShareHint(t.share.fail);
      }
    }
    setTimeout(() => setShareHint(null), 2500);
  }, [getShareUrl, t]);

  const onRouteChange = (id: RouteId) => {
    setRouteId(id);
    setTourActive(false);
    try {
      const url = new URL(window.location.href);
      if (id === "all") url.searchParams.delete("route");
      else url.searchParams.set("route", id);
      window.history.replaceState({}, "", url.toString());
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="min-h-screen bg-cream">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-forest-950/70 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-2 px-3 sm:px-6">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex min-w-0 items-center gap-2 text-white"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-600/90">
              <Trees className="h-4 w-4" />
            </span>
            <span className="truncate font-display text-sm font-bold tracking-tight sm:text-base">
              {t.hero.title}
            </span>
          </button>
          <nav className="flex items-center gap-0.5 text-sm sm:gap-2">
            <button
              type="button"
              onClick={scrollToMap}
              className="hidden rounded-lg px-2 py-1.5 text-emerald-50/90 transition hover:bg-white/10 hover:text-white sm:inline"
            >
              {t.nav.map}
            </button>
            <a
              href="#quiz"
              className="rounded-lg px-2 py-1.5 text-emerald-50/90 transition hover:bg-white/10 hover:text-white"
            >
              {t.nav.quiz}
            </a>
            <button
              type="button"
              onClick={() => setDiplomaOpen(true)}
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-emerald-50/90 transition hover:bg-white/10 hover:text-white"
              title={t.nav.diploma}
            >
              <Award className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{t.nav.diploma}</span>
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-2 py-1.5 text-white transition hover:bg-white/15 sm:px-3"
            >
              <Bookmark className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{t.nav.share}</span>
            </button>
            {/* Language toggle */}
            <div className="ml-1 flex rounded-lg border border-white/15 bg-white/5 p-0.5">
              {(["ru", "be"] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLang(l)}
                  className={`rounded-md px-2 py-1 text-xs font-bold transition ${
                    lang === l
                      ? "bg-white text-forest-900"
                      : "text-emerald-50/80 hover:text-white"
                  }`}
                >
                  {LANG_LABEL[l]}
                </button>
              ))}
            </div>
          </nav>
        </div>
      </header>

      <Hero onStart={scrollToMap} />

      <TourBanner
        active={tourActive}
        step={tourIndex}
        total={tourList.length}
        placeName={localizedSelected?.name}
        onContinue={() => {
          if (selected) openPlace(selected);
          else if (tourList[tourIndex]) openPlace(tourList[tourIndex]);
        }}
        onStop={stopTour}
      />

      <StatsStrip />

      <main className="relative z-10 mt-10">
        <section
          ref={mapSectionRef}
          id="map"
          className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-16 sm:px-6"
        >
          <div className="mb-6 text-center sm:text-left">
            <h2 className="font-display text-2xl font-bold text-forest-950 sm:text-3xl">
              {t.map.title}
            </h2>
            <p className="mt-2 max-w-2xl text-forest-600">{t.map.subtitle}</p>
          </div>

          <MapControls
            search={search}
            onSearchChange={setSearch}
            region={region}
            onRegionChange={setRegion}
            category={category}
            onCategoryChange={setCategory}
            routeId={routeId}
            onRouteChange={onRouteChange}
            onStartTour={startTour}
            tourActive={tourActive}
            onStopTour={stopTour}
            visitedCount={visitedOnRoute}
            totalCount={routeTotal}
            onShare={handleShare}
            onResetProgress={resetVisited}
          />

          {shareHint && (
            <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-800">
              {shareHint}
            </div>
          )}

          <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
            <BelarusMap
              places={filtered}
              visited={visited}
              selectedId={selected?.id ?? null}
              focus={focus}
              onSelect={openPlace}
              basemap={basemap}
              onBasemapChange={setBasemap}
            />

            {/* Mobile toggle for list */}
            <div className="lg:hidden">
              <button
                type="button"
                onClick={() => setListOpen((v) => !v)}
                className="flex w-full items-center justify-between rounded-2xl border border-forest-200 bg-white px-4 py-3 text-sm font-semibold text-forest-800 shadow-sm"
              >
                <span>
                  {listOpen ? t.map.listHide : t.map.listShow} (
                  {filtered.length})
                </span>
                {listOpen ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </button>
            </div>

            <aside
              className={`flex flex-col space-y-3 lg:max-h-[680px] ${
                listOpen ? "flex" : "hidden lg:flex"
              }`}
            >
              <div className="flex shrink-0 items-center justify-between gap-2">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-forest-600">
                  {t.map.places} ({filtered.length})
                </h3>
                {(filtered.length !== routePlaces.length ||
                  region !== "all" ||
                  category !== "all" ||
                  search) && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearch("");
                      setRegion("all");
                      setCategory("all");
                    }}
                    className="text-xs font-medium text-forest-600 underline-offset-2 hover:underline"
                  >
                    {t.map.resetFilters}
                  </button>
                )}
              </div>
              <div className="min-h-0 flex-1 overflow-y-auto pr-1">
                <PlacesList
                  places={localizedFiltered}
                  visited={visited}
                  selectedId={selected?.id ?? null}
                  onSelect={(p) => {
                    openPlace(p);
                    setListOpen(false);
                  }}
                />
              </div>
            </aside>
          </div>
        </section>

        <HowItWorks />

        <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6">
          <Quiz
            onCompleted={handleQuizCompleted}
            onOpenDiploma={() => setDiplomaOpen(true)}
            canOpenDiploma={diplomaEligible}
          />
        </section>

      </main>

      <footer className="border-t border-forest-200 bg-forest-950 text-emerald-100/80">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-10 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left sm:px-6">
          <div>
            <p className="font-display text-lg font-bold text-white">
              {t.hero.title}
            </p>
            <p className="mt-1 text-sm">{t.footer.tagline}</p>
          </div>
          <p className="text-xs text-emerald-200/50">{t.footer.made}</p>
        </div>
      </footer>

      <PlaceModal
        place={localizedSelected}
        open={modalOpen}
        onClose={closeModal}
        tourMode={tourActive}
        tourIndex={tourIndex}
        tourTotal={tourList.length}
        onTourPrev={tourPrev}
        onTourNext={tourNext}
      />

      <Diploma
        open={diplomaOpen}
        onClose={() => setDiplomaOpen(false)}
        eligible={diplomaEligible}
        visitedCount={visitedOnRoute}
        totalPlaces={routeTotal}
        quizScore={quizScore}
        quizTotal={QUIZ_TOTAL}
      />

      <FirstVisitHint />
    </div>
  );
}
