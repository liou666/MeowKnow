import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const SUPPORTED_LOCALES = ["zh", "en"];
const DEFAULT_LOCALE = "en";

function getPreferredLocale(request: NextRequest): string {
  // Check if user has a language preference cookie
  const localeCookie = request.cookies.get("locale")?.value;
  if (localeCookie && SUPPORTED_LOCALES.includes(localeCookie)) {
    return localeCookie;
  }

  // Parse Accept-Language header
  const acceptLanguage = request.headers.get("accept-language");
  if (!acceptLanguage) return DEFAULT_LOCALE;

  // Get the first preferred language
  const languages = acceptLanguage
    .split(",")
    .map((lang) => {
      const [code, priority] = lang.trim().split(";q=");
      return {
        code: code.split("-")[0].toLowerCase(),
        priority: priority ? parseFloat(priority) : 1,
      };
    })
    .sort((a, b) => b.priority - a.priority);

  // Find first supported locale
  for (const lang of languages) {
    if (lang.code === "zh") return "zh";
    if (lang.code === "en") return "en";
  }

  return DEFAULT_LOCALE;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip for static files, api routes, etc.
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  // If on /zh paths, set Chinese locale cookie and continue
  if (pathname.startsWith("/zh")) {
    const response = NextResponse.next();
    response.cookies.set("locale", "zh", { maxAge: 60 * 60 * 24 * 365 });
    return response;
  }

  // English paths (root): /, /privacy, /terms, /support
  const englishPaths = ["/", "/privacy", "/terms", "/support"];
  const isEnglishPath = englishPaths.includes(pathname);

  if (isEnglishPath) {
    const preferredLocale = getPreferredLocale(request);

    // If user prefers Chinese and hasn't manually chosen English, redirect to /zh
    if (preferredLocale === "zh" && !request.cookies.get("locale")) {
      const url = request.nextUrl.clone();
      url.pathname = pathname === "/" ? "/zh" : `/zh${pathname}`;
      const response = NextResponse.redirect(url);
      response.cookies.set("locale", "zh", { maxAge: 60 * 60 * 24 * 365 });
      return response;
    }

    // Set English locale cookie
    const response = NextResponse.next();
    response.cookies.set("locale", "en", { maxAge: 60 * 60 * 24 * 365 });
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
