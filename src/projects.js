export const REPO_URL = "https://github.com/beint-no/reai-as-reop";
export const SITE_ORIGIN = "https://reop.no";

export const LIBRARIES = [
  {
    id: "vev",
    name: "Vev",
    category: "jvm",
    language: "Kotlin · PostgreSQL",
    repo: "https://github.com/beint-no/vev",
    summary: {
      en: "Kotlin-first, tenant-scoped PostgreSQL queries validated against real migrations at build time with generated JDBC and compile-time capability scopes.",
      no: "Kotlin-først, tenant-sikrede PostgreSQL-spørringer validert mot ekte migreringer ved kompilering, med generert JDBC og statiske tilgangsgrenser.",
    },
  },
  {
    id: "thim",
    name: "Thim",
    category: "jvm",
    language: "Kotlin · Java · HTML",
    repo: "https://github.com/beint-no/thim",
    summary: {
      en: "Strict Thymeleaf-compatible AOT template compiler for Kotlin and Java with bi-directional CSS, ID, and translation usage verification.",
      no: "Streng Thymeleaf-kompatibel AOT-malkompilator for Kotlin og Java med toveis kontroll av CSS, ID-er og oversettelser ved byggetid.",
    },
  },
  {
    id: "riss",
    name: "Riss",
    category: "jvm",
    language: "Kotlin · OpenAPI 3.1",
    repo: "https://github.com/beint-no/riss",
    summary: {
      en: "Compile-time OpenAPI 3.1 specification generation and API linting for Spring MVC without runtime reflection overhead.",
      no: "Kompileringstids generering og linting av OpenAPI 3.1-spesifikasjoner for Spring MVC uten kjøretidsrefleksjon.",
    },
  },
  {
    id: "pgway",
    name: "Pgway",
    category: "jvm",
    language: "Kotlin · PostgreSQL 19",
    repo: "https://github.com/beint-no/pgway",
    summary: {
      en: "Modern PostgreSQL 19+ schema migrations built for JDK 27 with clean transactional semantics and zero legacy baggage.",
      no: "Moderne PostgreSQL 19+-skjemamigreringer bygget for JDK 27 med tydelige transaksjoner og uten gammel arv.",
    },
  },
  {
    id: "skald-pdf",
    name: "Skald PDF",
    category: "jvm",
    language: "Java 26+ · PDF 2.0",
    repo: "https://github.com/beint-no/skald-pdf",
    summary: {
      en: "Modern, modular PDF 2.0 generation and layout composition library for JDK 26+ designed for invoices, reports, and business documents.",
      no: "Moderne, modulært bibliotek for generering og oppsett av PDF 2.0 for JDK 26+, laget for fakturaer, rapporter og dokumenter.",
    },
  },
  {
    id: "glimt",
    name: "Glimt",
    category: "jvm",
    language: "Java 26 · Native Codecs",
    repo: "https://github.com/beint-no/glimt",
    summary: {
      en: "Modular JDK 26 image conversion and decoding with bundled native codecs and zero external Java runtime dependencies.",
      no: "Modulær bildekonvertering for JDK 26 med innebygde native-kodeker og ingen eksterne Java-avhengigheter.",
    },
  },
  {
    id: "saf-t-extended",
    name: "SAF-T Extended",
    category: "standards",
    language: "XML · Accounting",
    repo: "https://github.com/beint-no/saf-t-extended",
    summary: {
      en: "Open export package profile extending Norwegian SAF-T XML with accounting attachments and non-posting business documents.",
      no: "Åpen eksportprofil som utvider norsk SAF-T XML med regnskapsvedlegg og ikke-bokførte dokumenter.",
    },
  },
  {
    id: "reai-site",
    name: "ReAI Site Platform",
    category: "platform",
    language: "JS · Go · Workers",
    repo: "https://github.com/beint-no/reai-site",
    summary: {
      en: "Shared @reai/site-sdk runtime helpers, zero-dependency Go reai-site-lint binary, site templates (storefront, static, app), reference demo store, and Site API guide.",
      no: "Delt @reai/site-sdk, avhengighetsfri Go-linter (reai-site-lint), nettsidemaler (storefront, static, app), demobutikk og veiledning for ReAI Site API.",
    },
  },
  {
    id: "reai-apps",
    name: "ReAI Apps",
    category: "platform",
    language: "Desktop · Integrations",
    repo: "https://github.com/beint-no/reai-apps",
    summary: {
      en: "Free, open-source integrations and native Mac/Windows applications built around ReAI's public OpenAPI.",
      no: "Gratis, åpne integrasjoner og Mac-/Windows-apper bygget rundt ReAIs åpne API.",
    },
  },
];

