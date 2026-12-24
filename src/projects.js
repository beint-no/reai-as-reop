export const REPO_URL = "https://github.com/beint-no/reai-as-reop";
export const GITHUB_ORG_URL = "https://github.com/reop-no";
export const BRREG_URL = "https://virksomhet.brreg.no/nb/oppslag/enheter/938984735";
export const SITE_ORIGIN = "https://reop.no";
export const ORG_NUMBER = "938 984 735";
export const ORG_NUMBER_COMPACT = "938984735";

export const LIBRARIES = [
  {
    id: "vev",
    name: "Vev",
    category: "jvm",
    language: "Kotlin · PostgreSQL",
    repo: "https://github.com/beint-no/smie/tree/main/vev",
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
    repo: "https://github.com/beint-no/smie/tree/main/thim",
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
    repo: "https://github.com/beint-no/smie/tree/main/riss",
    summary: {
      en: "Compile-time OpenAPI 3.1 specification generation and API linting for Spring MVC without runtime reflection overhead.",
      no: "Kompileringstids generering og linting av OpenAPI 3.1-spesifikasjoner for Spring MVC uten kjøretidsrefleksjon.",
    },
  },
  {
    id: "pgway",
    name: "Pgway",
    category: "jvm",
    language: "Kotlin · PostgreSQL",
    repo: "https://github.com/beint-no/smie/tree/main/pgway",
    summary: {
      en: "Modern PostgreSQL schema migrations with clean transactional semantics and zero legacy baggage.",
      no: "Moderne PostgreSQL-skjemamigreringer med tydelige transaksjoner og uten gammel arv.",
    },
  },
  {
    id: "skald-pdf",
    name: "Skald PDF",
    category: "jvm",
    language: "Java 26+ · PDF 2.0",
    repo: "https://github.com/beint-no/skald-pdf",
    summary: {
      en: "Modern, modular PDF 2.0 generation and layout composition library for JDK 26+ designed for structured reports and archival documents.",
      no: "Moderne, modulært bibliotek for generering og oppsett av PDF 2.0 for JDK 26+, laget for strukturerte rapporter og arkivdokumenter.",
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
    language: "XML · Open Standard",
    repo: "https://github.com/beint-no/saf-t-extended",
    summary: {
      en: "Open export package profile extending Norwegian SAF-T XML with document attachments and verifiable non-posting audit records.",
      no: "Åpen eksportprofil som utvider norsk SAF-T XML med dokumentvedlegg og etterprøvbare bilagsdata.",
    },
  },
  {
    id: "reai-site",
    name: "ReAI Site SDK & Linter",
    category: "platform",
    language: "JS · Go · Edge",
    repo: "https://github.com/beint-no/reai-site",
    summary: {
      en: "Open-source edge runtime helpers, zero-dependency Go HTML/security linter, and minimal static/SSR templates for fast public web projects.",
      no: "Åpne hjelpebiblioteker for edge-kjøretid, avhengighetsfri Go-linter for HTML og sikkerhet, og minimale maler for raske nettsteder.",
    },
  },
  {
    id: "reai-apps",
    name: "Open Desktop Integrations",
    category: "platform",
    language: "Desktop · OpenAPI",
    repo: "https://github.com/beint-no/reai-apps",
    summary: {
      en: "Free, open-source integrations and cross-platform desktop utilities built around open HTTP and OpenAPI specifications.",
      no: "Gratis, åpne integrasjoner og skrivebordsverktøy bygget rundt åpne HTTP- og OpenAPI-spesifikasjoner.",
    },
  },
];

export const GUIDES = [
  {
    slug: "compile-time-sql-safety",
    category: { en: "Database Engineering", no: "Databaseutvikling" },
    readingTime: { en: "4 min read", no: "4 min lesetid" },
    title: {
      en: "Compile-Time SQL Verification & Multi-Tenant Safety",
      no: "SQL-verifisering ved byggetid og sikker flerbrukermodell",
    },
    summary: {
      en: "How validating SQL queries against real database migrations at build time eliminates runtime schema drift and cross-tenant data leaks.",
      no: "Hvordan validering av SQL-spørringer mot ekte databasemigreringer ved byggetid fjerner skjemafeil og datalekkasjer mellom brukere.",
    },
    sections: {
      en: [
        {
          heading: "Why runtime ORM checks fall short",
          body: "In long-lived software systems, database schemas evolve faster than hand-written data access layers. When queries are only validated at runtime, renamed columns, type mismatches, and missing tenant filters often slip into production.",
        },
        {
          heading: "Validating against real migrations during the build",
          body: "Instead of mocking schemas, open-source tools like Vev and Pgway run your real PostgreSQL migrations during compilation, type-check every query directly against PostgreSQL, and generate plain, inspectable JDBC code with zero reflection overhead.",
        },
        {
          heading: "Enforcing capability scopes statically",
          body: "Multi-tenant applications should never rely on developers remembering a WHERE tenant_id = ? clause on every query. By encoding tenant and read/write capabilities into generated function signatures, missing isolation checks become immediate compiler errors.",
        },
      ],
      no: [
        {
          heading: "Hvorfor kjøretidskontroll i ORM-er ikke er nok",
          body: "I systemer som lever lenge endrer databaseskjemaet seg raskere enn håndskrevet datatilgang. Når spørringer først sjekkes under kjøring, slipper endrede kolonnenavn, typefeil og manglende tenant-filtre lettere gjennom til produksjon.",
        },
        {
          heading: "Validering mot ekte migreringer ved kompilering",
          body: "I stedet for å simulere skjemaer kjører åpne verktøy som Vev og Pgway de faktiske PostgreSQL-migreringene under bygging, typesjekker hver spørring direkte mot PostgreSQL og genererer ren JDBC-kode uten refleksjon.",
        },
        {
          heading: "Statisk håndheving av tilgangsgrenser",
          body: "Flerbrukersystemer bør aldri basere seg på at utviklere husker WHERE tenant_id = ? i hver spørring. Når tilgangsgrenser legges inn i de genererte funksjonssignaturene, blir manglende isolasjon en kompileringsfeil.",
        },
      ],
    },
    relatedRepos: ["vev", "pgway"],
  },
  {
    slug: "open-accounting-standards-saft",
    category: { en: "Open Standards", no: "Åpne standarder" },
    readingTime: { en: "4 min read", no: "4 min lesetid" },
    title: {
      en: "Open Norwegian SAF-T XML & Portable Financial Archives",
      no: "Åpen norsk SAF-T XML og flyttbare regnskapsarkiver",
    },
    summary: {
      en: "Making financial and organizational records genuinely portable across software vendors using open, documented SAF-T XML extensions.",
      no: "Slik gjør åpne, dokumenterte utvidelser av norsk SAF-T XML regnskapsdata og vedlegg reelt flyttbare mellom systemer.",
    },
    sections: {
      en: [
        {
          heading: "Data portability as public digital infrastructure",
          body: "Norway's Standard Audit File for Tax (SAF-T) enables organizations to export general ledger entries in a vendor-neutral XML format. However, real-world bookkeeping also relies on original vouchers, receipts, and supporting documents.",
        },
        {
          heading: "Extending SAF-T openly without lock-in",
          body: "The SAF-T Extended open specification documents a transparent archive structure pairing standard Norwegian SAF-T XML with deterministic attachment manifests and checksums, so nonprofits, auditors, and small organizations can migrate cleanly without proprietary formats.",
        },
        {
          heading: "Open verification and archival longevity",
          body: "Using standard XML schemas, PDF 2.0 generation (Skald PDF), and open validation rules ensures records remain readable and verifiable for the full statutory retention period regardless of which software produced them.",
        },
      ],
      no: [
        {
          heading: "Dataportabilitet som felles digital infrastruktur",
          body: "Norsk SAF-T (Standard Audit File for Tax) gjør det mulig for organisasjoner å eksportere hovedbok og posteringer i et leverandørnøytralt XML-format. I praksis krever fullstendig dokumentasjon også originale bilag og vedlegg.",
        },
        {
          heading: "Åpen utvidelse uten innlåsing",
          body: "Spesifikasjonen SAF-T Extended dokumenterer en åpen arkivstruktur som kombinerer standard norsk SAF-T XML med etterprøvbare vedleggslister og sjekksummer, slik at foreninger, revisorer og virksomheter kan flytte data fritt.",
        },
        {
          heading: "Langsiktig lesbarhet og etterprøvbarhet",
          body: "Ved å bygge på åpne XML-skjemaer, PDF 2.0 (Skald PDF) og åpne valideringsregler forblir arkiver lesbare og kontrollerbare gjennom hele oppbevaringstiden uavhengig av opprinnelig programvare.",
        },
      ],
    },
    relatedRepos: ["saf-t-extended", "skald-pdf"],
  },
  {
    slug: "pragmatic-open-source-licensing",
    category: { en: "Open Source Governance", no: "Åpen kildekode-styring" },
    readingTime: { en: "3 min read", no: "3 min lesetid" },
    title: {
      en: "Pragmatic Open-Source Maintenance & Public-Benefit Licensing",
      no: "Pragmatisk vedlikehold og åpne lisenser til allmenn nytte",
    },
    summary: {
      en: "Practical principles for keeping open-source libraries small, dependency-light, clearly licensed, and sustainable for public benefit.",
      no: "Praktiske prinsipper for å holde åpne biblioteker små, avhengighetsfrie, tydelig lisensiert og bærekraftige over tid.",
    },
    sections: {
      en: [
        {
          heading: "Small scope beats sprawling frameworks",
          body: "Every transitive dependency adds security risk, upgrade friction, and maintenance cost. Reop promotes focused, single-purpose libraries with minimal external dependencies so volunteer maintainers and organizations can audit and keep them healthy for years.",
        },
        {
          heading: "Clear open licenses and public documentation",
          body: "Software published by REAI OPEN SOURCE is released under standard open-source licenses with plain documentation, reproducible builds, and public issue trackers — never gated behind signups or proprietary clauses.",
        },
        {
          heading: "Non-profit stewardship",
          body: "Housing shared specifications and core libraries under a self-owning Norwegian non-profit association ensures that public-benefit tooling stays open, neutral, and focused on long-term engineering quality rather than short-term commercial cycles.",
        },
      ],
      no: [
        {
          heading: "Smalt omfang slår tunge rammeverk",
          body: "Hver ekstra avhengighet gir mer sikkerhetsrisiko, tyngre oppgraderinger og høyere vedlikeholdskostnad. Reop fremmer små, målrettede biblioteker med færrest mulig eksterne avhengigheter slik at de er enkle å revidere og vedlikeholde over år.",
        },
        {
          heading: "Tydelige åpne lisenser og åpen dokumentasjon",
          body: "Programvare publisert av REAI OPEN SOURCE gis ut under etablerte åpne lisenser med klar dokumentasjon, reproduserbare bygg og åpne saksloggere – helt uten innlogging eller lukkede vilkår.",
        },
        {
          heading: "Ideell forvaltning",
          body: "Når felles spesifikasjoner og grunnbiblioteker forvaltes av en selveiende norsk ideell forening, forblir verktøyene åpne, leverandørnøytrale og styrt etter langsiktig nytte for fellesskapet.",
        },
      ],
    },
    relatedRepos: ["thim", "riss", "glimt"],
  },
  {
    slug: "zero-bloat-edge-architecture",
    category: { en: "Web & Security", no: "Nett og sikkerhet" },
    readingTime: { en: "3 min read", no: "3 min lesetid" },
    title: {
      en: "Zero-Bloat, Privacy-First Public Web Tools",
      no: "Raske, personvernvennlige nettsider uten sporing og ballast",
    },
    summary: {
      en: "How server-rendered HTML, strict Content Security Policies, and lightweight edge workers deliver accessible public sites without trackers.",
      no: "Hvordan serverrendret HTML, streng Content Security Policy og lette edge-tjenester gir tilgjengelige nettsider helt uten sporing.",
    },
    sections: {
      en: [
        {
          heading: "Accessible by default, even without heavy client JavaScript",
          body: "Public-interest websites should load fast on every device and work cleanly with server-side rendering, semantic HTML, and progressive enhancement. Even search on this site works without client-side JavaScript via standard GET queries.",
        },
        {
          heading: "Strict security headers and zero third-party tracking",
          body: "Using a strict Content-Security-Policy (default-src 'self'), X-Frame-Options: DENY, and zero third-party analytics or ad scripts protects visitors' privacy while dramatically reducing page weight and energy usage.",
        },
        {
          heading: "Automated offline verification before every release",
          body: "Tools like our open-source Go linter verify rendered HTML accessibility, canonical metadata, security headers, and link integrity offline before deployment — preventing broken pages from reaching the public web.",
        },
      ],
      no: [
        {
          heading: "Tilgjengelig som standard uten tung klientkode",
          body: "Allmennyttige nettsider bør laste raskt på alle enheter med semantisk HTML og serverrendring. Selv søket på denne nettsiden fungerer helt uten JavaScript i nettleseren via vanlige GET-spørringer.",
        },
        {
          heading: "Strenge sikkerhetshoder og null tredjepartssporing",
          body: "En streng Content-Security-Policy (default-src 'self'), X-Frame-Options: DENY og fravær av sporingsskript beskytter brukernes personvern og reduserer både lastetid og ressursbruk.",
        },
        {
          heading: "Automatisert kvalitetskontroll før publisering",
          body: "Vår åpne Go-linter kontrollerer rendret HTML, sikkerhetshoder, kanoniske lenker og tilgjengelighet lokalt før hver publisering, slik at feil fanges opp før koden når brukerne.",
        },
      ],
    },
    relatedRepos: ["reai-site", "thim"],
  },
];

export const MISSION_PILLARS = [
  {
    title: { en: "100% Non-Commercial Open Source", no: "100 % ikke-kommersiell åpen kildekode" },
    body: {
      en: "Our sole statutory purpose is to develop, maintain, document, and publish free open-source software and open standards for public benefit under open licenses.",
      no: "Vårt eneste vedtektsfestede formål er å utvikle, vedlikeholde, dokumentere og publisere gratis programvare med åpen kildekode og åpne standarder til nytte for allmennheten.",
    },
  },
  {
    title: { en: "Efficiency Through Simplicity", no: "Effektivitet gjennom enkelhet" },
    body: {
      en: "We focus on compile-time safety, minimal dependencies, and open formats — helping developers and organizations run reliable software with far less waste and complexity.",
      no: "Vi fokuserer på sikkerhet ved byggetid, minimale avhengigheter og åpne formater – slik at utviklere og organisasjoner kan drive pålitelig programvare med mindre kompleksitet.",
    },
  },
  {
    title: { en: "Self-Owning & Zero Profit Distribution", no: "Selveiende og uten utbytte" },
    body: {
      en: "Under our registered bylaws (vedtekter), REAI OPEN SOURCE is an independent, self-owning association. No member or founder has any claim to assets or surplus.",
      no: "Etter foreningens vedtekter er REAI OPEN SOURCE en uavhengig, selveiende forening. Ingen medlemmer eller stiftere har krav på foreningens formue eller overskudd.",
    },
  },
  {
    title: { en: "Open Access & Privacy-First", no: "Åpen tilgang og personvern først" },
    body: {
      en: "Every library, specification, and engineering guide we publish is free to read and use without accounts, paywalls, tracking cookies, or commercial advertising.",
      no: "Alle biblioteker, spesifikasjoner og fagguider vi publiserer er gratis å lese og bruke uten konto, betalingsmur, sporingskapsler eller kommersiell reklame.",
    },
  },
];

export const GOVERNANCE_FACTS = [
  {
    label: { en: "Registered Legal Name", no: "Registrert juridisk navn" },
    value: { en: "REAI OPEN SOURCE", no: "REAI OPEN SOURCE" },
  },
  {
    label: { en: "Norwegian Organization Number", no: "Organisasjonsnummer" },
    value: { en: "938 984 735 (Brønnøysundregistrene · Enhetsregisteret)", no: "938 984 735 (Brønnøysundregistrene · Enhetsregisteret)" },
  },
  {
    label: { en: "Legal Form & Sector", no: "Organisasjonsform og sektor" },
    value: {
      en: "FLI — Forening/lag/innretning · Institutional sector 7000 (Non-profit organizations)",
      no: "FLI — Forening/lag/innretning · Sektor 7000 (Ideelle organisasjoner)",
    },
  },
  {
    label: { en: "Founded / Registered", no: "Stiftet / Registrert" },
    value: {
      en: "Founded 3 December 2026 · Registered 18 December 2026 · Frivillighetsregisteret filing submitted 19 December 2026",
      no: "Stiftet 3. desember 2026 · Registrert 18. desember 2026 · Melding til Frivillighetsregisteret innsendt 19. desember 2026",
    },
  },
  {
    label: { en: "Board & Governance", no: "Styre og ledelse" },
    value: {
      en: "Chair of the Board: Greg Taube · Annual general meeting (årsmøte) is the highest authority · Dissolution assets reserved strictly for an equivalent non-profit purpose",
      no: "Styreleder: Greg Taube · Årsmøtet er foreningens øverste organ · Ved oppløsning skal gjenværende midler gå til et nærliggende ideelt formål",
    },
  },
  {
    label: { en: "Membership & Contact", no: "Medlemskap og kontakt" },
    value: {
      en: "Open to individuals & organizations supporting our mission (0 NOK annual fee) · Almeveien 28, 0855 Oslo, Norway · post@reop.no",
      no: "Åpent for personer og virksomheter som støtter formålet (0 kr/år) · Almeveien 28, 0855 Oslo · post@reop.no",
    },
  },
];

export const COPY = {
  en: {
    lang: "en",
    altLangLabel: "Norsk",
    altLangHref: "/no/",
    title: "Reop — REAI OPEN SOURCE (Non-Profit Association)",
    description:
      "REAI OPEN SOURCE (Org. no. 938 984 735) is a registered Norwegian non-profit association developing and publishing free, pragmatic open-source software, open standards, and engineering guides for public benefit.",
    eyebrow: "Norwegian Non-Profit Association · Org. no. 938 984 735",
    heroTitle: "Pragmatic open source for public benefit.",
    heroLead:
      "REAI OPEN SOURCE (Reop) is an independent, non-commercial Norwegian association dedicated solely to developing, documenting, and publishing free, zero-bloat open-source software and open standards under open licenses.",
    ctaRepos: "Explore projects",
    ctaGuides: "Free engineering guides",
    ctaGithub: "GitHub @reop-no",
    stats: [
      { value: String(LIBRARIES.length), label: "Open-source projects" },
      { value: String(GUIDES.length), label: "Free public guides" },
      { value: "0 NOK", label: "Membership & access" },
      { value: "938 984 735", label: "Brreg org. number" },
    ],
    navProjects: "Projects",
    navGuides: "Guides",
    navMission: "Mission",
    navGovernance: "Governance",
    sectionLibsTitle: "Open-source libraries & open standards",
    sectionLibsLead:
      "Compile-time verification, modern JVM & PostgreSQL tooling, open Norwegian accounting standards, and zero-dependency utilities built in the open.",
    filterAll: "All",
    filterJvm: "JVM & PostgreSQL",
    filterPlatform: "Web & Desktop",
    filterStandards: "Open Standards",
    sectionGuidesTitle: "Free open-source engineering guides",
    sectionGuidesLead:
      "Evergreen, vendor-neutral technical resources published freely for developers, maintainers, and organizations — no signup or account required.",
    readGuide: "Read guide",
    backHome: "Back to all resources",
    relatedProjects: "Related open-source repositories",
    sectionMissionTitle: "Our non-profit mission",
    sectionMissionLead:
      "We build public-benefit software infrastructure so teams and communities everywhere can run simpler, safer, and more efficient systems.",
    sectionGovernanceTitle: "Governance, transparency & public registration",
    sectionGovernanceLead:
      "REAI OPEN SOURCE is a registered non-commercial Norwegian association (Forening/lag/innretning). All registration details can be verified publicly.",
    brregLinkLabel: "Verify in Brønnøysundregistrene (938 984 735)",
    sectionLiveTitle: "Open-source edge architecture reference",
    sectionLiveLead:
      "This site itself is an open-source, privacy-first reference worker with zero tracking cookies and strict security headers. Inspect its live metadata via /api/edge-info.",
    probeButton: "Inspect /api/edge-info",
    probeLoading: "Querying /api/edge-info…",
    footerNote: "REAI OPEN SOURCE (Reop) · Org. no. 938 984 735 · Non-profit association · Almeveien 28, 0855 Oslo, Norway",
    footerOrg: "GitHub @beint-no",
  },
  no: {
    lang: "nb",
    altLangLabel: "English",
    altLangHref: "/",
    title: "Reop — REAI OPEN SOURCE (Ideell forening)",
    description:
      "REAI OPEN SOURCE (Org.nr. 938 984 735) er en registrert norsk ideell forening som utvikler og publiserer gratis, pragmatisk åpen kildekode, åpne standarder og fagguider til nytte for allmennheten.",
    eyebrow: "Norsk ideell forening · Org.nr. 938 984 735",
    heroTitle: "Pragmatisk åpen kildekode til nytte for allmennheten.",
    heroLead:
      "REAI OPEN SOURCE (Reop) er en uavhengig, ikke-kommersiell norsk forening som utelukkende utvikler, dokumenterer og publiserer gratis, effektiv programvare med åpen kildekode og åpne standarder under åpne lisenser.",
    ctaRepos: "Utforsk prosjekter",
    ctaGuides: "Gratis fagguider",
    ctaGithub: "GitHub @reop-no",
    stats: [
      { value: String(LIBRARIES.length), label: "Åpne prosjekter" },
      { value: String(GUIDES.length), label: "Gratis fagguider" },
      { value: "0 kr", label: "Kontingent og tilgang" },
      { value: "938 984 735", label: "Org.nr. i Brreg" },
    ],
    navProjects: "Prosjekter",
    navGuides: "Guider",
    navMission: "Formål",
    navGovernance: "Åpenhet",
    sectionLibsTitle: "Åpen kildekode-biblioteker og standarder",
    sectionLibsLead:
      "Verifisering ved byggetid, moderne JVM- og PostgreSQL-verktøy, åpne norske regnskapsstandarder og avhengighetsfrie verktøy utviklet i det åpne.",
    filterAll: "Alle",
    filterJvm: "JVM og PostgreSQL",
    filterPlatform: "Nett og verktøy",
    filterStandards: "Åpne standarder",
    sectionGuidesTitle: "Gratis fagguider om åpen kildekode",
    sectionGuidesLead:
      "Leverandørnøytrale, åpne fagressurser for utviklere, bidragsytere og organisasjoner – helt uten innlogging eller registrering.",
    readGuide: "Les guide",
    backHome: "Tilbake til oversikten",
    relatedProjects: "Relaterte åpne prosjekter",
    sectionMissionTitle: "Vårt ideelle formål",
    sectionMissionLead:
      "Vi bygger allmennyttig programvareinfrastruktur slik at utviklere og organisasjoner kan kjøre enklere, tryggere og mer effektive systemer.",
    sectionGovernanceTitle: "Styring, åpenhet og offentlig registrering",
    sectionGovernanceLead:
      "REAI OPEN SOURCE er en registrert, ikke-kommersiell norsk forening (Forening/lag/innretning). Alle registeropplysninger kan kontrolleres offentlig.",
    brregLinkLabel: "Kontroller i Brønnøysundregistrene (938 984 735)",
    sectionLiveTitle: "Åpen referansearkitektur på edge",
    sectionLiveLead:
      "Denne nettsiden er selv en åpen, personvernvennlig referanseimplementasjon helt uten sporingskapsler og med strenge sikkerhetshoder. Inspiser direkte via /api/edge-info.",
    probeButton: "Inspiser /api/edge-info",
    probeLoading: "Henter /api/edge-info…",
    footerNote: "REAI OPEN SOURCE (Reop) · Org.nr. 938 984 735 · Ideell forening · Almeveien 28, 0855 Oslo",
    footerOrg: "GitHub @beint-no",
  },
};
