#!/usr/bin/env node
/**
 * Zero-dependency runner for the single Go `reai-site-lint` binary.
 *
 * Resolution order:
 *   1. REAI_SITE_LINT_BIN env var (explicit binary override)
 *   2. Local Go source at reai/lint/main.go (when inside reai-site-examples)
 *   3. Cached SHA-256-verified static binary in ~/.cache/reai-site-lint/v<version>/
 *   4. Auto-download pinned binary from beint-no/reai-site-examples GitHub Releases (SHA-256 verified)
 *
 * No Go toolchain or vendored linter code is required in customer site repos.
 */

import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { chmodSync, existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";

const LINT_VERSION = "2.2.0";
const LINT_REPO = "beint-no/reai-site-examples";

/** @type {Record<string, { asset: string, sha256: string }>} */
const TARGETS = {
  "darwin-arm64": {
    asset: "reai-site-lint-darwin-arm64",
    sha256: "66328c6db8996aa355bb41fa9f19e44f480c5c67651c7561159bb20100cf2232",
  },
  "darwin-x64": {
    asset: "reai-site-lint-darwin-amd64",
    sha256: "d6aa0df7b43012bef3e4e4853ba9892d7771f599b098f0fb37c2a3e70f87a0aa",
  },
  "linux-x64": {
    asset: "reai-site-lint-linux-amd64",
    sha256: "db855f706b9050b19474a4ce8139f31d43ec0c62af1aa9338df0bbe7ea5edb34",
  },
  "linux-arm64": {
    asset: "reai-site-lint-linux-arm64",
    sha256: "2c295688f44776281974a0d76af4cc2aa18963e37ad4b71aa3230d346aaa29c8",
  },
  "win32-x64": {
    asset: "reai-site-lint-windows-amd64.exe",
    sha256: "67fa0328f41feef4e61c7406990e9e033b59b3f8ed4d93779b34aa21dfe8fce6",
  },
};

const userArgs = process.argv.slice(2);
const hasTargetFlag = userArgs.some((a) =>
  a === "-dir" || a === "--dir" || a.startsWith("-dir=") || a.startsWith("--dir=") ||
  a === "-root" || a === "--root" || a.startsWith("-root=") || a.startsWith("--root=") ||
  a === "-list-rules" || a === "--list-rules" || a === "-version" || a === "--version" || a === "-h" || a === "--help",
);
const lintArgs = hasTargetFlag ? userArgs : ["-dir", process.cwd(), ...userArgs];

/** @param {string} cmd @param {string[]} args */
function execAndExit(cmd, args) {
  const res = spawnSync(cmd, args, { stdio: "inherit" });
  if (res.error) throw res.error;
  process.exit(res.status ?? 1);
}

/** @param {Uint8Array} bytes */
function sha256(bytes) {
  return createHash("sha256").update(bytes).digest("hex");
}

if (process.env.REAI_SITE_LINT_BIN) {
  execAndExit(process.env.REAI_SITE_LINT_BIN, lintArgs);
}

const repoRoot = path.resolve(import.meta.dirname, "..");
const localGoDir = path.join(repoRoot, "reai", "lint");
if (existsSync(path.join(localGoDir, "main.go"))) {
  const goArgs = lintArgs.map((a, i, arr) => {
    const prev = arr[i - 1];
    if (prev === "-dir" || prev === "--dir" || prev === "-root" || prev === "--root" || prev === "-rendered-html" || prev === "--rendered-html") {
      return path.resolve(a);
    }
    return a;
  });
  const res = spawnSync("go", ["-C", localGoDir, "run", ".", ...goArgs], { stdio: "inherit" });
  if (!res.error) process.exit(res.status ?? 1);
}

const platformKey = `${process.platform}-${process.arch}`;
const target = TARGETS[platformKey];
if (!target) {
  process.stderr.write(`reai-site-lint: unsupported platform ${platformKey} (set REAI_SITE_LINT_BIN or install Go)\n`);
  process.exit(2);
}

const cacheBase = process.env.XDG_CACHE_HOME || path.join(os.homedir(), ".cache");
const cacheDir = path.join(cacheBase, "reai-site-lint", `v${LINT_VERSION}`);
const binPath = path.join(cacheDir, target.asset);

let ready = false;
if (existsSync(binPath)) {
  if (sha256(readFileSync(binPath)) === target.sha256) {
    ready = true;
  }
}

if (!ready) {
  const url = `https://github.com/${LINT_REPO}/releases/download/lint-v${LINT_VERSION}/${target.asset}`;
  const response = await fetch(url, { signal: AbortSignal.timeout(30_000) });
  if (!response.ok) {
    throw new Error(`Failed to download ${url}: HTTP ${response.status}`);
  }
  const bytes = new Uint8Array(await response.arrayBuffer());
  const actualSha = sha256(bytes);
  if (actualSha !== target.sha256) {
    throw new Error(`SHA-256 mismatch for ${target.asset}: expected ${target.sha256}, got ${actualSha}`);
  }
  mkdirSync(cacheDir, { recursive: true });
  const tmpPath = `${binPath}.${process.pid}.tmp`;
  writeFileSync(tmpPath, bytes);
  if (process.platform !== "win32") chmodSync(tmpPath, 0o755);
  renameSync(tmpPath, binPath);
}

execAndExit(binPath, lintArgs);
