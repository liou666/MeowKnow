import { localizedPath, locales, type Locale, type PagePath } from "@/i18n/config";
import { messages } from "@/i18n/messages";

export const siteUrl = "https://meowknow.app";

export function pageHead(locale: Locale, page: PagePath = "/") {
  const content = messages[locale];
  const title = page === "/" ? content.meta.title : content[page.slice(1) as "privacy" | "terms" | "support"].pageTitle;
  const url = `${siteUrl}${localizedPath(locale, page)}`;
  return {
    meta: [
      { title },
      { name: "description", content: content.meta.description },
      { property: "og:type", content: "website" },
      { property: "og:title", content: title },
      { property: "og:description", content: content.meta.description },
      { property: "og:url", content: url },
      { property: "og:site_name", content: content.nav.appName },
      { property: "og:locale", content: { en: "en_US", zh: "zh_CN", fr: "fr_FR" }[locale] },
      { property: "og:image", content: `${siteUrl}/logo.png` },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: content.meta.description },
      { name: "twitter:image", content: `${siteUrl}/logo.png` },
    ],
    links: [
      { rel: "canonical", href: url },
      ...locales.map((language) => ({ rel: "alternate", hrefLang: language, href: `${siteUrl}${localizedPath(language, page)}` })),
      { rel: "alternate", hrefLang: "x-default", href: `${siteUrl}${page}` },
    ],
  };
}
