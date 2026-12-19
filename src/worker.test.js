import assert from "node:assert/strict";
import test from "node:test";
import { SDK_VERSION } from "../reai/sdk/index.mjs";
import worker from "./worker.js";
import { GUIDES, LIBRARIES } from "./projects.js";

const mockEnv = {
  REAI_API_BASE_URL: "https://app.reai.no",
  REAI_SITE_CREDENTIAL: "test-cred",
  REAI_API_TOKEN: "test-token",
  ASSETS: {
    fetch: async () => new Response("asset-ok", { status: 200 }),
  },
};

test("renders English homepage with open-source libraries, guides, and nonprofit governance", async () => {
  const res = await worker.fetch(new Request("https://reop.no/"), mockEnv);
  assert.equal(res.status, 200);
  assert.match(res.headers.get("content-type") || "", /text\/html/);
  assert.equal(res.headers.get("x-frame-options"), "DENY");
  const html = await res.text();
  assert.match(html, /REAI OPEN SOURCE/);
  assert.match(html, /938 984 735/);
  assert.match(html, /https:\/\/reop\.no\//);
  for (const lib of LIBRARIES) {
    assert.ok(html.includes(lib.name.replaceAll("&", "&amp;")), `missing library ${lib.name}`);
  }
  for (const guide of GUIDES) {
    assert.ok(html.includes(`/guides/${guide.slug}/`), `missing guide link ${guide.slug}`);
  }
});

test("renders Norwegian homepage at /no/ and individual bilingual guide pages", async () => {
  const res = await worker.fetch(new Request("https://reop.no/no/"), mockEnv);
  assert.equal(res.status, 200);
  const html = await res.text();
  assert.match(html, /lang="nb"/);
  assert.match(html, /Pragmatisk åpen kildekode/);

  const enGuide = await worker.fetch(new Request("https://reop.no/guides/compile-time-sql-safety/"), mockEnv);
  assert.equal(enGuide.status, 200);
  assert.match(await enGuide.text(), /Compile-Time SQL Verification/);

  const noGuide = await worker.fetch(new Request("https://reop.no/no/guider/open-accounting-standards-saft/"), mockEnv);
  assert.equal(noGuide.status, 200);
  assert.match(await noGuide.text(), /SAF-T Extended/);
});

test("serves live edge info JSON without exposing secrets", async () => {
  const res = await worker.fetch(new Request("https://reop.no/api/edge-info"), mockEnv);
  assert.equal(res.status, 200);
  assert.equal(res.headers.get("cache-control"), "no-store");
  const text = await res.text();
  assert.ok(!text.includes("test-cred"), "must never leak REAI_SITE_CREDENTIAL");
  assert.ok(!text.includes("test-token"), "must never leak REAI_API_TOKEN");
  const data = JSON.parse(text);
  assert.equal(data.organizationNumber, "938984735");
  assert.equal(data.sdk.package, "@reai/site-sdk");
  assert.equal(data.sdk.version, SDK_VERSION);
  assert.equal(data.bindings.siteCredentialConfigured, true);
  assert.equal(data.bindings.publicApiTokenConfigured, true);
});

test("serves robots.txt, sitemap.xml with guides, and 404 for unknown routes", async () => {
  const robots = await worker.fetch(new Request("https://reop.no/robots.txt"), mockEnv);
  assert.equal(robots.status, 200);
  assert.match(await robots.text(), /Sitemap: https:\/\/reop\.no\/sitemap\.xml/);

  const sitemap = await worker.fetch(new Request("https://reop.no/sitemap.xml"), mockEnv);
  assert.equal(sitemap.status, 200);
  const xml = await sitemap.text();
  assert.match(xml, /https:\/\/reop\.no\/no\//);
  assert.match(xml, /https:\/\/reop\.no\/guides\/compile-time-sql-safety\//);
  assert.match(xml, /https:\/\/reop\.no\/no\/guider\/open-accounting-standards-saft\//);

  const missing = await worker.fetch(new Request("https://reop.no/does-not-exist"), mockEnv);
  assert.equal(missing.status, 404);
});

test("redirects www.reop.no to reop.no with 301", async () => {
  const res = await worker.fetch(new Request("https://www.reop.no/no/?ref=test"), mockEnv);
  assert.equal(res.status, 301);
  assert.equal(res.headers.get("location"), "https://reop.no/no/?ref=test");
});

test("supports edge search via /api/search and SSR /?q= with typo tolerance", async () => {
  const apiRes = await worker.fetch(new Request("https://reop.no/api/search?q=postgreql"), mockEnv);
  assert.equal(apiRes.status, 200);
  const data = await apiRes.json();
  const names = data.libraries.map((lib) => lib.name);
  assert.ok(names.includes("Vev"), "expected Vev for typo query postgreql");
  assert.ok(names.includes("Pgway"), "expected Pgway for typo query postgreql");

  const ssrRes = await worker.fetch(new Request("https://reop.no/?q=kotlin"), mockEnv);
  assert.equal(ssrRes.status, 200);
  assert.equal(ssrRes.headers.get("x-robots-tag"), "noindex, nofollow");
  const html = await ssrRes.text();
  assert.match(html, /Thim/);
  assert.doesNotMatch(html, /Lyn —/);
});
