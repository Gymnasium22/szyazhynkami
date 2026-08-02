"use client";

import { useEffect, useMemo, useCallback, useRef } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polygon,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import {
  Layers,
  Satellite,
  Map as MapIcon,
  Maximize2,
} from "lucide-react";
import type { Place } from "@/data/places";
import {
  BELARUS_CENTER,
  BELARUS_ZOOM,
  BELARUS_VIEW_BOUNDS,
  BELARUS_MAX_BOUNDS,
} from "@/data/places";
import {
  BELARUS_BORDER_RING,
  MASK_OUTER_RING,
} from "@/data/belarusBorder";
import { BASEMAPS, type BasemapId } from "@/lib/mapBasemaps";
import { useLang } from "@/i18n/LanguageContext";
import { cn } from "@/lib/utils";
import "leaflet/dist/leaflet.css";

const VIEW_BOUNDS = L.latLngBounds(
  BELARUS_VIEW_BOUNDS[0],
  BELARUS_VIEW_BOUNDS[1]
);

const MAX_BOUNDS = L.latLngBounds(
  BELARUS_MAX_BOUNDS[0],
  BELARUS_MAX_BOUNDS[1]
);

function createMarkerIcon(visited: boolean, active: boolean) {
  const color = active ? "#b91c1c" : visited ? "#059669" : "#14532d";
  const pulse = active
    ? `<span style="position:absolute;inset:-6px;border-radius:9999px;border:2px solid ${color};animation:ping 1.2s cubic-bezier(0,0,0.2,1) infinite;opacity:0.5"></span>`
    : "";

  return L.divIcon({
    className: "",
    iconSize: [36, 44],
    iconAnchor: [18, 44],
    popupAnchor: [0, -40],
    html: `
      <div style="position:relative;width:36px;height:44px;display:flex;align-items:flex-start;justify-content:center">
        ${pulse}
        <svg width="36" height="44" viewBox="0 0 36 44" fill="none" xmlns="http://www.w3.org/2000/svg" style="filter:drop-shadow(0 3px 6px rgba(0,0,0,0.35));">
          <path d="M18 0C8.6 0 1 7.6 1 17c0 12.5 17 27 17 27s17-14.5 17-27C35 7.6 27.4 0 18 0z" fill="${color}"/>
          <circle cx="18" cy="16" r="7" fill="white"/>
          <circle cx="18" cy="16" r="3.5" fill="${color}"/>
        </svg>
      </div>
    `,
  });
}

/**
 * Кадр: вся территория Беларуси по границам (не только маркеры).
 * maxZoom не выше 7 — иначе восток/запад страны обрезаются на desktop.
 */
function applyOverview(map: L.Map, animate: boolean): boolean {
  const size = map.getSize();
  if (size.x < 40 || size.y < 40) return false;

  map.invalidateSize({ animate: false });

  map.fitBounds(VIEW_BOUNDS, {
    padding: [20, 20],
    maxZoom: 7,
    animate,
    duration: animate ? 0.75 : undefined,
  });

  return true;
}

function MapOverviewController() {
  const map = useMap();

  useEffect(() => {
    let applied = false;
    let attempts = 0;

    const tryApply = () => {
      if (applied) return;
      attempts += 1;
      if (applyOverview(map, false)) {
        applied = true;
        return;
      }
      // контейнер ещё без размера — повторим несколько раз
      if (attempts < 12) {
        window.setTimeout(tryApply, 100);
      }
    };

    map.whenReady(tryApply);
    tryApply();

    const container = map.getContainer();
    const ro = new ResizeObserver(() => {
      // только до первого успешного fit, иначе сбрасывает зум пользователя
      if (!applied) tryApply();
    });
    ro.observe(container);

    return () => {
      ro.disconnect();
    };
  }, [map]);

  return null;
}

function MapFocus({
  focus,
}: {
  focus: { lat: number; lng: number; zoom?: number } | null;
}) {
  const map = useMap();
  useEffect(() => {
    if (!focus) return;
    // flyTo внутри maxBounds — Leaflet сам удержит в пределах
    map.flyTo([focus.lat, focus.lng], focus.zoom ?? 9, { duration: 1.1 });
  }, [focus, map]);
  return null;
}

function MapApiBridge({ onReady }: { onReady: (map: L.Map) => void }) {
  const map = useMap();
  useEffect(() => {
    onReady(map);
  }, [map, onReady]);
  return null;
}

interface BelarusMapProps {
  places: Place[];
  visited: number[];
  selectedId: number | null;
  focus: { lat: number; lng: number; zoom?: number } | null;
  onSelect: (place: Place) => void;
  basemap: BasemapId;
  onBasemapChange: (id: BasemapId) => void;
}

