# Reop — ReAI Open Source (`reop.no`)

**Reop (ReAI Open Source)** is a Norwegian non-profit championing pragmatic, zero-bloat open-source software built around [ReAI](https://reai.no).

This repository is also a live public example of the **ReAI site & app platform**:
- Provisioned with a 1-click `.no` domain + automatic Cloudflare DNS + dedicated Cloudflare Worker.
- Uses `@reai/site-sdk` (`reai/sdk/`) and `reai-site-lint` (`tools/lint.mjs`).
- Renders bilingual pages (`/` and `/no/`) and exposes a live edge JSON route (`/api/edge-info`).

## Run locally

```sh
npm ci
npm run check
npm run dev
```
