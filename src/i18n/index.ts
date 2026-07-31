import { be } from "./be";
import { ru } from "./ru";
import type { Dictionary, Lang } from "./types";

export type { Dictionary, Lang };

export const dictionaries: Record<Lang, Dictionary> = { ru, be };

export const LANG_LABEL: Record<Lang, string> = {
  ru: "РУС",
  be: "БЕЛ",
};
