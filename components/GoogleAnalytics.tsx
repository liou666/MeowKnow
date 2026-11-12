import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const gaId = import.meta.env.VITE_GA_ID;

export function GoogleAnalytics() {
  const href = useRouterState({ select: (state) => state.location.href });

  useEffect(() => {
    if (!gaId || !/^G-[A-Z0-9]+$/.test(gaId)) return;
    if (!window.gtag) {
      window.dataLayer ??= [];
      // Google's gtag command queue uses an Arguments object for each command.
      // eslint-disable-next-line prefer-rest-params
      window.gtag = function () { window.dataLayer!.push(arguments); };
      window.gtag("js", new Date());
      window.gtag("config", gaId, { send_page_view: false });
      const script = document.createElement("script");
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
      script.async = true;
      document.head.appendChild(script);
    }
    window.gtag("event", "page_view", { page_location: window.location.href, page_path: href, page_title: document.title });
  }, [href]);

  return null;
}
