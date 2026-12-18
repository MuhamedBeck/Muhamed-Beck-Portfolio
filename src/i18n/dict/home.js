// Homepage hero.
//
// Three fields stand side by side since 16.12.2026: AI development, websites
// and automation. tests/startseite-texte.test.js keeps the label, the intro,
// the search title and the footer line in step, in all three languages.
//
// Numbers come from the systems themselves (n8n, the ATS and the app
// repository, read 28.10.2026), cleared by the owner, and must not be
// embellished. They replaced "80 %" and "90 %", which had no measurement
// behind them. TOPEOPLE Group GmbH is the employer, never a client.

// With the .js extension: check-i18n imports this file under bare node.
import { ANFRAGE_KNOPF, FESTPREIS, RATE_MAX, RATE_MIN, euro } from "../../content/site.js";

const de = {
  label: "Freelancer in Frankfurt am Main",
  h1: "KI-Agenten, Websites und Automatisierung für den Mittelstand",
  portraitAlt: "Muhamed Nur Beck, AI Automation Manager aus Frankfurt am Main",
  ctaPrimary: ANFRAGE_KNOPF,
  // No count: it said "neun" and would have been wrong with the next page.
  ctaSecondary: "Alle Leistungen ansehen",
  ctaSchreiben: "Oder direkt schreiben",
  intro:
    "Ich bin Muhamed Nur Beck, AI Automation Manager und Full-Stack-Entwickler in Frankfurt am Main. Ich entwickle KI-Agenten und Chatbots, baue Websites und Web-Apps, die schnell laden und gefunden werden, und automatisiere Abläufe mit n8n, angebunden an CRM und bestehende Software.",
  servicesHeading: "Was Sie beauftragen können",
  preisZeile: `${RATE_MIN} bis ${RATE_MAX}\u00A0€ pro Stunde, Websites zum Festpreis ab ${euro(FESTPREIS.website)}, Überarbeitungen ab ${euro(FESTPREIS.update)}.`,
  stats: [
    { value: "1.900", label: "KI-Anrufe im Monat bei meinem Arbeitgeber, automatisch ausgewertet" },
    { value: "54", label: "Nutzer der Plattform meines Arbeitgebers, deren Entwicklung ich leite" },
  ],
  // Eine Zeile direkt unter den Zahlen (Home, kompakt). Beide Zahlen stammen
  // vom Arbeitgeber; der frühere Satz zu Phoenix Parkservice gehörte zu einer
  // Zahl, die hier nicht mehr steht.
  statsNote:
    "Werte aus laufenden Systemen meines Arbeitgebers TOPEOPLE Group GmbH, Stand Oktober 2026.",
  socials: {
    linkedin: "Muhamed Nur Beck auf LinkedIn",
    github: "Muhamed Nur Beck auf GitHub",
    email: "E-Mail an Muhamed Nur Beck",
  },
};

const en = {
  label: "AI development, websites and automation",
  h1: "Software that works for you",
  portraitAlt: "Muhamed Nur Beck, AI Automation Manager based in Frankfurt, Germany",
  ctaPrimary: "Start a project",
  ctaSecondary: "All services in detail",
  ctaSchreiben: "Or just write",
  intro:
    "I'm Muhamed Nur Beck, AI Automation Manager and full-stack developer in Frankfurt, Germany. I develop AI agents and chatbots, build websites and web apps that load fast and get found, and automate workflows with n8n, connected to your CRM and existing software.",
  servicesHeading: "What you can commission",
  preisZeile: `${RATE_MIN} to ${RATE_MAX}\u00A0€ per hour by agreement. Every service with process, examples and price range.`,
  stats: [
    { value: "1,900", label: "AI phone calls a month at my employer, evaluated automatically" },
    { value: "54", label: "users on my employer's platform, whose development I lead" },
  ],
  statsNote:
    "All figures come from systems running in production, not from demos, as of October 2026. TOPEOPLE Group GmbH is my employer.",
  socials: {
    linkedin: "Muhamed Nur Beck on LinkedIn",
    github: "Muhamed Nur Beck on GitHub",
    email: "Email Muhamed Nur Beck",
  },
};