export const SITE_EXAMPLES = [
  {
    name: "Reop (this site)",
    domain: "reop.no",
    url: "https://reop.no",
    repo: REPO_URL,
    kind: { en: "Non-profit & edge app showcase", no: "Ideell side & edge-demo" },
    summary: {
      en: "Provisioned via 1-click .no domain + Cloudflare DNS + managed Worker repo, with a custom edge API route and bilingual SSR.",
      no: "Opprettet med 1-klikks .no-domene, Cloudflare DNS og administrert Worker-repo, med eget edge-API og tospråklig SSR.",
    },
  },
  {
    name: "New Movements",
    domain: "newmovements.com",
    url: "https://newmovements.com",
    repo: "https://github.com/beint-no/new-movements",
    kind: { en: "Multilingual e-commerce", no: "Flerspråklig nettbutikk" },
    summary: {
      en: "International Norwegian footwear brand running multi-market pricing, localized checkout, and live stock on @reai/site-sdk.",
      no: "Norsk skomerke med flere markeder, lokalisert utsjekk og sanntids lagerstatus på @reai/site-sdk.",
    },
  },
  {
    name: "ModChronos",
    domain: "modchronos.com",
    url: "https://modchronos.com",
    repo: "https://github.com/beint-no/evensensolution-as-modchronos",
    kind: { en: "Custom storefront", no: "Skreddersydd nettbutikk" },
    summary: {
      en: "Bespoke watch storefront combining Cloudflare Workers edge rendering with ReAI inventory, shipping, and Adyen checkout.",
      no: "Skreddersydd klokkebutikk som kombinerer Cloudflare Workers med ReAI lager, frakt og Adyen-betaling.",
    },
  },
  {
    name: "Tezzy",
    domain: "tezzy.no",
    url: "https://tezzy.no",
    repo: "https://github.com/beint-no/tezzy-as-tezzy-no",
    kind: { en: "Managed ReAI storefront", no: "Administrert ReAI-butikk" },
    summary: {
      en: "Public ReAI-managed storefront repository demonstrating standard catalog, collections, and Turnstile-protected forms.",
      no: "Offentlig ReAI-administrert butikkrepo som viser katalog, kolleksjoner og Turnstile-beskyttede skjemaer.",
    },
  },
];

export const PLATFORM_PILLARS = [
  {
    title: { en: "1 repo + 1 Cloudflare Worker", no: "1 repo + 1 Cloudflare Worker" },
    body: {
      en: "Every site gets its own GitHub repository and dedicated edge Worker. Edit with AI agents (Claude Code, Codex, Antigravity) or directly in Git—no lock-in to rigid page builders.",
      no: "Hver nettside får sitt eget GitHub-repo og en egen edge-Worker. Rediger med AI-agenter eller direkte i Git – uten innlåsing i stive sidebyggere.",
    },
  },
  {
    title: { en: "1-click .no domains & HTTPS", no: "1-klikks .no-domener og HTTPS" },
    body: {
      en: "Register a .no domain via Norid with automatic Cloudflare DNS, connect root or subdomains to any Worker in one click, and keep TLS and custom routes intact across deploys.",
      no: "Registrer .no-domener direkte via Norid med automatisk Cloudflare DNS, koble domenet til Workeren med ett klikk og behold HTTPS ved hver publisering.",
    },
  },
  {
    title: { en: "Dual-API bindings for real apps", no: "Todelte API-koblinger for ekte apper" },
    body: {
      en: "Each Worker ships with REAI_SITE_CREDENTIAL for public storefront commerce plus a zero-scope REAI_API_TOKEN you can unlock per scope for member portals, CMS tools, bookings, or billing.",
      no: "Hver Worker får REAI_SITE_CREDENTIAL for offentlig netthandel samt en REAI_API_TOKEN med null tilganger som du kan åpne per behov for portaler, CMS, booking eller fakturering.",
    },
  },
  {
    title: { en: "Build anything you need", no: "Bygg akkurat det du trenger" },
    body: {
      en: "E-commerce storefront, non-profit site, customer portal, internal tool, or bespoke CMS—all backed by real Norwegian accounting, invoicing, and payments.",
      no: "Nettbutikk, ideell organisasjon, kundeportal, internt verktøy eller eget CMS – alt koblet direkte mot ekte regnskap, fakturering og betaling.",
    },
  },
];

