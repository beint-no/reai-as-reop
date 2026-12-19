import { finalizeResponse, handleCanonicalRedirect, handlePublicAssetRoutes, searchItems } from "../reai/sdk/index.mjs";
import { SDK_PACKAGE, SDK_VERSION } from "../reai/sdk/version.mjs";
import { COPY, LIBRARIES, MISSION_FACTS, PLATFORM_PILLARS, REPO_URL, SITE_EXAMPLES, SITE_ORIGIN } from "./projects.js";

const PUBLIC_ASSETS = ["/styles.css", "/reop.js", "/favicon.svg"];

const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self' data:",
  "connect-src 'self'",
  "font-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

function securityHeaders(contentType, extra = {}) {
  return {
    "content-type": contentType,
    "content-security-policy": CSP,
    "x-content-type-options": "nosniff",
    "x-frame-options": "DENY",
    "referrer-policy": "strict-origin-when-cross-origin",
    "permissions-policy": "camera=(), microphone=(), geolocation=()",
    ...extra,
  };
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function searchLibraries(query) {
  const trimmed = String(query || "").trim();
  if (!trimmed) return LIBRARIES;
  return searchItems(LIBRARIES, trimmed, {
    fields: (lib) => [
      { text: lib.name, weight: 10 },
      { text: lib.language, weight: 6 },
      { text: lib.category, weight: 4 },
      { text: lib.summary.en, weight: 3 },
      { text: lib.summary.no, weight: 3 },
    ],
  }).items;
}

function searchExamples(query) {
  const trimmed = String(query || "").trim();
  if (!trimmed) return SITE_EXAMPLES;
  return searchItems(SITE_EXAMPLES, trimmed, {
    fields: (ex) => [
      { text: ex.name, weight: 10 },
      { text: ex.domain, weight: 8 },
      { text: ex.kind.en, weight: 4 },
      { text: ex.kind.no, weight: 4 },
      { text: ex.summary.en, weight: 3 },
      { text: ex.summary.no, weight: 3 },
    ],
  }).items;
}

function renderPage(locale, query = "") {
  const c = COPY[locale];
  const trimmedQuery = String(query || "").trim();
  const visibleLibraries = searchLibraries(trimmedQuery);
  const canonical = locale === "no" ? `${SITE_ORIGIN}/no/` : `${SITE_ORIGIN}/`;
  const altCanonical = locale === "no" ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}/no/`;

  const libraryCards = visibleLibraries.length
    ? visibleLibraries.map(
        (lib) => `
      <article class="card" data-category="${escapeHtml(lib.category)}">
        <div class="card-top">
          <h3><a href="${escapeHtml(lib.repo)}" target="_blank" rel="noopener noreferrer">${escapeHtml(lib.name)}</a></h3>
          <span class="pill">${escapeHtml(lib.language)}</span>
        </div>
        <p>${escapeHtml(lib.summary[locale])}</p>
        <a class="card-link" href="${escapeHtml(lib.repo)}" target="_blank" rel="noopener noreferrer">${escapeHtml(lib.repo.replace("https://github.com/", ""))} &rarr;</a>
      </article>`,
      ).join("")
    : `<p class="empty-search">${escapeHtml(locale === "no" ? "Ingen biblioteker matchet søket." : "No libraries matched your search.")}</p>`;

  const exampleCards = SITE_EXAMPLES.map(
    (ex) => `
      <article class="card">
        <div class="card-top">
          <h3>${escapeHtml(ex.name)}</h3>
          <span class="pill">${escapeHtml(ex.kind[locale])}</span>
        </div>
        <p>${escapeHtml(ex.summary[locale])}</p>
        <div class="card-actions">
          <a class="card-link" href="${escapeHtml(ex.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(c.visitSite)} (${escapeHtml(ex.domain)}) &rarr;</a>
          <a class="card-link muted" href="${escapeHtml(ex.repo)}" target="_blank" rel="noopener noreferrer">${escapeHtml(c.viewCode)}</a>
        </div>
      </article>`,
  ).join("");

  const pillarCards = PLATFORM_PILLARS.map(
    (pillar) => `
      <article class="pillar">
        <h3>${escapeHtml(pillar.title[locale])}</h3>
        <p>${escapeHtml(pillar.body[locale])}</p>
      </article>`,
  ).join("");

  const missionCards = MISSION_FACTS.map(
    (fact) => `
      <article class="pillar">
        <h3>${escapeHtml(fact.title[locale])}</h3>
        <p>${escapeHtml(fact.body[locale])}</p>
      </article>`,
  ).join("");

  return `<!doctype html>
<html lang="${escapeHtml(c.lang)}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(c.title)}</title>
  <meta name="description" content="${escapeHtml(c.description)}">
  <link rel="canonical" href="${escapeHtml(canonical)}">
  <link rel="alternate" hreflang="${locale === "no" ? "en" : "nb"}" href="${escapeHtml(altCanonical)}">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escapeHtml(c.title)}">
  <meta property="og:description" content="${escapeHtml(c.description)}">
  <meta property="og:url" content="${escapeHtml(canonical)}">
  <link rel="stylesheet" href="/styles.css">
