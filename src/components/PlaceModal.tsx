"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  Flag,
  ImageIcon,
  MapPin,
  Sparkles,
  X,
  ChevronLeft,
  ChevronRight,
  PlayCircle,
  ExternalLink,
  Link2,
} from "lucide-react";
import { useEffect, useState } from "react";
import type { Place } from "@/data/places";
import { useLang } from "@/i18n/LanguageContext";
import { cn } from "@/lib/utils";

type TabId = "history" | "facts" | "media" | "significance";

interface PlaceModalProps {
  place: Place | null;
  open: boolean;
  onClose: () => void;
  tourMode?: boolean;
  tourIndex?: number;
  tourTotal?: number;
  onTourPrev?: () => void;
  onTourNext?: () => void;
}

export function PlaceModal({
  place,
  open,
  onClose,
  tourMode,
  tourIndex = 0,
  tourTotal = 0,
  onTourPrev,
  onTourNext,
}: PlaceModalProps) {
  const { t } = useLang();
  const [tab, setTab] = useState<TabId>("history");
  const placeKey = place?.id ?? 0;

  // Сброс вкладки при смене объекта (без setState в effect)
  const [seenPlaceId, setSeenPlaceId] = useState(placeKey);
  if (placeKey !== seenPlaceId) {
    setSeenPlaceId(placeKey);
    if (tab !== "history") setTab("history");
  }

  const TABS: { id: TabId; label: string; icon: typeof BookOpen }[] = [
    { id: "history", label: t.modal.history, icon: BookOpen },
    { id: "facts", label: t.modal.facts, icon: Sparkles },
    { id: "media", label: t.modal.media, icon: ImageIcon },
    { id: "significance", label: t.modal.significance, icon: Flag },
  ];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
      if (tourMode && e.key === "ArrowRight") {
        e.preventDefault();
        onTourNext?.();
      }
      if (tourMode && e.key === "ArrowLeft") {
        e.preventDefault();
        onTourPrev?.();
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose, tourMode, onTourNext, onTourPrev]);

  return (
    <AnimatePresence>
      {open && place && (
        <motion.div
          className="fixed inset-0 z-[2000] flex items-end justify-center sm:items-center sm:p-4 md:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            className="absolute inset-0 bg-forest-950/70 backdrop-blur-sm"
            aria-label={t.modal.close}
            onClick={onClose}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="place-modal-title"
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.98 }}
            transition={{ type: "spring", damping: 28, stiffness: 320 }}
            className="relative z-10 flex max-h-[92svh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:max-h-[88vh] sm:rounded-3xl lg:max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header banner */}
            <div className="relative shrink-0 overflow-hidden text-white">
              {place.photos[0] ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={place.photos[0]}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover"
                  aria-hidden
                />
              ) : null}
              <div
                className={cn(
                  "absolute inset-0 bg-gradient-to-br opacity-90",
                  place.accent
                )}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-black/10" />
              <div className="relative px-5 pb-5 pt-12 sm:px-8 sm:pt-8">
                <button
                  type="button"
                  onClick={onClose}
                  className="absolute right-4 top-4 rounded-full bg-black/35 p-2 text-white transition hover:bg-black/50"
                  aria-label={t.modal.close}
                >
                  <X className="h-5 w-5" />
                </button>

                <div className="mb-3 flex flex-wrap gap-2">
                  <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur">
                    {place.region}
                  </span>
                  <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur">
                    {place.category}
                  </span>
                </div>
                <h2
                  id="place-modal-title"
                  className="font-display text-2xl font-bold leading-tight drop-shadow sm:text-3xl"
                >
                  {place.name}
                </h2>
                <p className="mt-2 flex items-start gap-2 text-sm text-white/90">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                  {place.shortDesc}
                </p>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex shrink-0 gap-1 overflow-x-auto border-b border-forest-100 bg-forest-50/80 px-2 sm:px-4">
              {TABS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={cn(
                    "flex shrink-0 items-center gap-1.5 border-b-2 px-3 py-3 text-xs font-semibold transition sm:text-sm",
                    tab === id
                      ? "border-forest-700 text-forest-800"
                      : "border-transparent text-forest-500 hover:text-forest-700"
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span className="max-w-[9rem] truncate sm:max-w-none">
                    {label}
                  </span>
                </button>
              ))}
            </div>

            {/* Content */}
            <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={tab}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                >
                  {tab === "history" && (
                    <div className="space-y-4">
                      <h3 className="text-sm font-semibold uppercase tracking-wide text-forest-600">
                        {t.modal.historyTitle}
                      </h3>
                      <p className="text-base leading-relaxed text-forest-900">
                        {place.history}
                      </p>
                      <p className="rounded-2xl border border-forest-100 bg-forest-50 p-4 text-sm leading-relaxed text-forest-700">
                        {place.shortDesc}
                      </p>
                      {place.sources?.length > 0 && (
                        <div className="rounded-2xl border border-forest-100 bg-white p-4">
                          <h4 className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-forest-600">
                            <Link2 className="h-3.5 w-3.5" />
                            {t.modal.sources}
                          </h4>
                          <ul className="space-y-2">
                            {place.sources.map((s) => (
                              <li key={s.url}>
                                <a
                                  href={s.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-start gap-1.5 text-sm font-medium text-forest-700 underline-offset-2 hover:text-forest-900 hover:underline"
                                >
                                  <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                                  {s.title}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}

                  {tab === "facts" && (
                    <div className="space-y-4">
                      <h3 className="text-sm font-semibold uppercase tracking-wide text-forest-600">
                        {t.modal.factsTitle}
                      </h3>
                      <ul className="space-y-3">
                        {place.facts.map((fact, i) => (
                          <li
                            key={i}
                            className="flex gap-3 rounded-2xl border border-amber-100 bg-gradient-to-br from-amber-50/80 to-white p-4"
                          >
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-100 text-sm font-bold text-amber-800">
                              {i + 1}
                            </span>
                            <p className="text-sm leading-relaxed text-forest-900 sm:text-base">
                              {fact}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {tab === "media" && (
                    <div className="space-y-4">
                      <h3 className="text-sm font-semibold uppercase tracking-wide text-forest-600">
                        {t.modal.mediaTitle}
                      </h3>
                      {place.photos.length === 0 && place.videos.length === 0 ? (
                        <div
                          className={cn(
                            "flex min-h-[200px] flex-col items-center justify-center rounded-2xl bg-gradient-to-br p-8 text-center text-white",
                            place.accent
                          )}
                        >
                          <ImageIcon className="mb-3 h-10 w-10 opacity-80" />
                          <p className="font-medium">{t.modal.mediaSoon}</p>
                          <p className="mt-1 max-w-xs text-sm text-white/80">
                            {t.modal.mediaSoonHint}
                          </p>
                        </div>
                      ) : (
                        <>
                          <div className="grid gap-3 sm:grid-cols-2">
                            {place.photos.map((src, i) => (
                              <figure
                                key={src + i}
                                className={cn(
                                  "group relative aspect-[4/3] overflow-hidden rounded-2xl bg-gradient-to-br shadow-md",
                                  place.accent
                                )}
                              >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={src}
                                  alt={
                                    place.photoCaptions?.[i] ??
                                    `${place.name} — фото ${i + 1}`
                                  }
                                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                  loading="lazy"
                                  onError={(e) => {
                                    const el = e.target as HTMLImageElement;
                                    el.style.opacity = "0";
                                  }}
                                />
                                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent p-3 pt-10">
                                  <span className="text-xs font-medium text-white sm:text-sm">
                                    {place.photoCaptions?.[i] ??
                                      `${t.modal.photoN} ${i + 1}`}
                                  </span>
                                </figcaption>
                              </figure>
                            ))}
                            {place.videos.map((url, i) => (
                              <a
                                key={url + i}
                                href={url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-forest-200 bg-forest-50 text-forest-700 transition hover:border-forest-400 hover:bg-forest-100"
                              >
                                <PlayCircle className="h-10 w-10" />
                                <span className="text-sm font-medium">
                                  {t.modal.watchVideo}
                                </span>
                              </a>
                            ))}
                          </div>
                          {place.photoNote && (
                            <p className="text-xs leading-relaxed text-forest-500">
                              {place.photoNote}
                            </p>
                          )}
                          {place.sources?.length > 0 && (
                            <div className="rounded-xl border border-forest-100 bg-forest-50/80 p-3">
                              <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-forest-600">
                                {t.modal.officialMedia}
                              </p>
                              <ul className="space-y-1">
                                {place.sources.map((s) => (
                                  <li key={`media-${s.url}`}>
                                    <a
                                      href={s.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1 text-xs font-medium text-forest-700 hover:underline"
                                    >
                                      <ExternalLink className="h-3 w-3" />
                                      {s.title}
                                    </a>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  )}

                  {tab === "significance" && (
                    <div className="space-y-4">
                      <div className="overflow-hidden rounded-2xl border border-red-100 bg-gradient-to-br from-red-50 via-white to-forest-50 p-6">
                        <div className="mb-3 flex items-center gap-2">
                          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-red-600 to-red-700 text-white shadow">
                            <Flag className="h-4 w-4" />
                          </div>
                          <h3 className="font-display text-lg font-bold text-forest-900">
                            {t.modal.significanceTitle}
                          </h3>
                        </div>
                        <p className="text-base leading-relaxed text-forest-800">
                          {place.significance}
                        </p>
                        <p className="mt-4 border-l-4 border-forest-600 pl-4 text-sm italic text-forest-600">
                          {t.modal.quote}
                        </p>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Tour footer */}
            {tourMode && (
              <div className="flex shrink-0 items-center justify-between gap-3 border-t border-forest-100 bg-forest-50 px-5 py-3 sm:px-8">
                <button
                  type="button"
                  onClick={onTourPrev}
                  disabled={tourIndex <= 0}
                  className="inline-flex items-center gap-1 rounded-xl border border-forest-200 bg-white px-3 py-2 text-sm font-medium text-forest-800 disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                  {t.tour.back}
                </button>
                <span className="text-sm font-semibold text-forest-700">
                  {t.tour.step} {tourIndex + 1} / {tourTotal}
                </span>
                <button
                  type="button"
                  onClick={onTourNext}
                  className="inline-flex items-center gap-1 rounded-xl bg-forest-700 px-3 py-2 text-sm font-semibold text-white"
                >
                  {tourIndex >= tourTotal - 1 ? t.tour.finish : t.tour.next}
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
