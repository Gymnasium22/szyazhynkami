"use client";

import { Check, MapPin } from "lucide-react";
import type { Place } from "@/data/places";
import { useLang } from "@/i18n/LanguageContext";
import { cn } from "@/lib/utils";

interface PlacesListProps {
  places: Place[];
  visited: number[];
  selectedId: number | null;
  onSelect: (place: Place) => void;
}

export function PlacesList({
  places,
  visited,
  selectedId,
  onSelect,
}: PlacesListProps) {
  const { t } = useLang();

  if (places.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-forest-200 bg-white/80 p-6 text-center text-sm text-forest-500">
        {t.map.empty}
      </div>
    );
  }

  return (
    <ul className="grid gap-2 sm:grid-cols-2 xl:grid-cols-1">
      {places.map((place) => {
        const isVisited = visited.includes(place.id);
        const isSelected = selectedId === place.id;
        return (
          <li key={place.id}>
            <button
              type="button"
              onClick={() => onSelect(place)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  onSelect(place);
                }
              }}
              className={cn(
                "group flex w-full gap-3 rounded-2xl border p-3 text-left transition",
                isSelected
                  ? "border-forest-600 bg-forest-50 shadow-md ring-2 ring-forest-500/15"
                  : "border-forest-100 bg-white/90 hover:border-forest-300 hover:shadow-sm"
              )}
            >
              <div
                className={cn(
                  "relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br text-white",
                  place.accent
                )}
              >
                {place.photos[0] ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={place.photos[0]}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover"
                    loading="lazy"
                  />
                ) : null}
                <span className="relative z-10 flex h-full w-full items-center justify-center bg-black/25">
                  {isVisited ? (
                    <Check className="h-5 w-5 drop-shadow" />
                  ) : (
                    <MapPin className="h-5 w-5 drop-shadow" />
                  )}
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-forest-950 group-hover:text-forest-800">
                  {place.name}
                </p>
                <p className="mt-0.5 truncate text-xs text-forest-500">
                  {place.region} · {place.category}
                </p>
              </div>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
