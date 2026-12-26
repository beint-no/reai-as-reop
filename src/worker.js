import { finalizeResponse, handleCanonicalRedirect, handlePublicAssetRoutes, handleWorkersDevRobots, searchItems, withLinkPrefetch } from "../reai/sdk/index.mjs";
import { SDK_PACKAGE, SDK_VERSION } from "../reai/sdk/version.mjs";
import {
  BRREG_URL,
  COPY,
  GITHUB_ORG_URL,
  GOVERNANCE_FACTS,
  GUIDES,
  LIBRARIES,
  MISSION_PILLARS,
  ORG_NUMBER_COMPACT,
  REPO_URL,
  SITE_ORIGIN,
} from "./projects.js";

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

function searchGuides(query) {
  const trimmed = String(query || "").trim();
  if (!trimmed) return GUIDES;
  return searchItems(GUIDES, trimmed, {
    fields: (guide) => [
      { text: guide.title.en, weight: 10 },
      { text: guide.title.no, weight: 10 },
      { text: guide.category.en, weight: 5 },
      { text: guide.category.no, weight: 5 },
      { text: guide.summary.en, weight: 4 },
      { text: guide.summary.no, weight: 4 },
    ],
  }).items;
}

function guideHref(locale, slug) {
  return locale === "no" ? `/no/guider/${slug}/` : `/guides/${slug}/`;
}

function renderShell({ locale, title, description, canonical, altCanonical, altHref, bodyHtml }) {
  const c = COPY[locale];
  const homeHref = locale === "no" ? "/no/" : "/";
  const orgJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "NGO",
    name: "REAI OPEN SOURCE",
    alternateName: "Reop",
    url: SITE_ORIGIN,
    email: "post@reop.no",
    taxID: ORG_NUMBER_COMPACT,
    foundingDate: "2026-12-03",
    nonprofitStatus: "Nonprofit",
    description: c.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Almeveien 28",
      postalCode: "0855",
      addressLocality: "Oslo",
      addressCountry: "NO",
    },
    sameAs: [BRREG_URL, GITHUB_ORG_URL, "https://github.com/beint-no"],
  }).replaceAll("<", "\\u003c");

  return `<!doctype html>
<html lang="${escapeHtml(c.lang)}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <link rel="canonical" href="${escapeHtml(canonical)}">
  <link rel="alternate" hreflang="${locale === "no" ? "en" : "nb"}" href="${escapeHtml(altCanonical)}">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:url" content="${escapeHtml(canonical)}">
  <link rel="stylesheet" href="/styles.css">
  <script type="application/ld+json">${orgJsonLd}</script>
</head>
<body>
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="${homeHref}">
        <img src="/favicon.svg" alt="" width="24" height="24">
        <span class="brand-text">
          <strong>Reop</strong>
          <small>REAI OPEN SOURCE</small>
        </span>
      </a>
      <nav class="nav" aria-label="Main">
        <a href="${homeHref}#libraries">${escapeHtml(c.navProjects)}</a>
        <a href="${homeHref}#guides">${escapeHtml(c.navGuides)}</a>
        <a href="${homeHref}#mission">${escapeHtml(c.navMission)}</a>
        <a href="${homeHref}#governance">${escapeHtml(c.navGovernance)}</a>
        <a class="lang-switch" href="${escapeHtml(altHref)}">${escapeHtml(c.altLangLabel)}</a>
      </nav>
    </div>
  </header>

  <main>
${bodyHtml}
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <span>${escapeHtml(c.footerNote)}</span>
      <div class="footer-links">
        <a href="mailto:post@reop.no">post@reop.no</a>
        <a href="${escapeHtml(BRREG_URL)}" target="_blank" rel="noopener noreferrer">Brreg 938 984 735</a>
        <a href="${escapeHtml(GITHUB_ORG_URL)}" target="_blank" rel="noopener noreferrer">GitHub @reop-no</a>
        <a href="https://github.com/beint-no" target="_blank" rel="noopener noreferrer">${escapeHtml(c.footerOrg)}</a>
        <a href="${escapeHtml(REPO_URL)}" target="_blank" rel="noopener noreferrer">Source</a>
      </div>
    </div>
  </footer>

  <script type="module" src="/reop.js"></script>
</body>
</html>`;
}

