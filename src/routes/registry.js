// Single source of truth for every route on the site.
//
// Four consumers derive from this one array, which is why it exists: the client
// router (src/main.jsx), the build-time renderer (src/entry-server.jsx),
// generate-sitemap.js and prerender-meta.js. They used to keep three separate
// hand-maintained lists, and a route missing from one of them failed silently:
// prerender-meta.js would render the NotFound tree, which still passes its
// "did we get real markup" guard.
//
// IMPORTANT: this file is imported by generate-sitemap.js and prerender-meta.js
// under bare `node`, so it must stay plain JavaScript. No JSX, no static imports
// of .jsx files, no TypeScript. The `load` thunks are never called by those
// scripts, so a dynamic import() of a .jsx file inside one is fine: Node parses
// the expression but never evaluates it.
//
// Every `load` resolves to a module shaped `{ default: Component }`, so the
// client can hand it straight to React.lazy and the SSR pass can read `.default`.

// With the .js extension: node scripts import this registry directly.
import { DOLMETSCH_PREIS, FESTPREIS, RATE_MAX, RATE_MIN, euro, preisText } from "../content/site.js";

export const SITE_URL = "https://muhamedbeck.com";

export const DEFAULT_ROBOTS =
  "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

export const DEFAULT_LOCALE = "de";

/**
 * A route entry.
 *
 * @typedef {object} RouteEntry
 * @property {string}  id        stable, locale-independent identifier
 * @property {string}  path      served path. No trailing slash, ever, except "/".
 *                               html_handling: "drop-trailing-slash" in wrangler.jsonc
 *                               means the served URL must equal the canonical.
 * @property {string}  locale    "de" | "en"
 * @property {string}  group     links a page to its twin in the other locale.
 *                               A group with a single member emits no hreflang.
 * @property {Function} load     () => Promise<{ default: Component }>
 * @property {boolean} [eager]   keep in the main client bundle instead of a lazy chunk
 * @property {object}  [props]   static props spread into the element
 * @property {string}  title
 * @property {string}  description
 * @property {string}  h1        asserted against the rendered markup at build time,
 *                               so a missing translation fails the build
 * @property {string}  [ogType]  defaults to "website"
 * @property {{ src: string, width: number, height: number }} [ogImage]
 *                               own preview image for shared links, instead of
 *                               /og-image.jpg; src is a path under public/.
 *                               check-i18n fails when the file is missing.
 * @property {string}  lastmod
 * @property {string}  changefreq
 * @property {string}  priority
 */

/* Preview image of the interpreter pages: the site-wide one shows the IT role,
   and these links are passed on mostly through WhatsApp. */
const DOLMETSCH_VORSCHAU = { src: "/bilder/dolmetscher-vorschau-v1.jpg", width: 1200, height: 630 };

