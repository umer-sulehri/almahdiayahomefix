import { type Locale, defaultLocale, isValidLocale } from "./locales";

const dictionaries = {
  en: () => import("./dictionaries/en").then((m) => m.default),
  ar: () => import("./dictionaries/ar").then((m) => m.default),
};

export const getDictionary = async (locale: string) => {
  const validLocale: Locale = isValidLocale(locale) ? locale : defaultLocale;
  return dictionaries[validLocale]();
};

export type Dictionary = Awaited<ReturnType<typeof getDictionary>>;