function renderHomePage(locale, query = "") {
  const c = COPY[locale];
  const trimmedQuery = String(query || "").trim();
  const visibleLibraries = searchLibraries(trimmedQuery);
  const canonical = locale === "no" ? `${SITE_ORIGIN}/no/` : `${SITE_ORIGIN}/`;
  const altCanonical = locale === "no" ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}/no/`;

  const statItems = c.stats
    .map(
      (s) => `
        <div class="stat">
          <strong class="stat-value">${escapeHtml(s.value)}</strong>
          <span class="stat-label">${escapeHtml(s.label)}</span>
        </div>`,
    )
    .join("");

  const libraryCards = visibleLibraries.length
    ? visibleLibraries
        .map(
          (lib) => `
      <article class="card" data-category="${escapeHtml(lib.category)}">
        <div class="card-top">
          <h3><a href="${escapeHtml(lib.repo)}" target="_blank" rel="noopener noreferrer">${escapeHtml(lib.name)}</a></h3>
          <span class="pill">${escapeHtml(lib.language)}</span>
        </div>
        <p>${escapeHtml(lib.summary[locale])}</p>
        <a class="card-link" href="${escapeHtml(lib.repo)}" target="_blank" rel="noopener noreferrer">${escapeHtml(lib.repo.replace("https://github.com/", ""))} &rarr;</a>
      </article>`,
        )
        .join("")
    : `<p class="empty-search">${escapeHtml(locale === "no" ? "Ingen biblioteker matchet søket." : "No libraries matched your search.")}</p>`;

  const guideCards = GUIDES.map(
    (guide) => `
      <article class="card">
        <div class="card-top">
          <h3><a href="${escapeHtml(guideHref(locale, guide.slug))}">${escapeHtml(guide.title[locale])}</a></h3>
          <span class="pill">${escapeHtml(guide.category[locale])}</span>
        </div>
        <p>${escapeHtml(guide.summary[locale])}</p>
        <div class="card-actions">
          <a class="card-link" href="${escapeHtml(guideHref(locale, guide.slug))}">${escapeHtml(c.readGuide)} (${escapeHtml(guide.readingTime[locale])}) &rarr;</a>
        </div>
      </article>`,
  ).join("");

  const missionCards = MISSION_PILLARS.map(
    (pillar) => `
      <article class="pillar">
        <h3>${escapeHtml(pillar.title[locale])}</h3>
        <p>${escapeHtml(pillar.body[locale])}</p>
      </article>`,
  ).join("");

  const governanceRows = GOVERNANCE_FACTS.map(
    (row) => `
      <div class="fact-row">
        <dt>${escapeHtml(row.label[locale])}</dt>
        <dd>${escapeHtml(row.value[locale])}</dd>
      </div>`,
  ).join("");

  const bodyHtml = `
    <section class="hero">
      <div class="container">
        <p class="eyebrow">${escapeHtml(c.eyebrow)}</p>
        <h1>${escapeHtml(c.heroTitle)}</h1>
        <p class="lead">${escapeHtml(c.heroLead)}</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#libraries">${escapeHtml(c.ctaRepos)}</a>
          <a class="btn btn-secondary" href="#guides">${escapeHtml(c.ctaGuides)}</a>
          <a class="btn btn-secondary" href="${escapeHtml(GITHUB_ORG_URL)}" target="_blank" rel="noopener noreferrer">${escapeHtml(c.ctaGithub)}</a>
        </div>
        <div class="stats-bar" aria-label="Key facts">${statItems}</div>
      </div>
    </section>

    <section id="libraries" class="section section-alt">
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
          <input type="search" name="q" value="${escapeHtml(trimmedQuery)}" placeholder="${escapeHtml(locale === "no" ? "Søk i prosjekter (f.eks. postgres, html, kotlin)…" : "Search projects (e.g. postgres, html, kotlin)…")}" aria-label="${escapeHtml(locale === "no" ? "Søk i prosjekter" : "Search projects")}" maxlength="120">
          <button type="submit" class="btn btn-secondary">${escapeHtml(locale === "no" ? "Søk" : "Search")}</button>
          ${trimmedQuery ? `<a class="btn btn-secondary" href="${locale === "no" ? "/no/#libraries" : "/#libraries"}">${escapeHtml(locale === "no" ? "Nullstill" : "Clear")}</a>` : ""}
        </form>
        <div class="grid" id="library-grid">${libraryCards}</div>
      </div>
    </section>

    <section id="guides" class="section">
      <div class="container">
        <h2>${escapeHtml(c.sectionGuidesTitle)}</h2>
        <p class="section-lead">${escapeHtml(c.sectionGuidesLead)}</p>
        <div class="grid grid-two">${guideCards}</div>
      </div>
    </section>

    <section id="mission" class="section section-alt">
      <div class="container">
        <h2>${escapeHtml(c.sectionMissionTitle)}</h2>
        <p class="section-lead">${escapeHtml(c.sectionMissionLead)}</p>
        <div class="pillars">${missionCards}</div>
      </div>
    </section>

    <section id="governance" class="section">
      <div class="container">
        <h2>${escapeHtml(c.sectionGovernanceTitle)}</h2>
        <p class="section-lead">${escapeHtml(c.sectionGovernanceLead)} <a class="inline-link" href="${escapeHtml(BRREG_URL)}" target="_blank" rel="noopener noreferrer">${escapeHtml(c.brregLinkLabel)} &rarr;</a></p>
        <dl class="facts-table">${governanceRows}</dl>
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
    </section>`;

  return renderShell({
    locale,
    title: c.title,
    description: c.description,
    canonical,
    altCanonical,
    altHref: c.altLangHref,
    bodyHtml,
  });
}

function renderGuidePage(locale, guide) {
  const c = COPY[locale];
  const homeHref = locale === "no" ? "/no/" : "/";
  const canonical = `${SITE_ORIGIN}${guideHref(locale, guide.slug)}`;
  const altLocale = locale === "no" ? "en" : "no";
  const altPath = guideHref(altLocale, guide.slug);
  const altCanonical = `${SITE_ORIGIN}${altPath}`;

  const sectionsHtml = guide.sections[locale]
    .map(
      (sec) => `
        <section class="guide-section">
          <h2>${escapeHtml(sec.heading)}</h2>
          <p>${escapeHtml(sec.body)}</p>
        </section>`,
    )
    .join("");

  const related = guide.relatedRepos
    .map((id) => LIBRARIES.find((lib) => lib.id === id))
    .filter(Boolean)
    .map(
      (lib) => `
      <article class="card">
        <div class="card-top">
          <h3><a href="${escapeHtml(lib.repo)}" target="_blank" rel="noopener noreferrer">${escapeHtml(lib.name)}</a></h3>
          <span class="pill">${escapeHtml(lib.language)}</span>
        </div>
        <p>${escapeHtml(lib.summary[locale])}</p>
        <a class="card-link" href="${escapeHtml(lib.repo)}" target="_blank" rel="noopener noreferrer">${escapeHtml(lib.repo.replace("https://github.com/", ""))} &rarr;</a>
      </article>`,
    )
    .join("");

  const bodyHtml = `
    <article class="guide-article">
      <div class="container guide-container">
        <p class="guide-back"><a class="card-link" href="${homeHref}#guides">&larr; ${escapeHtml(c.backHome)}</a></p>
        <p class="eyebrow">${escapeHtml(guide.category[locale])} · ${escapeHtml(guide.readingTime[locale])}</p>
        <h1>${escapeHtml(guide.title[locale])}</h1>
        <p class="lead">${escapeHtml(guide.summary[locale])}</p>
        ${sectionsHtml}
      </div>
    </article>

    <section class="section section-alt">
      <div class="container">
        <h2>${escapeHtml(c.relatedProjects)}</h2>
        <div class="grid grid-two">${related}</div>
      </div>
    </section>`;

  return renderShell({
    locale,
    title: `${guide.title[locale]} — Reop (REAI OPEN SOURCE)`,
    description: guide.summary[locale],
    canonical,
    altCanonical,
    altHref: altPath,
    bodyHtml,
  });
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
    return new Response(renderHomePage("en", q), {
      status: 200,
      headers: securityHeaders("text/html; charset=utf-8", {
        "cache-control": q ? "no-store" : "public, max-age=300",
        ...(q ? { "x-robots-tag": "noindex, nofollow" } : {}),
      }),
    });
  }

  if (path === "/no" || path === "/no/" || path === "/no/index.html") {
    const q = url.searchParams.get("q") || "";
    return new Response(renderHomePage("no", q), {
      status: 200,
      headers: securityHeaders("text/html; charset=utf-8", {
        "cache-control": q ? "no-store" : "public, max-age=300",
        ...(q ? { "x-robots-tag": "noindex, nofollow" } : {}),
      }),
    });
  }

  const enGuideMatch = /^\/guides\/([a-z0-9-]+)\/?$/.exec(path);
  if (enGuideMatch) {
    const guide = GUIDES.find((g) => g.slug === enGuideMatch[1]);
    if (guide) {
      return new Response(renderGuidePage("en", guide), {
        status: 200,
        headers: securityHeaders("text/html; charset=utf-8", {
          "cache-control": "public, max-age=600",
        }),
      });
    }
  }

  const noGuideMatch = /^\/no\/guider\/([a-z0-9-]+)\/?$/.exec(path);
  if (noGuideMatch) {
    const guide = GUIDES.find((g) => g.slug === noGuideMatch[1]);
    if (guide) {
      return new Response(renderGuidePage("no", guide), {
        status: 200,
        headers: securityHeaders("text/html; charset=utf-8", {
          "cache-control": "public, max-age=600",
        }),
      });
    }
  }

  if (path === "/api/search") {
    const q = url.searchParams.get("q") || "";
    const libraries = searchLibraries(q);
    const guides = searchGuides(q);
    return new Response(JSON.stringify({ query: q.trim(), libraries, guides }, null, 2) + "\n", {
      status: 200,
      headers: securityHeaders("application/json; charset=utf-8", {
        "cache-control": "no-store",
      }),
    });
  }

  if (path === "/api/edge-info") {
    const cf = request.cf || {};
    const payload = {
      organization: "REAI OPEN SOURCE",
      organizationNumber: ORG_NUMBER_COMPACT,
      site: "Reop (REAI OPEN SOURCE)",
      domain: url.hostname,
      repository: REPO_URL,
      sdk: { package: SDK_PACKAGE, version: SDK_VERSION },
      librariesCount: LIBRARIES.length,
      guidesCount: GUIDES.length,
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
    const urls = [
      `${SITE_ORIGIN}/`,
      `${SITE_ORIGIN}/no/`,
      ...GUIDES.map((g) => `${SITE_ORIGIN}${guideHref("en", g.slug)}`),
      ...GUIDES.map((g) => `${SITE_ORIGIN}${guideHref("no", g.slug)}`),
    ];
    const items = urls.map((loc) => `  <url><loc>${loc}</loc></url>`).join("\n");
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</urlset>\n`;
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

export default withLinkPrefetch({
  async fetch(request, env) {
    const workersRobots = handleWorkersDevRobots(request);
    if (workersRobots) return workersRobots;
    return finalizeResponse(await handleRequest(request, env), request);
  },
});
