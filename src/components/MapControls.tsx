"use client";

import {
  Filter,
  Play,
  RotateCcw,
  Route,
  Search,
  Share2,
  X,
} from "lucide-react";
import { CATEGORIES, type Category, type Region } from "@/data/places";
import type { RouteId } from "@/data/routes";
import { useLang } from "@/i18n/LanguageContext";
import { cn } from "@/lib/utils";

interface MapControlsProps {
  search: string;
  onSearchChange: (v: string) => void;
  region: Region | "all";
  onRegionChange: (v: Region | "all") => void;
  category: Category | "all";
  onCategoryChange: (v: Category | "all") => void;
  routeId: RouteId;
  onRouteChange: (v: RouteId) => void;
  onStartTour: () => void;
  tourActive: boolean;
  onStopTour: () => void;
  visitedCount: number;
  totalCount: number;
  onShare: () => void;
  onResetProgress: () => void;
}

export function MapControls({
  search,
  onSearchChange,
  region,
  onRegionChange,
  category,
  onCategoryChange,
  routeId,
  onRouteChange,
  onStartTour,
  tourActive,
  onStopTour,
  visitedCount,
  totalCount,
  onShare,
  onResetProgress,
}: MapControlsProps) {
  const { t } = useLang();
  const progress = totalCount ? Math.round((visitedCount / totalCount) * 100) : 0;

  const routes: { id: RouteId; label: string; desc: string }[] = [
    { id: "all", label: t.map.routeAll, desc: "" },
    {
      id: "poozerie",
      label: t.map.routePoozerie,
      desc: t.map.routePoozerieDesc,
    },
    {
      id: "polesie",
      label: t.map.routePolesie,
      desc: t.map.routePolesieDesc,
    },
    {
      id: "symbols",
      label: t.map.routeSymbols,
      desc: t.map.routeSymbolsDesc,
    },
  ];

  return (
    <div className="space-y-3">
      {/* Routes */}
      <div className="rounded-2xl border border-forest-200/80 bg-white/95 p-3 shadow-lg backdrop-blur-md sm:p-4">
        <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-forest-600">
          <Route className="h-3.5 w-3.5" />
          {t.map.routes}
        </div>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {routes.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => onRouteChange(r.id)}
              className={cn(
                "rounded-xl border px-3 py-2.5 text-left transition",
                routeId === r.id
                  ? "border-forest-700 bg-forest-700 text-white shadow-md"
                  : "border-forest-100 bg-forest-50/50 text-forest-800 hover:border-forest-300"
              )}
            >
              <p className="text-sm font-semibold">{r.label}</p>
              {r.desc && (
                <p
                  className={cn(
                    "mt-0.5 text-xs",
                    routeId === r.id ? "text-emerald-100/90" : "text-forest-500"
                  )}
                >
                  {r.desc}
                </p>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-forest-200/80 bg-white/95 p-4 shadow-xl shadow-forest-950/10 backdrop-blur-md">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
          <div className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-forest-500" />
            <input
              type="search"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={t.map.search}
              className="w-full rounded-xl border border-forest-200 bg-forest-50/50 py-2.5 pl-10 pr-3 text-sm text-forest-950 placeholder:text-forest-400 outline-none transition focus:border-forest-500 focus:ring-2 focus:ring-forest-500/20"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="hidden items-center gap-1.5 text-xs font-medium text-forest-600 sm:flex">
              <Filter className="h-3.5 w-3.5" />
              {t.map.type}
            </div>
            <select
              value={category}
              onChange={(e) =>
                onCategoryChange(e.target.value as Category | "all")
              }
              className="max-w-full rounded-xl border border-forest-200 bg-white px-3 py-2 text-sm text-forest-900 outline-none focus:border-forest-500 focus:ring-2 focus:ring-forest-500/20"
              aria-label={t.map.type}
            >
              <option value="all">{t.map.allTypes}</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap gap-2">
            {tourActive ? (
              <button
                type="button"
                onClick={onStopTour}
                className="inline-flex items-center gap-2 rounded-xl bg-amber-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-amber-500"
              >
                <X className="h-4 w-4" />
                {t.map.stopTour}
              </button>
            ) : (
              <button
                type="button"
                onClick={onStartTour}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-forest-700 to-emerald-700 px-4 py-2.5 text-sm font-semibold text-white shadow-md transition hover:from-forest-600 hover:to-emerald-600"
              >
                <Play className="h-4 w-4" />
                {t.map.startTour}
              </button>
            )}

            <button
              type="button"
              onClick={onShare}
              className="inline-flex items-center gap-2 rounded-xl border border-forest-200 bg-white px-3 py-2.5 text-sm font-medium text-forest-800 transition hover:bg-forest-50"
              title={t.map.share}
            >
              <Share2 className="h-4 w-4" />
              <span className="hidden sm:inline">{t.map.share}</span>
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <span className="shrink-0 text-xs font-semibold uppercase tracking-wide text-forest-600">
              {t.map.progress}
            </span>
            <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-forest-100">
              <div
                className={cn(
                  "h-full rounded-full bg-gradient-to-r from-forest-600 to-emerald-500 transition-all duration-500",
                  progress === 100 && "from-emerald-500 to-lime-400"
                )}
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="shrink-0 text-sm font-semibold text-forest-800">
              {visitedCount} / {totalCount}
            </span>
          </div>
          {visitedCount > 0 && (
            <button
              type="button"
              onClick={onResetProgress}
              className="inline-flex items-center gap-1.5 text-xs text-forest-500 transition hover:text-forest-800"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {t.map.resetProgress}
            </button>
          )}
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-thin">
        <Chip
          active={region === "all"}
          onClick={() => onRegionChange("all")}
          label={t.map.all}
        />
        {/* Fixed region labels — data keys stay Russian */}
        {(
          [
            "Поозерье",
            "Полесье",
            "Центральная Беларусь",
            "Запад Беларуси",
          ] as Region[]
        ).map((r) => (
          <Chip
            key={r}
            active={region === r}
            onClick={() => onRegionChange(r)}
            label={
              r === "Поозерье"
                ? t.map.routePoozerie
                : r === "Полесье"
                  ? t.map.routePolesie
                  : r
            }
          />
        ))}
      </div>
    </div>
  );
}

function Chip({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition",
        active
          ? "border-forest-700 bg-forest-700 text-white shadow-sm"
          : "border-forest-200 bg-white/90 text-forest-700 hover:border-forest-400"
      )}
    >
      {label}
    </button>
  );
}