/** @type {RouteEntry[]} */
export const ROUTES = [
  {
    id: "home.de",
    path: "/",
    locale: "de",
    group: "home",
    // Stays in the main client bundle so the landing page needs no extra round
    // trip. src/main.jsx must list this id in EAGER; check-i18n.js asserts it.
    eager: true,
    // Renders the profile photo, so this page gets the LCP preload and the
    // sitemap image entry.
    heroPreload: true,
    sitemapImage: true,
    load: () =>
      import("../components/pages/Startseite.jsx").then((m) => ({ default: m.Startseite })),
    title: "KI, Websites & Automatisierung aus Frankfurt | Muhamed Beck",
    description:
      `Freelancer in Frankfurt für KI-Agenten, Chatbots, Websites, Web-Apps, SEO/GEO und Automatisierung mit n8n. ${RATE_MIN} bis ${RATE_MAX} € pro Stunde. Antwort in 24 Stunden.`,
    h1: "KI-Agenten, Websites und Automatisierung für den Mittelstand",
    lastmod: "2026-12-18",
    changefreq: "weekly",
    priority: "1.0",
  },
  {
    id: "leistungen.hub",
    path: "/leistungen",
    locale: "de",
    group: "services",
    load: () => import("../components/pages/LeistungenHub.jsx"),
    title: "Leistungen: KI, Websites und Automatisierung",
    description:
      "KI-Agenten, Chatbots und Telefonassistenten, Websites, Relaunches und Web-Apps, SEO und GEO, n8n-Workflows. Mit Ablauf, Beispielen und Preisrahmen.",
    // Must match the headline in LeistungenHub.jsx; prerender-meta.js checks it.
    h1: "KI, Websites und Automatisierung",
    lastmod: "2026-12-16",
    changefreq: "monthly",
    priority: "0.9",
  },
  {
    id: "projekte.hub",
    path: "/projekte",
    locale: "de",
    group: "projects",
    load: () => import("../components/pages/ProjekteHub.jsx"),
    title: "Projekte und Fallstudien | Muhamed Beck",
    description:
      "Fallstudien: Website-Relaunch für MA-Flats, Buchungsplattform für Phoenix Parkservice, CRM-Plattform und Recruiting mit n8n, dazu zwei Abschlussarbeiten.",
    h1: "Projekte und Fallstudien",
    lastmod: "2026-12-18",
    changefreq: "monthly",
    priority: "0.7",
  },
  {
    id: "ueber-mich",
    path: "/ueber-mich",
    locale: "de",
    group: "about",
    load: () => import("../components/pages/UeberMich.jsx"),
    title: "Über mich: Muhamed Nur Beck, Frankfurt | Muhamed Beck",
    description:
      "AI Automation Manager und Full-Stack-Entwickler aus Frankfurt: Werdegang und Stationen bei TOPEOPLE, Phoenix Parkservice und INFOMOTION.",
    h1: "Muhamed Nur Beck",
    ogType: "profile",
    lastmod: "2026-11-19",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    id: "lebenslauf",
    path: "/lebenslauf",
    locale: "de",
    // Eigene Gruppe, kein Gegenstück in en oder ar: die Seite richtet sich an
    // Arbeitgeber im deutschsprachigen Raum, und ein hreflang-Verbund mit einer
    // Fassung, die es nicht gibt, wäre eine Behauptung statt einer Angabe.
    group: "cv",
    load: () => import("../components/pages/Lebenslauf.jsx"),
    title: "Lebenslauf: Muhamed Nur Beck, Frankfurt | Muhamed Beck",
    description:
      "Lebenslauf von Muhamed Nur Beck: AI Automation Manager in Frankfurt. Stationen, Ausbildung, Kenntnisse und Sprachen auf einer Seite, als PDF druckbar.",
    h1: "Muhamed Nur Beck",
    ogType: "profile",
    lastmod: "2026-12-14",
    changefreq: "monthly",
    priority: "0.7",
  },
  {
    id: "links",
    path: "/links",
    locale: "de",
    // Eigene Gruppe wie der Lebenslauf: Die Seite gibt es nur auf Deutsch, und
    // die Fußzeile zeigt den Link deshalb nur dort, wo die Gruppe eine Route hat.
    group: "links",
    load: () =>
      import("../components/pages/Profile.jsx").then((m) => ({ default: m.Profile })),
    title: "Profile und Portale | Muhamed Beck",
    description:
      "Die öffentlichen Profile von Muhamed Nur Beck an einer Stelle: LinkedIn, XING, GitHub, n8n Community, freelancermap, freelance.de, Malt und Upwork.",
    h1: "Profile und Portale",
    navLabel: "Alle Profile",
    lastmod: "2026-12-16",
    changefreq: "monthly",
    priority: "0.3",
  },
  {
    id: "kontakt",
    path: "/kontakt",
    locale: "de",
    group: "contact",
    load: () => import("../components/pages/Kontakt.jsx"),
    title: "Kostenlose Einschätzung | Muhamed Beck",
    description:
      `Kostenlose Einschätzung zu Automatisierung, KI oder Ihrer Website: Antwort per Mail in 24 Stunden mit den drei wichtigsten Punkten und einem Preisrahmen.`,
    h1: "Kostenlose Einschätzung",
    lastmod: "2026-11-19",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    id: "home.en",
    path: "/en",
    locale: "en",
    group: "home",
    heroPreload: true,
    load: () => import("../App.jsx"),
    title: "Muhamed Beck: AI, Websites & Automation, Frankfurt",
    description:
      "Freelance developer in Frankfurt, Germany: AI agents and chatbots, websites and web apps, SEO and GEO, automation with n8n. Reply within 24 hours.",
    h1: "Software that works for you",
    lastmod: "2026-12-16",
    changefreq: "weekly",
    priority: "1.0",
  },
  {
    id: "services.en",
    path: "/en/services",
    locale: "en",
    group: "services",
    load: () =>
      import("../components/pages/Services.jsx").then((m) => ({ default: m.Services })),
    title: "AI Automation & Web Development Services | Muhamed Beck",
    description:
      "AI workflow automation with n8n & Zapier, web development with React, Angular & Spring Boot, CRM integrations and technical SEO, from Frankfurt.",
    h1: "AI automation and web development",
    lastmod: "2026-10-29",
    changefreq: "monthly",
    priority: "0.9",
  },
  {
    id: "hire.en",
    path: "/en/hire",
    locale: "en",
    group: "contact",
    load: () =>
      import("../components/pages/HireMe.jsx").then((m) => ({ default: m.HireMe })),
    title: "Hire Muhamed Beck | AI Automation & Web Development",
    description:
      "Request AI automation, web development or CRM integration and get a personal reply within 24 hours from Muhamed Beck, freelance developer in Frankfurt.",
    h1: "Start a project",
    lastmod: "2026-11-07",
    changefreq: "monthly",
    priority: "0.9",
  },

  /* Arabic. Same scope as the English section, joined to the existing groups so
     hreflang stays symmetric by construction: adding these five made the German
     and English pages advertise them without touching a single existing entry.

     Latin slugs, like the English branch. Arabic ones would be percent-encoded
     in every href, mail and message, and stop being shareable. */
  {
    id: "home.ar",
    path: "/ar",
    locale: "ar",
    group: "home",
    load: () =>
      import("../components/pages/arabisch/ArabicHome.jsx").then((m) => ({
        default: m.ArabicHome,
      })),
    title: "محمد نور بيك | الذكاء الاصطناعي والمواقع والأتمتة في فرانكفورت",
    description:
      "مطوّر مستقل في فرانكفورت: وكلاء الذكاء الاصطناعي وروبوتات الدردشة، مواقع وتطبيقات ويب، تحسين الظهور في البحث، وأتمتة العمليات باستخدام n8n. الرد خلال 24 ساعة.",
    h1: "برمجيات تعمل من أجلك",
    lastmod: "2026-12-16",
    changefreq: "monthly",
    priority: "0.9",
  },
  {
    id: "services.ar",
    path: "/ar/services",
    locale: "ar",
    group: "services",
    load: () =>
      import("../components/pages/arabisch/ArabicServices.jsx").then((m) => ({
        default: m.ArabicServices,
      })),
    title: "الخدمات: أتمتة العمليات والذكاء الاصطناعي | محمد بيك",
    description:
      `أتمتة سير العمل باستخدام n8n، ووكلاء الذكاء الاصطناعي، وربط أنظمة CRM وATS، ومساعدون صوتيون، وتطوير برمجي متكامل. من ${RATE_MIN} إلى ${RATE_MAX} يورو في الساعة.`,
    h1: "الأتمتة والذكاء الاصطناعي والتطوير",
    lastmod: "2026-10-26",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    id: "hire.ar",
    path: "/ar/hire",
    locale: "ar",
    group: "contact",
    load: () =>
      import("../components/pages/arabisch/ArabicHire.jsx").then((m) => ({
        default: m.ArabicHire,
      })),
    title: "ابدأ مشروعًا مع محمد نور بيك | فرانكفورت وعن بُعد",
    description:
      "صف العملية التي تستهلك أكبر وقت لديك، وستحصل على تقييم صريح خلال 24 ساعة. الاستشارة الأولى مجانية، والعمل عن بُعد مع عملاء في أوروبا والمنطقة العربية.",
    h1: "ابدأ مشروعًا",
    lastmod: "2026-10-26",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    id: "project.llm.ar",
    path: "/ar/projects/llm-maven-plugin",
    locale: "ar",
    group: "project.llm",
    load: () => import("../components/pages/projekte/CaseStudyArRoute.jsx"),
    props: { path: "/ar/projects/llm-maven-plugin" },
    title: "أتمتة اختبارات الوحدة بنموذج لغوي | رسالة ماجستير",
    description:
      "مكوّن Maven إضافي يولّد اختبارات وحدة لمشاريع Spring Boot بنموذج لغوي: زيادة 33 بالمئة في التغطية مقيسة بـ JaCoCo، وكلفة 2,13 يورو بدل 566 يورو.",
    h1: "أتمتة اختبارات الوحدة بنموذج لغوي",
    ogType: "article",
    lastmod: "2026-11-19",
    changefreq: "monthly",
    priority: "0.7",
  },
  {
    id: "project.ar.ar",
    path: "/ar/projects/ar-data-visualization",
    locale: "ar",
    group: "project.ar",
    load: () => import("../components/pages/projekte/CaseStudyArRoute.jsx"),
    props: { path: "/ar/projects/ar-data-visualization" },
    title: "تقارير SAP في الواقع المعزز | رسالة بكالوريوس",
    description:
      "عرض تقارير SAP BusinessObjects في الواقع المعزز داخل المتصفح، مع استبيان شمل 81 مشاركًا في شركات ألمانية حول عوائق التبني. أكثر من 50 إطارًا في الثانية.",
    h1: "تصوير البيانات في الواقع المعزز",
    ogType: "article",
    lastmod: "2026-08-26",
    changefreq: "monthly",
    priority: "0.7",
  },
  {
    id: "projekt.llm",
    path: "/projekte/llm-unit-test-automatisierung",
    locale: "de",
    // Same group as the English case study, so the hreflang pair is derived
    // rather than declared. Both were English-only until now, which left the
    // hardest-sourced figures on this site off the pages that compete for
    // German search volume.
    group: "project.llm",
    load: () => import("../components/pages/projekte/CaseStudyRoute.jsx"),
    props: { path: "/projekte/llm-unit-test-automatisierung" },
    title: "Unit-Tests mit LLM erzeugen: Masterarbeit | Muhamed Beck",
    description:
      "Maven-Plugin, das Unit-Tests für Spring Boot mit einem LLM erzeugt: Testabdeckung von 9 auf 42 % laut JaCoCo, Kosten je Testsuite von 566 € auf 2,13 €.",
    h1: "Unit-Tests automatisch erzeugen mit einem LLM",
    navLabel: "Unit-Tests mit LLM",
    ogType: "article",
    lastmod: "2026-11-19",
    changefreq: "monthly",
    priority: "0.7",
  },
  {
    id: "projekt.ar",
    path: "/projekte/ar-datenvisualisierung",
    locale: "de",
    group: "project.ar",
    load: () => import("../components/pages/projekte/CaseStudyRoute.jsx"),
    props: { path: "/projekte/ar-datenvisualisierung" },
    title: "SAP-Berichte in Augmented Reality: Bachelorarbeit",
    description:
      "AR-Visualisierung von SAP-BusinessObjects-Berichten im Browser, mit einer Befragung von 81 Personen aus Unternehmen zu den Hürden der Einführung.",
    h1: "SAP-BusinessObjects-Berichte in Augmented Reality",
    navLabel: "SAP-Berichte in AR",
    ogType: "article",
    lastmod: "2026-10-29",
    changefreq: "monthly",
    priority: "0.7",
  },
  {
    id: "project.ar",
    path: "/en/projects/ar-data-visualization",
    locale: "en",
    group: "project.ar",
    load: () =>
      import("../components/pages/projekte/CaseStudyEnRoute.jsx").then((m) => ({
        default: () => m.default({ path: "/en/projects/ar-data-visualization" }),
      })),
    title: "AR Data Visualization with SAP BusinessObjects",
    description:
      "Case study on visualizing SAP BusinessObjects data in Augmented Reality: concept, architecture and implementation by Muhamed Beck.",
    h1: "AR data visualisation",
    ogType: "article",
    lastmod: "2026-10-26",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    id: "project.llm",
    path: "/en/projects/llm-maven-plugin",
    locale: "en",
    group: "project.llm",
    load: () =>
      import("../components/pages/projekte/CaseStudyEnRoute.jsx").then((m) => ({
        default: () => m.default({ path: "/en/projects/llm-maven-plugin" }),
      })),
    title: "LLM Unit Test Automation for Spring Boot | Muhamed Beck",
    description:
      "Master thesis project: a Maven plugin that uses Large Language Models to automatically generate unit tests for Java Spring Boot projects.",
    h1: "LLM unit test automation",
    ogType: "article",
    lastmod: "2026-11-19",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    id: "ratgeber.hub",
    path: "/ratgeber",
    locale: "de",
    group: "guides",
    load: () => import("../components/pages/ratgeber/RatgeberHub.jsx"),
    title: "Ratgeber: Automatisierung, KI und Websites | Muhamed Beck",
    description:
      "Was ein n8n Freelancer und eine Website kosten, n8n, Make und Zapier im Vergleich, Recruiting-Automatisierung und Relaunch. Mit Zahlen und Quellen.",
    h1: "Ratgeber zu Automatisierung, KI und Websites",
    lastmod: "2026-11-07",
    changefreq: "weekly",
    priority: "0.7",
  },
  {
    id: "ratgeber.kosten",
    path: "/ratgeber/n8n-freelancer-kosten",
    locale: "de",
    group: "ratgeber.kosten",
    load: () => import("../components/pages/ratgeber/RatgeberRoute.jsx"),
    props: { path: "/ratgeber/n8n-freelancer-kosten" },
    title: "Was kostet ein n8n Freelancer? Stundensätze 2026",
    description:
      "n8n Freelancer kosten 75 bis 147 € pro Stunde, der IT-Median im DACH-Raum liegt bei 95 €. Dazu Festpreis, Folgekosten und was für Österreich gilt.",
    h1: "Was kostet ein n8n Freelancer?",
    navLabel: "Was ein n8n Freelancer kostet",
    ogType: "article",
    lastmod: "2026-11-07",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    id: "ratgeber.n8n-kosten",
    path: "/ratgeber/n8n-kosten",
    locale: "de",
    group: "ratgeber.n8n-kosten",
    load: () => import("../components/pages/ratgeber/RatgeberRoute.jsx"),
    props: { path: "/ratgeber/n8n-kosten" },
    /* „n8n Kosten“ seit 17.11.2026 wörtlich in Titel, Überschrift und
       Navigation: Mit „Was kostet n8n?“ rankte für „n8n kosten“ (590 Suchen im
       Monat) nur der Freelancer-Ratgeber, auf Platz 48; diese Seite stand nicht
       in den ersten 96 Treffern (Seobility, 17.11.2026). */
    title: "n8n Kosten 2026: Preise für Cloud, Lizenz und Betrieb",
    description:
      "n8n Kosten 2026: Cloud ab 20 € im Monat, Community Edition kostenlos. Was Betrieb, KI und Umsetzung kosten, mit Beispielen aus echten Angeboten.",
    h1: "n8n Kosten und Preise: Lizenz, Betrieb und Umsetzung",
    navLabel: "n8n Kosten und Preise",
    ogType: "article",
    lastmod: "2026-11-17",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    id: "ratgeber.n8n-selbst-hosten",
    path: "/ratgeber/n8n-selbst-hosten",
    locale: "de",
    group: "ratgeber.n8n-selbst-hosten",
    load: () => import("../components/pages/ratgeber/RatgeberRoute.jsx"),
    props: { path: "/ratgeber/n8n-selbst-hosten" },
    title: "n8n selbst hosten: Docker, Server und Kosten 2026",
    description:
      "n8n selbst hosten mit Docker: welcher Server reicht, was er kostet, welche fünf Einstellungen wichtig sind und was sich mit n8n 2.0 geändert hat.",
    h1: "n8n selbst hosten: Installation mit Docker, Server und Kosten",
    navLabel: "n8n selbst hosten",
    ogType: "article",
    lastmod: "2026-11-07",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    id: "ratgeber.website-kosten",
    path: "/ratgeber/website-kosten",
    locale: "de",
    group: "ratgeber.website-kosten",
    load: () => import("../components/pages/ratgeber/RatgeberRoute.jsx"),
    props: { path: "/ratgeber/website-kosten" },
    title: "Was kostet eine Website 2026? Firmen-Website und Relaunch",
    description:
      "Firmen-Website beim Freelancer 800 bis 5.000 €, bei der Agentur 3.600 bis 18.000 €, Relaunch 8.000 bis 20.000 €, Buchungssystem ab 10.000 €. Mit Quellen.",
    h1: "Was kostet eine Website 2026?",
    navLabel: "Was eine Website kostet",
    ogType: "article",
    lastmod: "2026-11-07",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    id: "ratgeber.barrierefreie-website",
    path: "/ratgeber/barrierefreie-website",
    locale: "de",
    group: "ratgeber.barrierefreie-website",
    load: () => import("../components/pages/ratgeber/RatgeberRoute.jsx"),
    props: { path: "/ratgeber/barrierefreie-website" },
    title: "Barrierefreie Website nach BFSG: Pflicht, Ausnahmen, Test",
    description:
      "Wer seit dem 28. Juni 2025 eine barrierefreie Website braucht, welche Ausnahmen gelten, was § 38 BFSG regelt und wie Sie Ihre Seite selbst testen.",
    h1: "Barrierefreie Website: Was das BFSG verlangt",
    navLabel: "Barrierefreie Website (BFSG)",
    ogType: "article",
    lastmod: "2026-10-29",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    id: "ratgeber.vergleich",
    path: "/ratgeber/n8n-vs-make-vs-zapier",
    locale: "de",
    group: "ratgeber.vergleich",
    load: () => import("../components/pages/ratgeber/RatgeberRoute.jsx"),
    props: { path: "/ratgeber/n8n-vs-make-vs-zapier" },
    title: "n8n, Make und Zapier im Vergleich 2026",
    description:
      "Der wichtigste Unterschied ist die Abrechnung: n8n zählt Workflow-Ausführungen, Make jede Operation. Dazu DSGVO, Self-Hosting und die Toolwahl.",
    h1: "n8n, Make und Zapier im Vergleich",
    navLabel: "n8n, Make und Zapier",
    ogType: "article",
    lastmod: "2026-10-29",
    changefreq: "monthly",
    priority: "0.7",
  },
  {
    id: "ratgeber.recruiting",
    path: "/ratgeber/recruiting-mit-n8n-automatisieren",
    locale: "de",
    group: "ratgeber.recruiting",
    load: () => import("../components/pages/ratgeber/RatgeberRoute.jsx"),
    props: { path: "/ratgeber/recruiting-mit-n8n-automatisieren" },
    title: "Recruiting mit n8n automatisieren: Anleitung 2026",
    description:
      "Welche Recruiting-Schritte sich automatisieren lassen, womit man anfängt, wie ATS und CRM angebunden werden und was die DSGVO verlangt.",
    h1: "Recruiting mit n8n automatisieren",
    navLabel: "Recruiting mit n8n",
    ogType: "article",
    lastmod: "2026-10-29",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    id: "ratgeber.aiact",
    path: "/ratgeber/ki-recruiting-ai-act",
    locale: "de",
    group: "ratgeber.aiact",
    load: () => import("../components/pages/ratgeber/RatgeberRoute.jsx"),
    props: { path: "/ratgeber/ki-recruiting-ai-act" },
    title: "AI Act und KI im Recruiting: Was 2026 schon gilt",
    description:
      "Die Hochrisiko-Pflichten für Recruiting-KI gelten erst ab Dezember 2027. Emotionserkennung im Bewerbungsgespräch ist dagegen seit Februar 2025 verboten.",
    h1: "KI im Recruiting und der AI Act",
    navLabel: "KI-Recruiting und AI Act",
    ogType: "article",
    lastmod: "2026-10-29",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    id: "ratgeber.voiceai",
    path: "/ratgeber/ki-telefonagent-kosten-recht",
    locale: "de",
    group: "ratgeber.voiceai",
    load: () => import("../components/pages/ratgeber/RatgeberRoute.jsx"),
    props: { path: "/ratgeber/ki-telefonagent-kosten-recht" },
    title: "KI-Telefonagent: Kosten, DSGVO und Strafrecht 2026",
    description:
      "Was ein KI-Telefonagent je Minute kostet, welche Anbieter in der EU verarbeiten und warum das Mitschneiden ohne Einwilligung in Deutschland strafbar ist.",
    h1: "KI-Telefonagenten: Kosten und Rechtslage",
    navLabel: "KI-Telefonagenten",
    ogType: "article",
    lastmod: "2026-10-29",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    id: "ratgeber.website-relaunch",
    path: "/ratgeber/website-relaunch",
    locale: "de",
    group: "ratgeber.website-relaunch",
    load: () => import("../components/pages/ratgeber/RatgeberRoute.jsx"),
    props: { path: "/ratgeber/website-relaunch" },
    title: "Website-Relaunch ohne Ranking-Verlust: Anleitung 2026",
    description:
      "Warum Relaunches Sichtbarkeit kosten und wie man es verhindert: alte Adressen erfassen, 301-Weiterleitungen, Sitemap, Search Console, Messung.",
    h1: "Website-Relaunch ohne Ranking-Verlust",
    navLabel: "Relaunch ohne Ranking-Verlust",
    ogType: "article",
    lastmod: "2026-11-07",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    id: "leistung.web",
    path: "/leistungen/webentwicklung",
    locale: "de",
    group: "leistung.web",
    load: () => import("../components/pages/leistungen/LeistungRoute.jsx"),
    props: { path: "/leistungen/webentwicklung" },
    // "Website erstellen lassen" is how buyers search; "Webentwicklung" is how
    // developers describe it. The path stays, it is indexed.
    // "Festpreis" since 07.11.2026: it is what sets the offer apart, and
    // "website erstellen lassen festpreis" is searched 140 times a month.
    title: "Website erstellen lassen zum Festpreis: Webdesign Frankfurt",
    description: `Homepage oder Firmen-Website zum Festpreis ab ${euro(FESTPREIS.website)}, Relaunch ab ${euro(FESTPREIS.relaunch)}: schnell, auffindbar, ohne Baukasten. Frankfurt und remote.`,
    h1: "Homepage und Firmen-Website erstellen lassen",
    navLabel: "Website erstellen lassen",
    lastmod: "2026-12-17",
    changefreq: "monthly",
    priority: "0.9",
  },
  {
    id: "leistung.web-update",
    path: "/leistungen/website-ueberarbeiten",
    locale: "de",
    group: "leistung.web-update",
    load: () => import("../components/pages/leistungen/LeistungRoute.jsx"),
    props: { path: "/leistungen/website-ueberarbeiten" },
    title: "Website überarbeiten & modernisieren lassen | Muhamed Beck",
    description: `Bestehende Website überarbeiten lassen ab ${euro(FESTPREIS.update)}: modernes Design, schnellere Ladezeit, gut lesbar auf dem Telefon, aktuelle Inhalte.`,
    h1: "Website überarbeiten und modernisieren lassen",
    navLabel: "Website überarbeiten",
    lastmod: "2026-10-29",
    changefreq: "monthly",
    priority: "0.9",
  },
  {
    id: "leistung.web-app",
    path: "/leistungen/web-app-entwicklung",
    locale: "de",
    group: "leistung.web-app",
    load: () => import("../components/pages/leistungen/LeistungRoute.jsx"),
    props: { path: "/leistungen/web-app-entwicklung" },
    title: "Web-App & Buchungssystem entwickeln lassen",
    description: `Buchungssysteme, Kundenportale und interne Software ab ${euro(FESTPREIS.webApp)}: Spring Boot, Angular oder React, mit Rollen, Schnittstellen und eigenem Quellcode.`,
    h1: "Web-App und Buchungssystem entwickeln lassen",
    navLabel: "Web-App-Entwicklung",
    lastmod: "2026-11-19",
    changefreq: "monthly",
    priority: "0.9",
  },
  {
    id: "leistung.n8n",
    path: "/leistungen/n8n-automatisierung",
    locale: "de",
    group: "leistung.n8n",
    load: () => import("../components/pages/leistungen/LeistungRoute.jsx"),
    props: { path: "/leistungen/n8n-automatisierung" },
    title: "n8n Freelancer: Experte und Spezialist für Automatisierung",
    description:
      `n8n Freelancer aus Frankfurt für Deutschland, Österreich und die Schweiz: Workflows, API- und CRM-Anbindung, KI-Schritte. ${RATE_MIN} bis ${RATE_MAX} € pro Stunde.`,
    h1: "n8n Freelancer und Experte für Workflow-Automatisierung",
    navLabel: "n8n-Automatisierung",
    lastmod: "2026-12-14",
    changefreq: "monthly",
    priority: "0.9",
  },
  {
    id: "leistung.n8n-at",
    path: "/leistungen/n8n-automatisierung-oesterreich",
    locale: "de",
    // The one regional page besides Frankfurt; see the note in leistungen.de.js.
    group: "leistung.n8n-at",
    load: () => import("../components/pages/leistungen/LeistungRoute.jsx"),
    props: { path: "/leistungen/n8n-automatisierung-oesterreich" },
    // "Beratung" since 26.10.2026: Search Console showed "n8n beratung/berater
    // österreich/wien" with some 127 impressions, and the word was nowhere on the page.
    title: "n8n Freelancer & Beratung für Wien und Österreich",
    description:
      "n8n Beratung und Umsetzung für Unternehmen in Wien und Österreich: Workflow-Automatisierung remote, Rechnung in Euro mit Reverse Charge.",
    h1: "n8n Freelancer und Beratung für Wien und Österreich",
    navLabel: "n8n für Österreich",
    lastmod: "2026-11-19",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    id: "leistung.ki-frankfurt",
    path: "/leistungen/ki-automatisierung-frankfurt",
    locale: "de",
    group: "leistung.ki-frankfurt",
    load: () => import("../components/pages/leistungen/LeistungRoute.jsx"),
    props: { path: "/leistungen/ki-automatisierung-frankfurt" },
    title: "KI-Automatisierung in Frankfurt | Muhamed Beck",
    description:
      "KI- und Prozessautomatisierung für Unternehmen in Frankfurt und Rhein-Main: LLM-Lösungen, RAG und Voice-AI, DSGVO-konform. Auch remote.",
    h1: "KI-Automatisierung für Unternehmen in Frankfurt",
    navLabel: "KI-Automatisierung Frankfurt",
    lastmod: "2026-11-07",
    changefreq: "monthly",
    priority: "0.9",
  },
  {
    id: "leistung.ki-beratung",
    path: "/leistungen/ki-beratung",
    locale: "de",
    group: "leistung.ki-beratung",
    load: () => import("../components/pages/leistungen/LeistungRoute.jsx"),
    props: { path: "/leistungen/ki-beratung" },
    title: "KI-Beratung für Unternehmen und Mittelstand | Muhamed Beck",
    description: `KI-Beratung ohne Folien: wo KI sich lohnt, was sie kostet, Datenschutz und AI Act, und der erste Anwendungsfall als Pilot zum Festpreis von ${euro(FESTPREIS.pilot)}.`,
    h1: "KI-Beratung für Unternehmen: vom ersten Anwendungsfall zum laufenden Pilot",
    navLabel: "KI-Beratung",
    lastmod: "2026-12-16",
    changefreq: "monthly",
    priority: "0.9",
  },
  {
    id: "leistung.hubspot",
    path: "/leistungen/hubspot-integration",
    locale: "de",
    group: "leistung.hubspot",
    load: () => import("../components/pages/leistungen/LeistungRoute.jsx"),
    props: { path: "/leistungen/hubspot-integration" },
    title: "HubSpot Integration & CRM-Automatisierung | Muhamed Beck",
    description:
      "HubSpot und CRM-Integrationen vom Freelancer: REST-APIs, Webhooks, OAuth2 und Datenabgleich zwischen ATS, CRM und internen Tools.",
    h1: "HubSpot Integration und CRM-Automatisierung",
    navLabel: "HubSpot-Integration",
    lastmod: "2026-11-19",
    changefreq: "monthly",
    priority: "0.9",
  },
  {
    id: "leistung.recruiting",
    path: "/leistungen/recruiting-automatisierung",
    locale: "de",
    group: "leistung.recruiting",
    load: () => import("../components/pages/leistungen/LeistungRoute.jsx"),
    props: { path: "/leistungen/recruiting-automatisierung" },
    title: "Recruiting-Automatisierung mit n8n | Muhamed Beck",
    description:
      "Bewerbungseingang, Vorqualifizierung per KI-Anruf, Vorstellung und Absagen automatisieren: n8n mit RecruitCRM, Personio und HubSpot.",
    h1: "Recruiting-Automatisierung mit n8n und ATS-Anbindung",
    navLabel: "Recruiting-Automatisierung",
    lastmod: "2026-11-19",
    changefreq: "monthly",
    priority: "0.9",
  },
  {
    id: "leistung.voice-ai",
    path: "/leistungen/voice-ai-agenten",
    locale: "de",
    group: "leistung.voice-ai",
    load: () => import("../components/pages/leistungen/LeistungRoute.jsx"),
    props: { path: "/leistungen/voice-ai-agenten" },
    title: "KI-Telefonassistent und Voice-AI-Agenten | Muhamed Beck",
    description:
      "KI-Telefonassistent für Unternehmen: Voice-AI mit Twilio, Speech-to-Text und Text-to-Speech, CRM-Anbindung und Transparenzhinweis nach EU AI Act.",
    h1: "KI-Telefonassistent und Voice-AI-Agenten für Unternehmen",
    navLabel: "KI-Telefonassistent",
    lastmod: "2026-12-16",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    id: "leistung.ki-agenten",
    path: "/leistungen/ki-agenten-entwicklung",
    locale: "de",
    group: "leistung.ki-agenten",
    load: () => import("../components/pages/leistungen/LeistungRoute.jsx"),
    props: { path: "/leistungen/ki-agenten-entwicklung" },
    title: "KI-Agenten entwickeln lassen | Muhamed Beck",
    description:
      "KI-Agenten mit klaren Werkzeugrechten, Freigabeschritten und Protokollierung. Mit ehrlicher Einordnung, wann ein normaler Workflow die bessere Lösung ist.",
    h1: "KI-Agenten entwickeln lassen",
    navLabel: "KI-Agenten entwickeln",
    lastmod: "2026-12-16",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    id: "leistung.chatbot",
    path: "/leistungen/chatbot-entwicklung",
    locale: "de",
    group: "leistung.chatbot",
    load: () => import("../components/pages/leistungen/LeistungRoute.jsx"),
    props: { path: "/leistungen/chatbot-entwicklung" },
    title: "KI-Chatbot entwickeln lassen zum Festpreis | Muhamed Beck",
    description: `KI-Chatbot für Website und Team ab ${euro(FESTPREIS.chatbot)}: antwortet nur aus Ihren Inhalten, nennt die Quelle und übergibt an einen Menschen. Mit Test vor dem Start.`,
    h1: "KI-Chatbot entwickeln lassen, für Website und Team",
    navLabel: "KI-Chatbot entwickeln",
    lastmod: "2026-12-17",
    changefreq: "monthly",
    priority: "0.9",
  },
  {
    id: "leistung.geo-seo",
    path: "/leistungen/geo-seo-optimierung",
    locale: "de",
    group: "leistung.geo-seo",
    load: () => import("../components/pages/leistungen/LeistungRoute.jsx"),
    props: { path: "/leistungen/geo-seo-optimierung" },
    title: "Generative Engine Optimization (GEO) und SEO",
    description:
      "GEO für Unternehmen: damit ChatGPT, Perplexity und Google Ihre Firma in KI-Antworten nennen. Technik, zitierfähige Inhalte, Messung vorher und nachher.",
    h1: "Generative Engine Optimization (GEO): in Google und KI-Antworten gefunden werden",
    navLabel: "GEO & SEO",
    lastmod: "2026-12-17",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    id: "leistung.linkedin",
    path: "/leistungen/linkedin-automatisierung",
    locale: "de",
    group: "leistung.linkedin",
    load: () => import("../components/pages/leistungen/LeistungRoute.jsx"),
    props: { path: "/leistungen/linkedin-automatisierung" },
    title: "LinkedIn-Automatisierung für Unternehmen | Muhamed Beck",
    description:
      "Mehrere LinkedIn-Profile mit eigener Persona, geplanten Themen und gekennzeichneten KI-Beiträgen. Aufbau, Probelauf mit Freigabe, Bericht je Lauf.",
    h1: "LinkedIn-Automatisierung für Unternehmen und Teams",
    navLabel: "LinkedIn-Automatisierung",
    lastmod: "2026-11-19",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    id: "projekt.maflats",
    path: "/projekte/maflats",
    locale: "de",
    group: "projekt.maflats",
    load: () => import("../components/pages/projekte/CaseStudyRoute.jsx"),
    props: { path: "/projekte/maflats" },
    title: "Website-Relaunch für MA-Flats: maflats.de | Muhamed Beck",
    description:
      "Neubau von maflats.de als statische Seite: elf Städte, vier Sprachen, keine eigene JavaScript-Datei und 1,35 Sekunden LCP unter Slow 4G.",
    h1: "Website-Relaunch für MA-Flats",
    navLabel: "MA-Flats Website",
    ogType: "article",
    lastmod: "2026-12-17",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    id: "projekt.recruiting",
    path: "/projekte/recruiting-automatisierung",
    locale: "de",
    group: "projekt.recruiting",
    load: () => import("../components/pages/projekte/CaseStudyRoute.jsx"),
    props: { path: "/projekte/recruiting-automatisierung" },
    // Distinct from the service page, which owns "Recruiting-Automatisierung".
    title: "Fallstudie: KI-Vorqualifizierung im Recruiting mit n8n",
    description:
      "Wie n8n und GPT bei der TOPEOPLE Group neue Bewerber anrufen, auswerten und vorstellen: rund 1.900 KI-Anrufe und 300 Vorstellungen im Monat.",
    h1: "Recruiting-Automatisierung mit n8n und KI-Telefonie",
    navLabel: "Recruiting-Automatisierung",
    ogType: "article",
    lastmod: "2026-12-18",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    id: "projekt.crm-plattform",
    path: "/projekte/crm-plattform-personalberatung",
    locale: "de",
    group: "projekt.crm-plattform",
    load: () => import("../components/pages/projekte/CaseStudyRoute.jsx"),
    props: { path: "/projekte/crm-plattform-personalberatung" },
    title: "Fallstudie: Eigene CRM-Plattform statt HubSpot",
    description:
      "Web-App einer Personalberatung für Vertrieb, Account Management und Recruiting: 54 Nutzer, HubSpot und RecruitCRM abgelöst, 10.000 Anrufe im Monat.",
    h1: "Eigene CRM-Plattform für eine Personalberatung",
    navLabel: "CRM-Plattform",
    ogType: "article",
    lastmod: "2026-12-18",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    id: "projekt.phoenix",
    path: "/projekte/phoenix-parkservice",
    locale: "de",
    group: "projekt.phoenix",
    load: () => import("../components/pages/projekte/CaseStudyRoute.jsx"),
    props: { path: "/projekte/phoenix-parkservice" },
    title: "Phoenix Parkservice: Buchungsplattform und KI-SEO",
    description:
      "Buchungs- und Verwaltungssoftware mit Spring Boot und Angular, dazu KI-SEO mit n8n: 35 % mehr organischer Traffic in drei Monaten.",
    h1: "Buchungsplattform und KI-SEO für Phoenix Parkservice",
    navLabel: "Phoenix Parkservice",
    ogType: "article",
    lastmod: "2026-10-29",
    changefreq: "monthly",
    priority: "0.8",
  },
  // Dolmetscher-Seite: dieselbe Seite in drei Sprachen, in keinem Menü.
  {
    id: "dolmetscher.de",
    path: "/dolmetscher-arabisch-frankfurt",
    locale: "de",
    group: "dolmetscher",
    load: () => import("../components/pages/dolmetscher/DolmetscherRoute.jsx"),
    title: "Dolmetscher Arabisch Deutsch in Frankfurt | Muhamed Beck",
    description: `Dolmetscher und Übersetzer für Arabisch, Deutsch und Englisch in Frankfurt und Rhein-Main: vor Ort, per Video und Telefon, ab ${preisText(DOLMETSCH_PREIS.vorOrtStunde, "de")} je Stunde.`,
    h1: "Dolmetscher und Übersetzer für Arabisch und Deutsch in Frankfurt",
    ogImage: DOLMETSCH_VORSCHAU,
    lastmod: "2026-12-14",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    id: "dolmetscher.en",
    path: "/en/arabic-interpreter-frankfurt",
    locale: "en",
    group: "dolmetscher",
    load: () => import("../components/pages/dolmetscher/DolmetscherEnRoute.jsx"),
    title: "Arabic Interpreter in Frankfurt | Muhamed Nur Beck",
    description: `Arabic interpreter and translator for German and English in Frankfurt and the Rhine-Main area: on site, by video and phone, from ${preisText(DOLMETSCH_PREIS.vorOrtStunde, "en")} per hour.`,
    h1: "Arabic interpreter and translator in Frankfurt",
    ogImage: DOLMETSCH_VORSCHAU,
    lastmod: "2026-12-14",
    changefreq: "monthly",
    priority: "0.8",
  },
  /* Rückübersetzung:
   *   title        Dolmetscher Arabisch Deutsch in Frankfurt | Muhamed Nur Beck
   *   description  Dolmetscher und Übersetzer für Arabisch, Deutsch und Englisch
   *                in Frankfurt und im Rhein-Main-Gebiet: vor Ort, per Video und
   *                Telefon, ab 70 Euro je Stunde.
   *   h1           Dolmetscher und Übersetzer (mündlich und schriftlich) zwischen
   *                Arabisch und Deutsch in Frankfurt */
  {
    id: "dolmetscher.ar",
    path: "/ar/arabic-interpreter-frankfurt",
    locale: "ar",
    group: "dolmetscher",
    load: () => import("../components/pages/dolmetscher/DolmetscherArRoute.jsx"),
    title: "مترجم فوري عربي ألماني في فرانكفورت | محمد نور بيك",
    description: `مترجم شفوي وتحريري للعربية والألمانية والإنجليزية في فرانكفورت ومنطقة الراين-ماين: حضوريًا أو عبر الفيديو والهاتف، ابتداءً من ${preisText(DOLMETSCH_PREIS.vorOrtStunde, "ar")} للساعة.`,
    h1: "مترجم شفوي وتحريري بين العربية والألمانية في فرانكفورت",
    ogImage: DOLMETSCH_VORSCHAU,
    lastmod: "2026-12-14",
    changefreq: "monthly",
    priority: "0.8",
  },
  /* Ratgeber zu den Kosten, nur auf Deutsch, im Rahmen der Dolmetscher-Seite
     und in keinem Menü. Eigene Gruppe unter `dolmetscher.`, damit die
     Wortsperre ihn prüft, check-live aber kein Formular auf ihm erwartet.
     Im Titel die Suchbegriffe „dolmetscher kosten“ und „pro stunde“. */
  {
    id: "dolmetscher.kosten",
    path: "/dolmetscher-arabisch-frankfurt/kosten",
    locale: "de",
    group: "dolmetscher.kosten",
    load: () => import("../components/pages/dolmetscher/DolmetscherKostenRoute.jsx"),
    props: { path: "/dolmetscher-arabisch-frankfurt/kosten" },
    title: "Dolmetscher Kosten pro Stunde 2026: Preise für Arabisch",
    description:
      "Dolmetscher kosten laut einem Vermittlungsportal für Frankfurt oft 70 bis 120 € pro Stunde, Gerichte zahlen nach JVEG 93 €. Dazu Notar, Video, Anfahrt.",
    h1: "Was kostet ein Dolmetscher für Arabisch?",
    ogType: "article",
    ogImage: DOLMETSCH_VORSCHAU,
    lastmod: "2026-11-17",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    id: "impressum",
    path: "/impressum",
    locale: "de",
    group: "impressum",
    load: () =>
      import("../components/pages/Impressum.jsx").then((m) => ({ default: m.Impressum })),
    title: "Impressum | Muhamed Beck",
    description:
      "Impressum von Muhamed Nur Beck, AI Automation & Full-Stack Developer aus Frankfurt am Main. Angaben gemäß § 5 DDG.",
    h1: "Impressum",
    lastmod: "2026-10-26",
    changefreq: "yearly",
    priority: "0.3",
  },
  {
    id: "datenschutz",
    path: "/datenschutz",
    locale: "de",
    group: "datenschutz",
    load: () =>
      import("../components/pages/Datenschutz.jsx").then((m) => ({
        default: m.Datenschutz,
      })),
    title: "Datenschutzerklärung | Muhamed Beck",
    description:
      "Datenschutzerklärung für muhamedbeck.com: Informationen zur Verarbeitung personenbezogener Daten nach DSGVO.",
    h1: "Datenschutzerklärung",
    lastmod: "2026-12-17",
    changefreq: "yearly",
    priority: "0.3",
  },
  {
    id: "widerrufsbelehrung",
    path: "/widerrufsbelehrung",
    locale: "de",
    group: "widerrufsbelehrung",
    load: () =>
      import("../components/pages/Widerrufsbelehrung.jsx").then((m) => ({
        default: m.Widerrufsbelehrung,
      })),
    title: "Widerrufsbelehrung | Muhamed Beck",
    description:
      "Widerrufsbelehrung für Verbraucher zu den Dolmetsch- und Übersetzungsleistungen von Muhamed Nur Beck, mit Muster-Widerrufsformular.",
    h1: "Widerrufsbelehrung",
    lastmod: "2026-11-17",
    changefreq: "yearly",
    priority: "0.3",
  },
];

