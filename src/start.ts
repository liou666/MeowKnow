import { createMiddleware, createStart } from "@tanstack/react-start";
import { languageRedirect, localeCookie, localeFromPath } from "@/i18n/config";
import { serveDemoVideo } from "./video.server";

const languageMiddleware = createMiddleware().server(async ({ request, next }) => {
  const canonicalUrl = new URL(request.url);
  if (canonicalUrl.hostname === "www.meowknow.app") {
    canonicalUrl.hostname = "meowknow.app";
    canonicalUrl.protocol = "https:";
    return Response.redirect(canonicalUrl.toString(), 308);
  }
  if (request.method !== "GET" && request.method !== "HEAD") return next();
  if (new URL(request.url).pathname === "/en/demo.mp4") return serveDemoVideo(request);
  const target = languageRedirect(request);
  if (target) {
    const url = new URL(request.url);
    url.pathname = target.pathname;
    return new Response(null, {
      status: target.permanent ? 308 : 307,
      headers: {
        Location: `${url.pathname}${url.search}`,
        "Cache-Control": "private, no-store",
        Vary: "Cookie, Accept-Language",
        "Set-Cookie": `${localeCookie}=${target.locale}; Path=/; Max-Age=31536000; SameSite=Lax${url.protocol === "https:" ? "; Secure" : ""}`,
      },
    });
  }

  const result = await next();
  result.response.headers.set("Vary", "Cookie, Accept-Language");
  result.response.headers.set("Cache-Control", "private, no-cache");
  if (result.response.status === 200 && result.response.headers.get("Content-Type")?.includes("text/html")) {
    const url = new URL(request.url);
    result.response.headers.append("Set-Cookie", `${localeCookie}=${localeFromPath(url.pathname)}; Path=/; Max-Age=31536000; SameSite=Lax${url.protocol === "https:" ? "; Secure" : ""}`);
  }
  return result;
});

export const startInstance = createStart(() => ({ requestMiddleware: [languageMiddleware] }));
