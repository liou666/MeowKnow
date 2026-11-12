export const locales = ["en", "zh", "fr"] as const;
export type Locale = (typeof locales)[number];
export const pagePaths = ["/", "/privacy", "/terms", "/support"] as const;
export type PagePath = (typeof pagePaths)[number];
export const localeCookie = "NEXT_LOCALE";

export function isLocale(value: string | undefined): value is Locale {
  return locales.some((locale) => locale === value);
}

export function localizedPath(locale: Locale, path: PagePath = "/") {
  return locale === "en" ? path : `/${locale}${path === "/" ? "" : path}`;
}

export function localeFromPath(pathname: string): Locale {
  const segment = pathname.split("/")[1];
  return isLocale(segment) ? segment : "en";
}

export function preferredLocale(cookie: string | null, acceptLanguage: string | null): Locale {
  const saved = cookie?.split(";").map((value) => value.trim()).find((value) => value.startsWith(`${localeCookie}=`))?.slice(localeCookie.length + 1);
  if (isLocale(saved)) return saved;

  const languages = (acceptLanguage || "").split(",").map((value, index) => {
    const [tag, ...parameters] = value.trim().toLowerCase().split(";");
    const quality = parameters.find((parameter) => parameter.trim().startsWith("q="));
    return { locale: tag.split("-")[0], quality: quality ? Number(quality.trim().slice(2)) : 1, index };
  }).filter(({ quality }) => quality > 0 && quality <= 1)
    .sort((a, b) => b.quality - a.quality || a.index - b.index);

  const matched = languages.find(({ locale }) => isLocale(locale))?.locale;
  return isLocale(matched) ? matched : "en";
}

export function languageRedirect(request: Request): { pathname: string; locale: Locale; permanent: boolean } | undefined {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/$/, "") || "/";
  const segments = path.split("/");
  const prefix = segments[1];
  const unprefixed = isLocale(prefix) ? `/${segments.slice(2).join("/")}` : path;
  if (!pagePaths.some((page) => page === unprefixed)) return;

  // An explicit English URL overrides a saved/browser language before canonicalizing.
  if (prefix === "en") return { pathname: unprefixed, locale: "en", permanent: true };
  if (isLocale(prefix)) return;

  const locale = preferredLocale(request.headers.get("cookie"), request.headers.get("accept-language"));
  if (locale !== "en") return { pathname: localizedPath(locale, unprefixed as PagePath), locale, permanent: false };
}
