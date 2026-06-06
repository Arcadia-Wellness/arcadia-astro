export type Locale = "en" | "zh";

export function getLocaleFromPath(pathname: string): Locale {
  return pathname.startsWith("/zh") ? "zh" : "en";
}

export function getLocalizedPath(pathname: string, targetLocale: Locale): string {
  const isZh = pathname.startsWith("/zh");
  const pathWithoutLocale = isZh ? pathname.replace(/^\/zh/, "") || "/" : pathname;

  if (targetLocale === "zh") {
    return pathWithoutLocale === "/" ? "/zh" : `/zh${pathWithoutLocale}`;
  }

  return pathWithoutLocale === "/" ? "/" : pathWithoutLocale;
}

export function getAlternateLocale(currentLocale: Locale): Locale {
  return currentLocale === "en" ? "zh" : "en";
}

export function pickLocalized<T extends string | undefined>(
  locale: Locale,
  en: T,
  zh: T | undefined,
): T | undefined {
  if (locale === "zh" && zh) return zh;
  return en;
}
