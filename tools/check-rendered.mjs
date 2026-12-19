#!/usr/bin/env node
/**
 * Offline Worker-rendered HTML verification for reop.no.
 * Renders primary routes via `src/worker.js`, asserts HTTP status codes and
 * security headers, and runs `reai-site-lint -rendered-html` on the output.
 */

import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import worker from "../src/worker.js";

const rootDir = path.resolve(import.meta.dirname, "..");
const publicDir = path.join(rootDir, "public");

const ROUTES = [
  { path: "/", file: "index.html", status: 200, html: true },
  { path: "/no/", file: "no.html", status: 200, html: true },
  { path: "/guides/compile-time-sql-safety/", file: "guide-en.html", status: 200, html: true },
  { path: "/no/guider/open-accounting-standards-saft/", file: "guide-no.html", status: 200, html: true },
  { path: "/?q=kotlin", file: "search.html", status: 200, html: true },
  { path: "/does-not-exist", file: "404.html", status: 404, html: true },
  { path: "/robots.txt", status: 200, html: false },
  { path: "/sitemap.xml", status: 200, html: false },
  { path: "/api/edge-info", status: 200, html: false },
];

const env = {
  REAI_API_BASE_URL: "https://app.reai.no",
  ASSETS: {
    /** @param {Request | string} input */
    async fetch(input) {
      const req = input instanceof Request ? input : new Request(input);
      const pathname = new URL(req.url).pathname.replace(/^\/+/, "");
      const abs = path.resolve(publicDir, pathname);
      if (!abs.startsWith(publicDir + path.sep) || !existsSync(abs)) {
        return new Response("Not Found", { status: 404 });
      }
      return new Response(readFileSync(abs), { status: 200 });
    },
  },
};

const tmpDir = mkdtempSync(path.join(os.tmpdir(), "reop-rendered-html-"));
try {
  let htmlCount = 0;
  for (const route of ROUTES) {
    const res = await worker.fetch(new Request(`https://reop.no${route.path}`), env);
    if (res.status !== route.status) {
      throw new Error(`Rendered check failed for ${route.path}: expected HTTP ${route.status}, got ${res.status}`);
    }
    if (!res.headers.get("content-security-policy") || res.headers.get("x-content-type-options") !== "nosniff") {
      throw new Error(`Rendered check failed for ${route.path}: missing baseline security headers`);
    }
    const body = await res.text();
    if (route.html && route.file) {
      writeFileSync(path.join(tmpDir, route.file), body, "utf8");
      htmlCount++;
    }
  }
  const lint = spawnSync(
    process.execPath,
    [path.join(rootDir, "tools", "lint.mjs"), "-dir", rootDir, "-rendered-html", tmpDir, "-rule", "html/"],
    { cwd: rootDir, stdio: "inherit" },
  );
  if (lint.error) throw lint.error;
  if (lint.status !== 0) process.exit(lint.status ?? 1);
  process.stdout.write(`Verified ${ROUTES.length} Worker routes (${htmlCount} rendered HTML pages) offline.\n`);
} finally {
  rmSync(tmpDir, { recursive: true, force: true });
}
