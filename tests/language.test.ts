import { test } from "node:test";
import assert from "node:assert/strict";
import { languageRedirect, preferredLocale } from "../i18n/config.ts";

test("recognizes regional languages and honors language quality", () => {
  assert.equal(preferredLocale(null, "de-DE,fr-CA;q=0.9,zh-TW;q=0.8"), "fr");
  assert.equal(preferredLocale(null, "zh-TW,zh;q=0.9,en;q=0.8"), "zh");
  assert.equal(preferredLocale(null, "fr;q=0,en;q=0.5"), "en");
  assert.equal(preferredLocale(null, "de-DE,*;q=0.5"), "en");
});

test("an explicit language choice overrides the browser without accepting invalid cookies", () => {
  assert.equal(preferredLocale("other=value; NEXT_LOCALE=en", "zh-TW"), "en");
  assert.equal(preferredLocale("NEXT_LOCALE=invalid", "fr-FR"), "fr");
});

test("preserves legal/support paths during language negotiation", () => {
  const result = languageRedirect(new Request("https://meowknow.app/privacy?ref=app", { headers: { "accept-language": "fr-FR" } }));
  assert.deepEqual(result, { pathname: "/fr/privacy", locale: "fr", permanent: false });
});

test("explicit locale paths do not redirect to the browser preference", () => {
  assert.equal(languageRedirect(new Request("https://meowknow.app/zh/support", { headers: { "accept-language": "fr" } })), undefined);
});

test("English aliases canonicalize even when a different language is saved", () => {
  assert.deepEqual(languageRedirect(new Request("https://meowknow.app/en/terms", { headers: { cookie: "NEXT_LOCALE=zh" } })), { pathname: "/terms", locale: "en", permanent: true });
});

test("unknown paths and static assets are never language redirected", () => {
  for (const path of ["/unknown", "/logo.png", "/en/demo.mp4", "/zh/unknown", "/api/test"]) {
    assert.equal(languageRedirect(new Request(`https://meowknow.app${path}`, { headers: { "accept-language": "zh" } })), undefined);
  }
});