// Deliberately has no `path`: usePageMeta then falls back to the pathname the
// visitor actually requested, so the 404 is self-canonical instead of claiming
// to be some fixed URL. RENDER_PATH is only the location StaticRouter is given
// to make the "*" route match at build time.
export const NOT_FOUND_META = {
  id: "not-found",
  locale: DEFAULT_LOCALE,
  group: "not-found",
  title: "Seite nicht gefunden (404) | Muhamed Beck",
  description: "Diese Seite gibt es nicht. Weiter zur Startseite, zu den Leistungen oder zum Ratgeber von muhamedbeck.com.",
  h1: "404",
  robots: "noindex, follow",
};

export const NOT_FOUND_RENDER_PATH = "/__not-found__";

const BY_PATH = new Map(ROUTES.map((route) => [route.path, route]));

/** Route entry for a path, or undefined. Use this at runtime. */
export function findRoute(path) {
  return BY_PATH.get(path);
}

/**
 * Route entry for a path. Throws on an unknown path.
 * Build scripts rely on this: a page without metadata should fail the build
 * rather than ship with the homepage's tags.
 */
export function getRouteMeta(path) {
  const meta = BY_PATH.get(path);
  if (!meta) {
    throw new Error(`No route registered for "${path}"`);
  }
  return meta;
}

