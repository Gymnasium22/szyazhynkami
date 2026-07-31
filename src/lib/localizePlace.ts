import type { Place } from "@/data/places";
import type { Lang } from "@/i18n/types";
import { placeBe } from "@/i18n/placeNames.be";

export function localizePlace(place: Place, lang: Lang): Place {
  if (lang !== "be") return place;
  const tr = placeBe[place.id];
  if (!tr) return place;
  return {
    ...place,
    name: tr.name,
    shortDesc: tr.shortDesc,
    region: tr.region as Place["region"],
    category: tr.category as Place["category"],
  };
}