</head>
<body>
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="${locale === "no" ? "/no/" : "/"}">
        <img src="/favicon.svg" alt="" width="24" height="24">
        <span>Reop</span>
      </a>
      <nav class="nav" aria-label="Main">
        <a href="#libraries">${escapeHtml(c.ctaRepos)}</a>
        <a href="#mission">${escapeHtml(c.sectionMissionTitle)}</a>
        <a href="#examples">${escapeHtml(c.sectionExamplesTitle)}</a>
        <a href="#platform">${escapeHtml(c.sectionPlatformTitle)}</a>
        <a class="lang-switch" href="${escapeHtml(c.altLangHref)}">${escapeHtml(c.altLangLabel)}</a>
      </nav>
    </div>
  </header>

  <main>
    <section class="hero">
      <div class="container">
        <p class="eyebrow">${escapeHtml(c.eyebrow)}</p>
        <h1>${escapeHtml(c.heroTitle)}</h1>
        <p class="lead">${escapeHtml(c.heroLead)}</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#libraries">${escapeHtml(c.ctaRepos)}</a>
          <a class="btn btn-secondary" href="${escapeHtml(REPO_URL)}" target="_blank" rel="noopener noreferrer">${escapeHtml(c.ctaSource)}</a>
        </div>
      </div>
    </section>

    <section id="libraries" class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <h2>${escapeHtml(c.sectionLibsTitle)}</h2>
            <p class="section-lead">${escapeHtml(c.sectionLibsLead)}</p>
          </div>
          <div class="filter-bar" role="group" aria-label="Filter libraries">
            <button type="button" class="filter-btn is-active" data-filter="all">${escapeHtml(c.filterAll)}</button>
            <button type="button" class="filter-btn" data-filter="jvm">${escapeHtml(c.filterJvm)}</button>
            <button type="button" class="filter-btn" data-filter="platform">${escapeHtml(c.filterPlatform)}</button>
            <button type="button" class="filter-btn" data-filter="standards">${escapeHtml(c.filterStandards)}</button>
          </div>
        </div>
        <form class="lib-search" action="${locale === "no" ? "/no/#libraries" : "/#libraries"}" method="get" role="search">
          <input type="search" name="q" value="${escapeHtml(trimmedQuery)}" placeholder="${escapeHtml(locale === "no" ? "Søk i biblioteker (f.eks. postgres, html, kotlin)…" : "Search libraries (e.g. postgres, html, kotlin)…")}" aria-label="${escapeHtml(locale === "no" ? "Søk i biblioteker" : "Search libraries")}" maxlength="120">
          <button type="submit" class="btn btn-secondary">${escapeHtml(locale === "no" ? "Søk" : "Search")}</button>
          ${trimmedQuery ? `<a class="btn btn-secondary" href="${locale === "no" ? "/no/#libraries" : "/#libraries"}">${escapeHtml(locale === "no" ? "Nullstill" : "Clear")}</a>` : ""}
        </form>
        <div class="grid" id="library-grid">${libraryCards}</div>
      </div>
    </section>

    <section id="mission" class="section section-alt">
      <div class="container">
        <h2>${escapeHtml(c.sectionMissionTitle)}</h2>
        <p class="section-lead">${escapeHtml(c.sectionMissionLead)} <a href="https://virksomhet.brreg.no/nb/oppslag/enheter/938984735" target="_blank" rel="noopener noreferrer">${escapeHtml(c.brregLinkLabel)} &rarr;</a></p>
        <div class="pillars">${missionCards}</div>
      </div>
    </section>

    <section id="examples" class="section">
      <div class="container">
        <h2>${escapeHtml(c.sectionExamplesTitle)}</h2>
        <p class="section-lead">${escapeHtml(c.sectionExamplesLead)}</p>
        <div class="grid grid-two">${exampleCards}</div>
      </div>
    </section>

    <section id="platform" class="section">
      <div class="container">
        <h2>${escapeHtml(c.sectionPlatformTitle)}</h2>
        <p class="section-lead">${escapeHtml(c.sectionPlatformLead)}</p>
        <div class="pillars">${pillarCards}</div>
      </div>
    </section>

    <section id="live-worker" class="section section-alt">
      <div class="container">
        <div class="live-box">
          <div>
            <h2>${escapeHtml(c.sectionLiveTitle)}</h2>
            <p class="section-lead">${escapeHtml(c.sectionLiveLead)}</p>
            <button type="button" class="btn btn-secondary" id="probe-btn" data-loading="${escapeHtml(c.probeLoading)}">${escapeHtml(c.probeButton)}</button>
          </div>
          <pre class="code-output" id="probe-output" aria-live="polite">{ "endpoint": "/api/edge-info" }</pre>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <span>${escapeHtml(c.footerNote)}</span>
      <div class="footer-links">
        <a href="mailto:post@reop.no">post@reop.no</a>
        <a href="https://virksomhet.brreg.no/nb/oppslag/enheter/938984735" target="_blank" rel="noopener noreferrer">Brreg 938 984 735</a>
        <a href="https://github.com/reop-no" target="_blank" rel="noopener noreferrer">GitHub @reop-no</a>
        <a href="https://github.com/beint-no" target="_blank" rel="noopener noreferrer">${escapeHtml(c.footerOrg)}</a>
        <a href="${escapeHtml(REPO_URL)}" target="_blank" rel="noopener noreferrer">beint-no/reai-as-reop</a>
      </div>
    </div>
  </footer>

  <script type="module" src="/reop.js"></script>
