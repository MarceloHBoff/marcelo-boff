import type { Locale } from "@/../i18n.config";

const dictionaries = {
  en: () => import("@/lib/dictionaries/en.json").then((module) => module.default),
  br: () => import("@/lib/dictionaries/br.json").then((module) => module.default),
};

export type Dictionary = Awaited<ReturnType<(typeof dictionaries)["en"]>>;

export const getDictionary = async (locale: Locale): Promise<Dictionary> =>
  dictionaries[locale]();
