"use client";

import { Compass, Sparkles } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";

interface TourBannerProps {
  active: boolean;
  step: number;
  total: number;
  placeName?: string;
  onContinue: () => void;
  onStop: () => void;
}

export function TourBanner({
  active,
  step,
  total,
  placeName,
  onContinue,
  onStop,
}: TourBannerProps) {
  const { t } = useLang();
  if (!active) return null;

  return (
    <div className="sticky top-14 z-40 border-b border-amber-200/80 bg-gradient-to-r from-amber-50 via-white to-emerald-50 shadow-sm">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-start gap-2 text-sm text-forest-800 sm:items-center">
          <Compass className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 sm:mt-0" />
          <p>
            <span className="font-semibold">{t.tour.mode}</span>
            <span className="text-forest-500">
              {" "}
              · {t.tour.step} {step + 1} / {total}
            </span>
            {placeName && (
              <span className="mt-0.5 block text-forest-700 sm:mt-0 sm:inline">
                {" "}
                — {placeName}
              </span>
            )}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={onContinue}
            className="inline-flex items-center gap-1.5 rounded-lg bg-forest-700 px-3 py-1.5 text-xs font-semibold text-white sm:text-sm"
          >
            <Sparkles className="h-3.5 w-3.5" />
            {t.tour.open}
          </button>
          <button
            type="button"
            onClick={onStop}
            className="rounded-lg border border-forest-200 bg-white px-3 py-1.5 text-xs font-medium text-forest-700 sm:text-sm"
          >
            {t.tour.exit}
          </button>
        </div>
      </div>
    </div>
  );
}
