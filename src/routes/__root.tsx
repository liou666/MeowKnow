import type { ReactNode } from "react";
import { createRootRoute, HeadContent, Outlet, Scripts, useRouterState } from "@tanstack/react-router";
import { localeFromPath } from "@/i18n/config";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import "@fontsource-variable/geist";
import "../styles.css";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#FFFCF9" },
    ],
    links: [
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      { rel: "apple-touch-icon", href: "/logo.png" },
    ],
  }),
  component: Outlet,
  shellComponent: RootDocument,
  notFoundComponent: () => (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 px-6 text-center">
      <h1 className="text-4xl font-bold">404</h1>
      <p>Page not found · 页面不存在 · Page introuvable</p>
      <a href="/" className="btn-primary rounded-full px-6 py-3 text-white">MeowKnow →</a>
    </main>
  ),
});

function RootDocument({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  return (
    <html lang={localeFromPath(pathname)}>
      <head><HeadContent /></head>
      <body className="antialiased">
        {children}
        <GoogleAnalytics />
        <Scripts />
      </body>
    </html>
  );
}