export const MISSION_FACTS = [
  {
    title: { en: "100% non-commercial open source", no: "100 % ikke-kommersiell åpen kildekode" },
    body: {
      en: "REAI OPEN SOURCE exists solely to develop, maintain, document, and publish free open-source software and open standards under open licenses for public benefit — helping make software infrastructure simpler and more efficient for everyone.",
      no: "REAI OPEN SOURCE har som eneste formål å utvikle, vedlikeholde, dokumentere og publisere gratis programvare med åpen kildekode og åpne standarder under åpne lisenser til nytte for allmennheten.",
    },
  },
  {
    title: { en: "Registered Norwegian non-profit", no: "Registrert norsk ideell forening" },
    body: {
      en: "Officially registered in Brønnøysundregistrene (Enhetsregisteret) as REAI OPEN SOURCE, org. no. 938 984 735 (legal form FLI — Forening/lag/innretning, institutional sector 7000 — Ideelle organisasjoner).",
      no: "Offisielt registrert i Brønnøysundregistrene (Enhetsregisteret) som REAI OPEN SOURCE, org.nr. 938 984 735 (organisasjonsform FLI — Forening/lag/innretning, sektor 7000 — Ideelle organisasjoner).",
    },
  },
  {
    title: { en: "Self-owning & zero profit distribution", no: "Selveiende og uten utbytte" },
    body: {
      en: "Under our registered bylaws (vedtekter), no member or founder has any claim to the association's assets or surplus. Membership is open to anyone supporting our open-source mission (0 NOK annual fee).",
      no: "Etter foreningens vedtekter har ingen medlemmer eller stiftere krav på foreningens formue eller overskudd. Medlemskap er åpent for alle som støtter formålet (0 kr i kontingent).",
    },
  },
  {
    title: { en: "Governance & public contact", no: "Styre og offentlig kontakt" },
    body: {
      en: "Led by Chair of the Board Greg Taube · Almeveien 28, 0855 Oslo, Norway · Official contact: post@reop.no · Public GitHub organizations: @reop-no and @beint-no.",
      no: "Styreleder: Greg Taube · Almeveien 28, 0855 Oslo · Offisiell kontakt: post@reop.no · Offentlige GitHub-organisasjoner: @reop-no og @beint-no.",
    },
  },
];

