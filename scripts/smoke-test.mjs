import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const base = process.argv[2] || "http://localhost:4173";
const canonicalOrigin = "https://meowknow.app";
const request = (path, headers = {}) => fetch(`${base}${path}`, { headers, redirect: "manual" });
const escape = (value) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#x27;");

for (const locale of ["en", "zh", "fr"]) {
  const messages = JSON.parse(await readFile(new URL(`../messages/${locale}.json`, import.meta.url), "utf8"));
  for (const page of ["", "privacy", "terms", "support"]) {
    const path = `${locale === "en" ? "" : `/${locale}`}${page ? `/${page}` : ""}` || "/";
    const response = await request(path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.ok(html.includes(`<html lang="${locale}"`), `HTML language: ${path}`);
    const title = page ? messages[page].pageTitle : messages.meta.title;
    assert.ok(html.includes(`<title>${escape(title)}</title>`), `SEO title: ${path}`);
    assert.ok(html.includes(`rel="canonical" href="${canonicalOrigin}${path}"`), `Canonical URL: ${path}`);
    assert.ok(html.includes(escape(page ? messages[page].title : messages.hero.tagline)), `Server-rendered content: ${path}`);
    assert.equal((html.match(/rel="alternate"/g) || []).length, 4, `Language alternates: ${path}`);
    assert.ok(!html.includes("/_next/"), `No Next.js assets: ${path}`);
    if (path === "/") {
      const assetPaths = [...html.matchAll(/(?:href|src)="(\/assets\/[^"]+)"/g)].map((match) => match[1]);
      assert.ok(assetPaths.some((asset) => asset.endsWith(".css")), "Stylesheet is linked in SSR HTML");
      await Promise.all([...new Set(assetPaths)].map(async (asset) => {
        const response = await request(asset);
        assert.equal(response.status, 200, `Built asset: ${asset}`);
        await response.body?.cancel();
      }));
    }
    if (!page) {
      const internalPrefix = locale === "en" ? "" : `/${locale}`;
      assert.ok(html.includes(`href="${internalPrefix}/privacy"`), `Localized footer: ${path}`);
    }
    console.log(`PASS ${path}: HTML, metadata, language links`);
  }
}

for (const path of ["/does-not-exist", "/de", "/zh/does-not-exist", "/.DS_Store"]) {
  assert.equal((await request(path)).status, 404, `Missing page: ${path}`);
}
const negotiated = await request("/privacy?ref=app", { "accept-language": "zh-TW,zh;q=0.9" });
assert.equal(negotiated.status, 307);
assert.equal(negotiated.headers.get("location"), "/zh/privacy?ref=app");
assert.match(negotiated.headers.get("vary"), /Accept-Language/i);
assert.match(negotiated.headers.get("cache-control"), /no-store/);
const english = await request("/en/support?ref=app", { cookie: "NEXT_LOCALE=zh" });
assert.equal(english.status, 308);
assert.equal(english.headers.get("location"), "/support?ref=app");
assert.match(english.headers.get("set-cookie"), /NEXT_LOCALE=en/);
assert.equal((await request("/", { cookie: "NEXT_LOCALE=en", "accept-language": "zh" })).status, 200);

for (const path of ["/logo.png", "/favicon.png", "/en/hero-screenshot.png", "/zh/hero-screenshot.png", "/robots.txt", "/sitemap.xml"]) {
  assert.equal((await request(path)).status, 200, `Asset: ${path}`);
}
const video = await request("/en/demo.mp4", { Range: "bytes=0-99" });
assert.equal(video.status, 206, "Video range requests");
assert.equal((await video.arrayBuffer()).byteLength, 100);
const suffix = await request("/en/demo.mp4", { Range: "bytes=-100" });
assert.equal(suffix.status, 206, "Video suffix range");
assert.equal((await suffix.arrayBuffer()).byteLength, 100);
assert.equal((await request("/en/demo.mp4", { Range: "bytes=999999999-" })).status, 416, "Unsatisfiable range");
console.log("PASS 404s, language redirects/cookies, assets and video range requests");