</body>
</html>`;
}

async function handleRequest(request, env) {
    const canonicalHost = String(env?.REAI_CANONICAL_HOST || "reop.no").trim().toLowerCase();
    if (canonicalHost && !canonicalHost.startsWith("www.")) {
      const redirect = handleCanonicalRedirect(request, { canonicalHost });
      if (redirect) return redirect;
    }

    const assetResponse = await handlePublicAssetRoutes(request, env, PUBLIC_ASSETS);
    if (assetResponse) return assetResponse;

    const url = new URL(request.url);
    const path = url.pathname;

    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method Not Allowed", { status: 405, headers: { allow: "GET, HEAD" } });
    }

    if (path === "/" || path === "/index.html") {
      const q = url.searchParams.get("q") || "";
      return new Response(renderPage("en", q), {
        status: 200,
        headers: securityHeaders("text/html; charset=utf-8", {
          "cache-control": q ? "no-store" : "public, max-age=300",
          ...(q ? { "x-robots-tag": "noindex, nofollow" } : {}),
        }),
      });
    }

    if (path === "/no" || path === "/no/" || path === "/no/index.html") {
      const q = url.searchParams.get("q") || "";
      return new Response(renderPage("no", q), {
        status: 200,
        headers: securityHeaders("text/html; charset=utf-8", {
          "cache-control": q ? "no-store" : "public, max-age=300",
          ...(q ? { "x-robots-tag": "noindex, nofollow" } : {}),
        }),
      });
    }

    if (path === "/api/search") {
      const q = url.searchParams.get("q") || "";
      const libraries = searchLibraries(q);
      const examples = searchExamples(q);
      return new Response(
        JSON.stringify({ query: q.trim(), libraries, examples }, null, 2) + "\n",
        {
          status: 200,
          headers: securityHeaders("application/json; charset=utf-8", {
            "cache-control": "no-store",
          }),
        },
      );
    }

    if (path === "/api/edge-info") {
      const cf = request.cf || {};
      const payload = {
        site: "Reop (ReAI Open Source)",
        domain: url.hostname,
        repository: REPO_URL,
        sdk: { package: SDK_PACKAGE, version: SDK_VERSION },
        librariesCount: LIBRARIES.length,
        siteExamplesCount: SITE_EXAMPLES.length,
        edge: {
          colo: cf.colo || "local",
          country: cf.country || "NO",
          httpProtocol: cf.httpProtocol || "HTTP/2",
        },
        bindings: {
          reaiApiBaseUrl: env?.REAI_API_BASE_URL || "https://app.reai.no",
          siteCredentialConfigured: Boolean(env?.REAI_SITE_CREDENTIAL),
          publicApiTokenConfigured: Boolean(env?.REAI_API_TOKEN),
        },
        timestamp: new Date().toISOString(),
      };
      return new Response(JSON.stringify(payload, null, 2) + "\n", {
        status: 200,
        headers: securityHeaders("application/json; charset=utf-8", {
          "cache-control": "no-store",
        }),
      });
    }

    if (path === "/robots.txt") {
      const body = `User-agent: *\nAllow: /\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n`;
      return new Response(body, {
        status: 200,
        headers: securityHeaders("text/plain; charset=utf-8", {
          "cache-control": "public, max-age=3600",
        }),
      });
    }

    if (path === "/sitemap.xml") {
      const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${SITE_ORIGIN}/</loc></url>\n  <url><loc>${SITE_ORIGIN}/no/</loc></url>\n</urlset>\n`;
      return new Response(xml, {
        status: 200,
        headers: securityHeaders("application/xml; charset=utf-8", {
          "cache-control": "public, max-age=3600",
        }),
      });
    }

    return new Response("Not Found", {
      status: 404,
      headers: securityHeaders("text/plain; charset=utf-8", {
        "cache-control": "no-store",
      }),
    });
}

export default {
  async fetch(request, env) {
    return finalizeResponse(await handleRequest(request, env), request);
  },
};
