# Reop (`reop.no`) — ReAI Open Source

Public showcase repository for **Reop (ReAI Open Source)** — a Norwegian non-profit championing pragmatic open-source software, and a live example of the ReAI 1-repo + 1-Cloudflare-Worker site and app platform.

- Live URL: https://reop.no (EN) · https://reop.no/no/ (NB)
- ReAI tenant: `1239` (Reai AS) · Site ID: `c122e8f5-ee9c-4edb-813d-eccb633fd5e6`
- Live edge API demo: `GET https://reop.no/api/edge-info`

## Local development & checks

```sh
npm install --global wrangler@latest   # once per machine
npm run check
npm run dev
```

- `npm run check` runs `reai-site-lint` (`tools/lint.mjs`), syntax checks, unit tests (`src/worker.test.js` + `reai/` SDK tests), and `wrangler deploy --dry-run`.
- Never edit vendored files under `reai/` directly — upgrade with `npm run sync:sdk -- --version X.Y.Z`.
- Pushing to `main` builds the Worker and requests deployment through ReAI. To redeploy the same revision, use `gh workflow run deploy.yml`, the **Deploy changes** button in ReAI, or `POST /api/sites/{siteId}/storefront/deploy`.
