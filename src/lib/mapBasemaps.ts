export type BasemapId = "scheme" | "satellite";

export interface BasemapConfig {
  id: BasemapId;
  label: string;
  url: string;
  attribution: string;
  maxZoom: number;
  subdomains?: string;
}

/**
 * Схема: OpenStreetMap Carto — подписи из локальных name (в Беларуси чаще кириллица).
 * Английский Carto light_all убран.
 * Спутник: без текстовых меток.
 *
 * Маска «вне Беларуси» в BelarusMap скрывает Украину и другие соседей.
 */
export const BASEMAPS: Record<BasemapId, BasemapConfig> = {
  scheme: {
    id: "scheme",
    label: "Схема",
    // Стандартный OSM: name локальный (Минск, Брест…), не англ. Carto
    url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    maxZoom: 19,
    subdomains: "abc",
  },
  satellite: {
    id: "satellite",
    label: "Спутник",
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    attribution:
      "Tiles © Esri — Source: Esri, Maxar, Earthstar Geographics, and the GIS User Community",
    maxZoom: 17,
  },
};