/**
 * Every entry sharing this entry's `group`, i.e. the same page in each locale.
 *
 * Derived rather than stored on purpose. A hand-maintained `alternates` field
 * invites the classic bug where the German page points at the English one but
 * not the reverse; deriving from a shared key makes the relation symmetric by
 * construction.
 *
 * Returns [] for a group with a single member: a one-element hreflang cluster
 * is noise that search engines ignore.
 */
/**
 * Where each locale keeps its sections.
 *
 * The three components that needed this each carried their own
 * `locale === "de" ? ... : ...`, which silently handed the English path to any
 * third locale: the logo linked Arabic pages to /en, the hero's two buttons
 * sent Arabic visitors to the English services and hire pages, and the footer
 * quietly rendered empty columns. None of those fail loudly.
 *
 * A table keyed by locale cannot do that: a missing locale is `undefined` and
 * shows up the first time anyone looks, rather than pointing at the wrong
 * language.
 */
/* Optional short label for navigation and the footer sitemap.
 *
 * The footer used route.h1, which is a page headline and reads as one: at
 * 390px the labels ran to 58 characters and every one of them wrapped to two
 * lines, so the German footer stood 1245px tall on a phone. A headline answers
 * "what is this page about"; a nav label answers "where does this go". They are
 * different jobs and only sometimes the same words.
 *
 * Optional on purpose. A route without one falls back to its h1, which is right
 * for the short ones. */
export const SECTIONS = {
  de: { home: "/", services: "/leistungen", contact: "/kontakt", projects: "/projekte" },
  en: { home: "/en", services: "/en/services", contact: "/en/hire", projects: "/en/projects" },
  ar: { home: "/ar", services: "/ar/services", contact: "/ar/hire", projects: "/ar/projects" },
};

/** Section paths for a locale, falling back to the default rather than to a
 *  foreign language. */
export const sectionsFor = (locale) => SECTIONS[locale] ?? SECTIONS.de;

export function getAlternates(entry) {
  const peers = ROUTES.filter((route) => route.group === entry.group);
  return peers.length < 2 ? [] : peers;
}

/**
 * Landing page for a locale. The language switcher falls back to this when the
 * current page has no counterpart in the target locale, which is the common
 * case: the German service pages and articles are deliberately not translated.
 */
export function getHome(locale) {
  return ROUTES.find((route) => route.group === "home" && route.locale === locale);
}

/** The entry of a group in one locale, or undefined when that locale has none. */
export function getGroupRoute(group, locale) {
  return ROUTES.find((route) => route.group === group && route.locale === locale);
}
