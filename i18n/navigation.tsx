import { Link as RouterLink } from "@tanstack/react-router";
import type { AnchorHTMLAttributes } from "react";
import { useLocale } from "use-intl";
import { isLocale, localeCookie, type Locale, type PagePath } from "./config";

const routes = {
  "/": "/{-$locale}",
  "/privacy": "/{-$locale}/privacy",
  "/terms": "/{-$locale}/terms",
  "/support": "/{-$locale}/support",
} as const;

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: PagePath;
  locale?: Locale;
};

export function Link({ href, locale, onClick, ...props }: Props) {
  const currentLocale = useLocale();
  const targetLocale = locale ?? (isLocale(currentLocale) ? currentLocale : "en");

  return (
    <RouterLink
      {...props}
      to={routes[href]}
      params={{ locale: targetLocale === "en" ? undefined : targetLocale }}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) {
          document.cookie = `${localeCookie}=${targetLocale}; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
        }
      }}
    />
  );
}
