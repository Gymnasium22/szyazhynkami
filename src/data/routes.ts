import { places } from "./places";

export type RouteId = "all" | "poozerie" | "polesie" | "symbols";

export interface TourRoute {
  id: RouteId;
  /** IDs from places.ts */
  placeIds: number[];
}

/**
 * Маршруты экскурсии (логичные группы ООПТ).
 * all — полный список по id.
 */
export const TOUR_ROUTES: TourRoute[] = [
  {
    id: "all",
    placeIds: places.map((p) => p.id),
  },
  {
    // Поозерье: Березинский, Браслав, Ельня (+ Нарочь как озёрный край)
    id: "poozerie",
    placeIds: [1, 3, 4, 6],
  },
  {
    // Полесье: Припятский, Ольманы, ПГРЭЗ, Званец, Выгонощанское
    id: "polesie",
    placeIds: [5, 8, 9, 11, 12],
  },
  {
    // Символы: Пуща, Березинский, Нарочь
    id: "symbols",
    placeIds: [2, 1, 4],
  },
];

export function getRoutePlaceIds(routeId: RouteId): number[] {
  return (
    TOUR_ROUTES.find((r) => r.id === routeId)?.placeIds ??
    places.map((p) => p.id)
  );
}

export function placesForRoute(routeId: RouteId) {
  // preserve route order
  const order = getRoutePlaceIds(routeId);
  return order
    .map((id) => places.find((p) => p.id === id))
    .filter(Boolean) as typeof places;
}