export default function BelarusMap({
  places,
  visited,
  selectedId,
  focus,
  onSelect,
  basemap,
  onBasemapChange,
}: BelarusMapProps) {
  const { t } = useLang();
  const config = BASEMAPS[basemap];
  const mapRef = useRef<L.Map | null>(null);

  const handleMapReady = useCallback((map: L.Map) => {
    mapRef.current = map;
    applyOverview(map, false);
  }, []);

  const fitAll = useCallback(() => {
    const map = mapRef.current;
    if (!map) return;
    applyOverview(map, true);
  }, []);

  const icons = useMemo(() => {
    const iconMap = new Map<string, L.DivIcon>();
    for (const p of places) {
      const key = `${p.id}-${visited.includes(p.id)}-${selectedId === p.id}`;
      iconMap.set(
        key,
        createMarkerIcon(visited.includes(p.id), selectedId === p.id)
      );
    }
    return iconMap;
  }, [places, visited, selectedId]);

  return (
    <div className="relative h-[min(72vh,680px)] w-full overflow-hidden rounded-2xl border border-forest-200 shadow-inner sm:h-[680px]">
      <MapContainer
        key="belarus-map-v9"
        center={BELARUS_CENTER}
        zoom={BELARUS_ZOOM}
        className="h-full w-full z-0 map-no-flags"
        scrollWheelZoom
        minZoom={5.5}
        maxZoom={Math.min(config.maxZoom, 14)}
        maxBounds={MAX_BOUNDS}
        maxBoundsViscosity={1.0}
        attributionControl={false}
      >
        <TileLayer
          key={basemap}
          attribution={config.attribution}
          url={config.url}
          maxZoom={config.maxZoom}
          {...(config.subdomains
            ? { subdomains: config.subdomains.split("") }
            : {})}
        />
        {/*
          Маска: снаружи контура Беларуси — сплошная заливка.
          positions: [внешнее кольцо, отверстие = точный контур BY]
        */}
        <Polygon
          positions={[MASK_OUTER_RING, BELARUS_BORDER_RING]}
          pathOptions={{
            stroke: false,
            fillColor: basemap === "satellite" ? "#0a2816" : "#e8eee9",
            fillOpacity: basemap === "satellite" ? 0.92 : 1,
            interactive: false,
          }}
        />
        {/* Аккуратная обводка государственной границы */}
        <Polygon
          positions={BELARUS_BORDER_RING}
          pathOptions={{
            stroke: true,
            color: basemap === "satellite" ? "#bbf7d0" : "#ffffff",
            weight: 5,
            opacity: basemap === "satellite" ? 0.35 : 0.9,
            fill: false,
            interactive: false,
            lineJoin: "round",
            lineCap: "round",
          }}
        />
        <Polygon
          positions={BELARUS_BORDER_RING}
          pathOptions={{
            stroke: true,
            color: basemap === "satellite" ? "#4ade80" : "#14532d",
            weight: 2.25,
            opacity: 0.95,
            fill: false,
            interactive: false,
            lineJoin: "round",
            lineCap: "round",
          }}
        />
        <MapOverviewController />
        <MapApiBridge onReady={handleMapReady} />
        <MapFocus focus={focus} />
        {places.map((place) => {
          const key = `${place.id}-${visited.includes(place.id)}-${selectedId === place.id}`;
          const icon = icons.get(key)!;
          return (
            <Marker
              key={place.id}
              position={[place.lat, place.lng]}
              icon={icon}
              eventHandlers={{
                click: () => onSelect(place),
              }}
            >
              <Popup>
                <div className="min-w-[170px] p-0.5">
                  <p className="m-0 text-sm font-semibold text-forest-900">
                    {place.name}
                  </p>
                  <p className="m-0 mt-1 text-xs text-forest-600">
                    {place.region} · {place.category}
                  </p>
                  <button
                    type="button"
                    className="mt-2 rounded-lg bg-forest-700 px-2.5 py-1 text-xs font-semibold text-white"
                    onClick={() => onSelect(place)}
                  >
                    {t.map.openCard}
                  </button>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>

      <div className="absolute right-3 top-3 z-[400] flex flex-col items-end gap-2">
        <div className="flex flex-col gap-1 rounded-xl border border-forest-200/80 bg-white/95 p-1 shadow-lg backdrop-blur">
          <div className="flex items-center gap-1 px-2 pt-1 text-[10px] font-semibold uppercase tracking-wide text-forest-500">
            <Layers className="h-3 w-3" />
            {t.nav.map}
          </div>
          <div className="flex gap-1 p-0.5">
            <button
              type="button"
              onClick={() => onBasemapChange("scheme")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition",
                basemap === "scheme"
                  ? "bg-forest-700 text-white shadow-sm"
                  : "text-forest-700 hover:bg-forest-50"
              )}
            >
              <MapIcon className="h-3.5 w-3.5" />
              {t.map.scheme}
            </button>
            <button
              type="button"
              onClick={() => onBasemapChange("satellite")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition",
                basemap === "satellite"
                  ? "bg-forest-700 text-white shadow-sm"
                  : "text-forest-700 hover:bg-forest-50"
              )}
            >
              <Satellite className="h-3.5 w-3.5" />
              {t.map.satellite}
            </button>
          </div>
        </div>
        <button
          type="button"
          onClick={fitAll}
          className="inline-flex items-center gap-1.5 rounded-lg border border-forest-200 bg-white/95 px-2.5 py-1.5 text-xs font-semibold text-forest-800 shadow transition hover:bg-forest-50"
          title={t.map.fitAllTitle}
        >
          <Maximize2 className="h-3.5 w-3.5" />
          {t.map.fitAll}
        </button>
      </div>

      <div className="pointer-events-none absolute bottom-3 left-3 z-[400] rounded-xl bg-white/90 px-3 py-2 text-xs text-forest-700 shadow backdrop-blur">
        <span className="mr-3 inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-forest-800" />{" "}
          {t.map.notVisited}
        </span>
        <span className="mr-3 inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" />{" "}
          {t.map.visited}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-700" />{" "}
          {t.map.selected}
        </span>
      </div>

      <div className="pointer-events-none absolute bottom-3 right-3 z-[400] rounded-lg bg-white/85 px-2 py-1 text-[10px] leading-snug text-forest-600 shadow backdrop-blur">
        {basemap === "satellite"
          ? `${t.map.satellite} · Esri`
          : `${t.map.scheme} · CARTO`}
      </div>
    </div>
  );
}
