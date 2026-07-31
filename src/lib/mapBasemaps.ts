export type BasemapId = "scheme" | "satellite";

export interface BasemapConfig {
  id: BasemapId;
  label: string;
  url: string;
  attribution: string;
  maxZoom: number;
  /** Подписи поверх спутника (отдельный слой) */
  labelsUrl?: string;
  labelsAttribution?: string;
}

/**
 * Бесплатные тайлы для Leaflet.
 * «Схема» — светлая Carto (данные OSM, но не «серый» вид osm.org).
 * «Спутник» — Esri World Imagery (проверить ToS при высоком трафике).
 */
export const BASEMAPS: Record<BasemapId, BasemapConfig> = {
  scheme: {
    id: "scheme",
    label: "Схема",
    url: "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>',
    maxZoom: 19,
  },
  satellite: {
    id: "satellite",
    label: "Спутник",
    // Без слоя подписей: на label-тайлах у края карты часто видны названия/флаги соседних стран
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    attribution:
      "Tiles © Esri — Source: Esri, Maxar, Earthstar Geographics, and the GIS User Community",
    maxZoom: 17,
  },
};
