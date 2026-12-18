export const i18n = {
  defaultLocale: "en",
  locales: ["en", "br"],
} as const;

export type Locale = (typeof i18n)["locales"][number];

export const htmlLang: Record<Locale, string> = {
  en: "en",
  br: "pt-BR",
};

export function isLocale(value: string): value is Locale {
  return (i18n.locales as readonly string[]).includes(value);
}