export const COPY = {
  en: {
    lang: "en",
    altLangLabel: "Norsk",
    altLangHref: "/no/",
    title: "Reop — ReAI Open Source",
    description:
      "Reop (ReAI Open Source) is a Norwegian non-profit championing pragmatic, zero-bloat open-source software, and a live public example of the ReAI site and app platform.",
    eyebrow: "REAI OPEN SOURCE · Org. no. 938 984 735 · Non-profit association",
    heroTitle: "Pragmatic open source, built in the open.",
    heroLead:
      "REAI OPEN SOURCE (Reop) is a registered Norwegian non-profit association dedicated solely to developing, maintaining, and publishing free open-source software and open standards for public benefit.",
    sectionMissionTitle: "About REAI OPEN SOURCE",
    sectionMissionLead:
      "Independent, non-commercial Norwegian open-source association (Org. no. 938 984 735). Verified in Brønnøysundregistrene.",
    brregLinkLabel: "Verify in Brønnøysundregistrene (938 984 735)",
    ctaRepos: "Explore libraries",
    ctaSource: "View this site's repo",
    sectionLibsTitle: "Open-source libraries & tools",
    sectionLibsLead:
      "Compile-time verification, modern JDK & PostgreSQL foundations, and zero-dependency edge tooling built for real production systems.",
    filterAll: "All",
    filterJvm: "JVM & PostgreSQL",
    filterPlatform: "Site platform & apps",
    filterStandards: "Open standards",
    sectionExamplesTitle: "Live public site examples",
    sectionExamplesLead:
      "Every site below is backed by its own GitHub repository and Cloudflare Worker—from multilingual e-commerce to this non-profit showcase.",
    visitSite: "Visit site",
    viewCode: "Source code",
    sectionPlatformTitle: "One Worker, anything you want",
    sectionPlatformLead:
      "ReAI's site platform pairs a dedicated Cloudflare Worker and GitHub repository with ReAI's commerce and accounting APIs so teams and AI agents can ship storefronts, CMSes, or custom apps in minutes.",
    sectionLiveTitle: "Live Cloudflare Worker probe",
    sectionLiveLead:
      "Served directly from this site's own Worker route (/api/edge-info) using @reai/site-sdk.",
    probeButton: "Refresh live edge response",
    probeLoading: "Querying /api/edge-info…",
    footerNote: "Reop — REAI OPEN SOURCE (Org. no. 938 984 735) · Non-profit association · Almeveien 28, 0855 Oslo, Norway",
    footerReai: "ReAI",
    footerOrg: "GitHub @beint-no",
  },
  no: {
    lang: "nb",
    altLangLabel: "English",
    altLangHref: "/",
    title: "Reop — ReAI Open Source",
    description:
      "Reop (ReAI Open Source) er en norsk ideell satsing for pragmatisk åpen kildekode, og et åpent eksempel på ReAIs plattform for nettsider, nettbutikker og apper.",
    eyebrow: "REAI OPEN SOURCE · Org.nr. 938 984 735 · Ideell forening",
    heroTitle: "Pragmatisk åpen kildekode, bygget i det åpne.",
    heroLead:
      "REAI OPEN SOURCE (Reop) er en registrert norsk ideell forening som utelukkende utvikler, vedlikeholder og publiserer gratis programvare med åpen kildekode og åpne standarder til nytte for allmennheten.",
    sectionMissionTitle: "Om REAI OPEN SOURCE",
    sectionMissionLead:
      "Uavhengig, ikke-kommersiell norsk ideell forening (Org.nr. 938 984 735). Registrert i Brønnøysundregistrene.",
    brregLinkLabel: "Se oppføring i Brønnøysundregistrene (938 984 735)",
    ctaRepos: "Utforsk biblioteker",
    ctaSource: "Se koden til denne siden",
    sectionLibsTitle: "Åpen kildekode-biblioteker og verktøy",
    sectionLibsLead:
      "Verifisering ved byggetid, moderne JDK- og PostgreSQL-grunnmur og avhengighetsfrie verktøy bygget for reell produksjon.",
    filterAll: "Alle",
    filterJvm: "JVM og PostgreSQL",
    filterPlatform: "Nettsideplattform og apper",
    filterStandards: "Åpne standarder",
    sectionExamplesTitle: "Åpne nettside-eksempler i produksjon",
    sectionExamplesLead:
      "Hver nettside nedenfor kjører fra sitt eget GitHub-repo og sin egen Cloudflare Worker – fra flerspråklige nettbutikker til denne ideelle siden.",
    visitSite: "Besøk siden",
    viewCode: "Kildekode",
    sectionPlatformTitle: "Én Worker – bygg akkurat det du vil",
    sectionPlatformLead:
      "ReAIs nettsideplattform kombinerer et eget GitHub-repo og en dedikert Cloudflare Worker med ReAIs API-er for handel og regnskap, slik at folk og AI-agenter kan lansere nettbutikk, CMS eller egne apper på minutter.",
    sectionLiveTitle: "Direkte test av Cloudflare Workeren",
    sectionLiveLead:
      "Leveres direkte fra denne sidens egen Worker-rute (/api/edge-info) med @reai/site-sdk.",
    probeButton: "Oppdater direkte edge-svar",
    probeLoading: "Henter /api/edge-info…",
    footerNote: "Reop — REAI OPEN SOURCE (Org.nr. 938 984 735) · Ideell forening · Almeveien 28, 0855 Oslo",
    footerReai: "ReAI",
    footerOrg: "GitHub @beint-no",
  },
};