/* Arabisch. Zielgruppe sind arabischsprachige Entscheider in Europa ebenso wie
 * im Golfraum, deshalb bleibt Frankfurt als Herkunft stehen und Fernarbeit ist
 * ausdrücklich genannt. Ziffern westlich (0-9), nicht ostarabisch: im
 * geschäftlichen Gebrauch beider Regionen der Normalfall, und die Preise der
 * Seite sind in Euro.
 *
 * Der Name steht arabisch mit der lateinischen Schreibweise in Klammern. Beides
 * hat einen Grund: arabische Leser sollen ihn lesen können, und die lateinische
 * Form ist die, unter der er auffindbar ist und die in site.js sowie in jedem
 * externen Profil steht.
 *
 * Rückübersetzung:
 *   label       KI-Entwicklung, Websites und Automatisierung
 *   h1          KI-Agenten, Websites und Automatisierung für den Mittelstand
 *   intro       Ich bin Muhamed Nur Beck, AI Automation Manager und Full-Stack-
 *               Entwickler in Frankfurt, Deutschland. Ich entwickle KI-Agenten
 *               und Chatbots, baue Websites und Web-Apps, die schnell laden und
 *               leicht zu finden sind, und automatisiere Abläufe mit n8n,
 *               angebunden an Ihr CRM und Ihre bestehende Software.
 *   portraitAlt Muhamed Nur Beck, AI Automation Manager in Frankfurt
 *   ctaPrimary  Ein Projekt starten
 *   ctaSecondary Leistungen ansehen
 *   stats       1.900 KI-Anrufe im Monat bei meinem Arbeitgeber, automatisch
 *               ausgewertet · 54 Nutzer der Plattform meines Arbeitgebers, deren
 *               Entwicklung ich leite
 *   statsNote   Alle Zahlen stammen aus produktiv laufenden Systemen, nicht aus
 *               Demos, nach dem Stand von Oktober 2026. TOPEOPLE Group GmbH ist
 *               mein Arbeitgeber.
 *   socials     Muhamed Nur Beck auf LinkedIn / auf GitHub / E-Mail an ihn */
const ar = {
  label: "تطوير الذكاء الاصطناعي والمواقع والأتمتة",
  h1: "برمجيات تعمل من أجلك",
  portraitAlt: "محمد نور بيك، مدير أتمتة الذكاء الاصطناعي في فرانكفورت بألمانيا",
  ctaPrimary: "ابدأ مشروعًا",
  ctaSecondary: "كل الخدمات بالتفصيل",
  ctaSchreiben: "أو راسلني مباشرة",
  intro:
    "أنا محمد نور بيك (Muhamed Nur Beck)، مدير أتمتة الذكاء الاصطناعي ومطوّر برمجيات متكامل في فرانكفورت بألمانيا. أطوّر وكلاء الذكاء الاصطناعي وروبوتات الدردشة، وأبني مواقع وتطبيقات ويب سريعة التحميل ويسهل العثور عليها، وأُتمِت سير العمل باستخدام n8n مع ربطه بنظام إدارة العملاء (CRM) وبرامجك الحالية.",
  servicesHeading: "ما يمكنك طلبه",
  /* Der Preis ohne Leerzeichen vor dem Prozent- beziehungsweise Eurozeichen,
     aus demselben Grund wie bei stats: neutrale Zeichen kippen im arabischen
     Lauf an die falsche Seite der Zahl. */
  preisZeile: `من ${RATE_MIN} إلى ${RATE_MAX}\u00A0يورو للساعة حسب الاتفاق. كل خدمة مع سير العمل والأمثلة ونطاق السعر.`,
  stats: [
    /* No percent sign since 29.10.2026. If one comes back, write it without
       the space the German and English versions use: the percent sign is
       bidi-neutral, so "80 %" renders as "% 80" in an Arabic run, which reads
       as a different number entirely to anyone scanning. */
    { value: "1,900", label: "مكالمة بالذكاء الاصطناعي شهريًا لدى جهة عملي، تُقيَّم تلقائيًا" },
    { value: "54", label: "مستخدمًا لمنصة جهة عملي التي أقود تطويرها" },
  ],
  statsNote:
    "جميع الأرقام مأخوذة من أنظمة تعمل في بيئة الإنتاج، لا من عروض توضيحية، بحسب بيانات أكتوبر 2026. شركة TOPEOPLE Group GmbH هي جهة عملي.",
  socials: {
    linkedin: "محمد نور بيك على لينكد إن",
    github: "محمد نور بيك على غيت هب",
    email: "مراسلة محمد نور بيك بالبريد الإلكتروني",
  },
};

export default { de, en, ar };
