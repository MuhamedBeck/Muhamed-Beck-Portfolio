// German landing page content (SEO money pages). One entry per route.
// Facts and metrics come from the owner's CV; do not invent numbers.
// The `faq` entries are also emitted as FAQPage JSON-LD by prerender-meta.js.

// With the .js extension: prerender-meta.js imports this file under bare node.
import { WEBSITE_AUF_ARABISCH } from "./dolmetscher.verweise.js";
import { FESTPREIS, RATE_MAX, RATE_MIN, UST_HINWEIS, UST_KURZ, euro } from "./site.js";
import {
  ENTSCHEIDUNG_GEO,
  ENTSCHEIDUNG_HOSTING,
  ENTSCHEIDUNG_KI,
  ENTSCHEIDUNG_WEBSITE,
  ENTSCHEIDUNG_WERKZEUG,
  N8N_CLOUD_AB,
  WORKFLOW_BEWERBUNG,
  WORKFLOW_HUBSPOT,
  WORKFLOW_LEBENSLAUF,
  WORKFLOW_LINKEDIN,
  WORKFLOW_PHOENIX,
  WORKFLOW_VORQUALIFIZIERUNG,
  WORKFLOW_VORSTELLUNG,
} from "./workflows.de.js";
import { LIGHTHOUSE_MAFLATS, SPANNE_FIRMENWEBSITE, SPANNE_RELAUNCH } from "./grafiken.de.js";
import { FOTO_ENTWURF, FOTO_KI_ASSISTENTEN, FOTO_WORKSHOP } from "./fotos.de.js";
import { CHAT_FENSTER } from "./chat.de.js";

/* Seit dem 07.11.2026 mit dem Rahmen für ein ganzes Projekt, nicht nur dem
   Stundensatz: Wer nur den Satz liest, muss die Summe raten. Der Rahmen steht
   so schon in den Ratgebern (n8n-Freelancer-Kosten, n8n-Kosten); der Median
   des Freelancer-Kompass bleibt dort. */
export const PREIS_TEXT =
  `${RATE_MIN} bis ${RATE_MAX}\u00A0€ pro Stunde, nach Absprache und je nach Projektumfang. Ein einzelner Workflow kostet in der Umsetzung meist einen vierstelligen Betrag, eine Prozesskette über mehrere Systeme einen niedrigen fünfstelligen; bei klar umrissenem Umfang als Festpreis. Laufend kommen oft unter 100\u00A0€ im Monat dazu, die Sie direkt an die Anbieter zahlen. ${UST_HINWEIS}`;

/* Wo gearbeitet wird, im sichtbaren Text und nicht nur im Schema.
   prerender-meta.js setzt seit jeher areaServed auf Deutschland, Österreich
   und die Schweiz. Auf der Seite selbst stand dagegen nur Frankfurt, und die
   Search Console zeigte dazu 204 Impressionen aus Österreich und 112 aus der
   Schweiz ohne einen einzigen Klick. Wer aus Wien oder Zürich kommt, liest
   hier jetzt dasselbe, was Google ohnehin schon weiß.

   Steht neben dem Stundensatz, weil die Anschlussfrage an eine Landesgrenze
   immer der Preis ist. Pro Leistung überschreibbar wie PREIS_TEXT. */
/* Die Zusage neben dem ersten Anfrage-Knopf jeder Leistungsseite. Der Preis
   daneben kommt aus RATE_MIN und RATE_MAX in site.js, damit er nicht ein
   drittes Mal von Hand gepflegt wird. */
export const ANFRAGE_ZUSAGE = "Antwort per Mail innerhalb von 24 Stunden";

export const REICHWEITE_TEXT =
  "Auftraggeber in Deutschland, Österreich und der Schweiz. Die Zusammenarbeit läuft remote, in derselben Zeitzone und auf Deutsch, zum selben Stundensatz.";

/* Dieselbe Reichweite für die Leistungen mit Festpreis: Der allgemeine Satz
   endet auf "zum selben Stundensatz", und das liest sich unter Festpreisen
   falsch. */
export const REICHWEITE_FESTPREIS_TEXT =
  "Auftraggeber in Deutschland, Österreich und der Schweiz. Die Zusammenarbeit läuft remote, in derselben Zeitzone und auf Deutsch, zu denselben Preisen.";

export const LEISTUNGEN = [
  {
    path: "/leistungen/n8n-automatisierung",
    // Gruppe auf der Startseite; Titel und Reihenfolge in startseite.js (services.bereiche).
    bereich: "automatisierung",
    // Der bezahlte Einstieg mit Festpreis (PilotAngebot, Inhalt in pilot.de.js).
    pilot: true,
    /* Eigener Schluss statt der allgemeinen Frage nach dem Prozess.
       Wer diese Seite zu Ende liest, hat eine bestimmte Frage im Kopf,
       und die ist auf jeder der sieben Seiten eine andere. */
    cta: {
      headline: "Welcher Ablauf frisst bei Ihnen die meiste Zeit?",
      intro:
        "Beschreiben Sie ihn in zwei Sätzen, mit den Systemen, die daran hängen. Sie bekommen innerhalb von 24 Stunden eine Einschätzung, ob n8n dafür das richtige Werkzeug ist oder ob es einfacher geht.",
    },
    weiterlesen: [
      { path: "/ratgeber/n8n-vs-make-vs-zapier", label: "n8n, Make und Zapier im Vergleich" },
      { path: "/ratgeber/n8n-freelancer-kosten", label: "Was kostet ein n8n Freelancer?" },
      { path: "/ratgeber/n8n-kosten", label: "n8n Kosten und Preise: Lizenz, Betrieb und Umsetzung" },
      { path: "/ratgeber/n8n-selbst-hosten", label: "n8n selbst hosten: Docker, Server und Kosten" },
      { path: "/projekte/phoenix-parkservice", label: "Fallstudie Phoenix Parkservice: KI-SEO mit n8n" },
      { path: "/leistungen/ki-agenten-entwicklung", label: "KI-Agenten entwickeln lassen" },
      {
        path: "/leistungen/n8n-automatisierung-oesterreich",
        label: "n8n Freelancer und Beratung für Wien und Österreich",
      },
    ],
    // Every stage below restates something the leistungen array on this same
    // entry already promises, so the diagram and the copy cannot drift apart.
    flow: {
      caption: "So läuft die Automatisierung",
      stages: [
        { kind: "Auslöser", title: "Etwas passiert",
          text: "Webhook, Web-Formular, neue E-Mail oder ein Zeitplan startet den Workflow." },
        { kind: "Schritt", title: "Daten prüfen und mappen",
          text: "Validierung, Feld-Mapping und Routing, damit im Zielsystem nichts Halbes ankommt." },
        { kind: "Schritt", title: "KI, wo sie trägt",
          text: "GPT-Anreicherung, Klassifizierung oder Textbausteine, als Schritt im Workflow." },
        { kind: "Ziel", title: "Daten landen richtig",
          text: "CRM, ATS, E-Mail und interne Tools, über REST und Webhooks mit OAuth2 oder JWT." },
      ],
      alongside: "Monitoring, Fehlerbehandlung sowie Rate-Limit- und Retry-Strategien. Ein Workflow, der nachts still ausfällt, ist keiner.",
    },
    badge: "n8n & Zapier Spezialist",
    /* Seit dem Entwurf vom 29.10.2026 trägt jede Leistung ein Bild in der
       rechten Hälfte des Seitenkopfs (heroBild, gezeichnet von Grafik.jsx):
       einen echten Workflow oder echte Messwerte, nie eine Illustration. */
    heroBild: {
      art: "workflow",
      workflow: WORKFLOW_VORQUALIFIZIERUNG,
      ausschnitt: { klein: { bis: 2 }, gross: { bis: 3 } },
      text: "Ausschnitt aus einem echten Workflow: die KI-Vorqualifizierung neuer Bewerber bei meinem Arbeitgeber, rund 1.900 Anrufe im Monat.",
      link: "/projekte/recruiting-automatisierung",
      linkText: "Ganzer Workflow in der Fallstudie",
    },
    hero: {
      kurz: "n8n- und Workflow-Automatisierung",
      ankerLabel: "aktive Workflows",
    },
    teaser:
      "Workflows, die CRM, ATS, E-Mail und interne Tools verbinden, mit Monitoring und Fehlerbehandlung statt Bastellösung.",
    /* So wird gesucht: "n8n Freelancer" steht seit dem 27.11.2026 vorn in
       Titel, Überschrift und Beschreibung, "Experte" und "Spezialist" bleiben
       im Titel und im Label. Dieselbe Überschrift ist der Linktext, mit dem
       die Ratgeber und die Österreich-Seite hierher zeigen.
       tests/n8n-freelancer-seite.test.js hält das fest. */
    h1: "n8n Freelancer und Experte für Workflow-Automatisierung",
    intro:
      "Als n8n Freelancer berate und baue ich selbst: erst die Frage, welcher Ablauf sich lohnt, dann die Workflow-Automatisierung mit n8n und Zapier, die Ihre Tools verbindet. Als AI Automation Manager automatisiere ich täglich Recruiting- und Vertriebsprozesse, nicht nur in Demos. Wer berät, baut auch, bis zur Übergabe.",
    /* Der Satz zur Reichweite steht hier und nicht nur im Service-Schema.
       areaServed nennt seit jeher Deutschland, Österreich und die Schweiz,
       im sichtbaren Text stand dagegen ausschließlich Frankfurt. Die Search
       Console zeigte darauf 204 Impressionen aus Österreich und 112 aus der
       Schweiz, beide ohne einen einzigen Klick: Google wusste es, der Leser
       nicht. */

    szenarien: [
      {
        title: "Tools verbinden",
        text: "CRM, ATS, E-Mail, Formulare und interne Systeme tauschen Daten automatisch aus, statt per Copy-and-paste.",
      },
      {
        title: "Prozesse beschleunigen",
        text: "Wiederkehrende Abläufe wie Lead-Routing, Kandidaten-Screening oder Reporting laufen ohne manuelle Zwischenschritte.",
      },
      {
        title: "KI einbinden",
        text: "GPT-Modelle übernehmen Klassifizierung, Anreicherung und Texterstellung direkt im Workflow.",
      },
    ],
    /* Werkzeugwahl und Betrieb als Bild: dieselben Entscheidungsbäume wie in
       den Ratgebern zum Vergleich und zu den Kosten, damit Leistungsseite und
       Ratgeber dasselbe sagen. Der Cloud-Preis kommt aus N8N_CLOUD_AB. Mit
       vorFragen stehen sie direkt über den Fragen (LeistungPage), nicht
       zwischen Ablauf und Leistungsliste. */
    abbildungen: [
      {
        titel: "n8n, Make oder Zapier: welches Werkzeug passt?",
        bild: { art: "workflow", workflow: ENTSCHEIDUNG_WERKZEUG },
        vorFragen: true,
        text: "Vereinfacht. Der wichtigste Unterschied ist die Abrechnung: n8n zählt eine Workflow-Ausführung, Make jede einzelne Operation darin, und nur n8n lässt sich selbst hosten. Wo Zapier oder Make reichen, sage ich das auch.",
      },
      {
        titel: "n8n Cloud oder selbst hosten?",
        bild: { art: "workflow", workflow: ENTSCHEIDUNG_HOSTING },
        vorFragen: true,
        text: `Für die meisten kleinen Unternehmen ist n8n Cloud ab ${N8N_CLOUD_AB}\u00A0€ im Monat die einfachere Wahl. Selbst gehostet bleiben die Daten im eigenen Haus; dann braucht es jemanden für Updates und Sicherungen. Beides richte ich ein.`,
      },
    ],
    leistungen: [
      "Entwicklung individueller n8n-Workflows (self-hosted oder Cloud)",
      "n8n einrichten: Cloud oder selbst gehostet mit Docker, Updates und Sicherung",
      "Zapier-Automatisierungen und Migration bestehender Zaps zu n8n",
      "API-Anbindungen und Webhooks (REST, OAuth2/JWT)",
      "CRM- und ATS-Automatisierung (HubSpot, RecruitCRM, Personio)",
      "Web-Formulare mit Validierung, Routing und Datenmapping an n8n anbinden",
      "KI-Schritte im Workflow: GPT-Anreicherung, Klassifizierung, Textbausteine",
      "Monitoring, Fehlerbehandlung, Rate-Limit- und Retry-Strategien",
      "Verwaltung von Google Workspace: Nutzer, Domain und Sicherheit",
    ],
    ablauf: [
      {
        title: "Analyse",
        text: "Wir schauen uns Ihre Prozesse und Tools an und finden die Abläufe mit dem größten Automatisierungspotenzial.",
      },
      {
        title: "Konzept",
        text: "Sie erhalten einen konkreten Workflow-Entwurf mit Aufwandsschätzung, nach Absprache als Fest- oder Stundenpreis.",
      },
      {
        title: "Umsetzung",
        text: "Ich baue die Workflows, teste sie mit echten Daten und richte Monitoring und Fehlerbehandlung ein.",
      },
      {
        title: "Übergabe & Wartung",
        text: "Dokumentierte Übergabe, auf Wunsch mit laufender Wartung und Weiterentwicklung.",
      },
    ],
    caseStudy: {
      stat: "60+",
      statLabel: "aktive n8n-Workflows bei meinem Arbeitgeber",
      text: "Bei der TOPEOPLE Group GmbH in Frankfurt, meinem Arbeitgeber, laufen über 60 aktive n8n-Workflows mit über 40.000 Ausführungen im Monat. Darunter eine KI-Assistentin, die neue Bewerber wenige Minuten nach dem Eingang anruft; rund 1.900 dieser Anrufe im Monat wertet GPT automatisch aus, Stand Oktober 2026. Als Freelancer habe ich 2024/25 für Phoenix Parkservice Keyword-Recherche, Texte und Veröffentlichung mit n8n automatisiert; der organische Traffic lag in den drei Monaten nach dem Start 35 Prozent über den drei Monaten davor, gemessen in der Google Search Console.",
      link: "/projekte/recruiting-automatisierung",
      linkText: "Zur Case Study Recruiting-Automatisierung",
    },
    faq: [
      {
        q: "Was kostet ein n8n Freelancer?",
        a: `In Deutschland zwischen 75 und 147\u00A0€ pro Stunde (freelancermap, Stand August 2026). Mein Stundensatz liegt bei ${RATE_MIN} bis ${RATE_MAX}\u00A0€ nach Absprache und je nach Projektumfang. Kleine Workflows sind oft in wenigen Stunden umgesetzt, komplexe Integrationen mit mehreren Systemen kalkuliere ich nach einem kostenlosen Erstgespräch transparent als Fest- oder Stundenpreis. Als Einstieg gibt es einen Workflow als Pilot zum Festpreis von ${euro(FESTPREIS.pilot)}.`,
      },
      {
        q: "n8n Freelancer oder n8n Agentur: was passt besser?",
        a: "Für einzelne Prozesse und mittlere Projektgrößen ist ein Freelancer meist günstiger und schneller, weil keine Zwischenebene mitfinanziert wird und die Person, die berät, auch die ist, die baut. Eine Agentur lohnt sich, wenn mehrere Gewerke parallel laufen müssen oder eine vertragliche Verfügbarkeitsgarantie über Jahre gefordert ist. Bei mir sprechen Sie von der ersten Einschätzung bis zur Übergabe mit derselben Person.",
      },
      {
        q: "Was ist n8n?",
        a: "n8n ist ein Werkzeug für Workflow-Automatisierung: Ein Auslöser, etwa ein Formular, eine E-Mail oder ein Zeitplan, startet einen Ablauf, und die Schritte darin, die Nodes, lesen, prüfen und schreiben Daten in Ihre Programme. Es gibt n8n als Cloud-Dienst und als Community Edition zum Selbsthosten, die für eigene interne Geschäftszwecke ohne Lizenzgebühr genutzt werden darf (Sustainable Use License). Gezählt wird je Ausführung eines ganzen Workflows, nicht je Einzelschritt.",
      },
      {
        q: "n8n oder Zapier: was passt besser zu meinem Unternehmen?",
        a: "Zapier ist schnell eingerichtet und gut für einfache Standard-Verknüpfungen. n8n kann komplexere Logik, ist bei vielen Ausführungen deutlich günstiger und lässt sich self-hosted betreiben, womit Daten in Ihrer Infrastruktur bleiben. Das ist besonders für DSGVO-sensible Prozesse relevant. Ich arbeite täglich mit beiden und berate Sie ehrlich, welches Tool passt.",
      },
      {
        q: "Können Sie bestehende Zapier-Automatisierungen zu n8n umziehen?",
        a: "Ja, das gehört zu den Leistungen. Ich nehme die bestehenden Zaps auf, baue sie in n8n nach, teste sie mit echten Daten und stelle erst dann um. Das lohnt sich vor allem bei vielen Ausführungen oder wenn die Daten in der eigenen Infrastruktur bleiben sollen.",
      },
      {
        q: "Wie lange dauert ein typisches Automatisierungsprojekt?",
        a: "Ein einzelner Workflow ist meist innerhalb weniger Tage produktiv. Umfangreichere Automatisierungen mit CRM- oder ATS-Anbindung dauern je nach Umfang wenige Wochen. Den konkreten Zeitrahmen stimmen wir vorab ab.",
      },
      {
        q: "Können Sie bestehende Systeme wie HubSpot oder Personio anbinden?",
        a: "Ja. Ich habe unter anderem HubSpot, RecruitCRM und Personio über REST-APIs, Webhooks und OAuth2 angebunden, inklusive Rate-Limit- und Retry-Strategien für einen stabilen Datenaustausch.",
      },
      {
        q: "Kann unser Team die Workflows später selbst anpassen?",
        a: "Ja. Die Workflows laufen in Ihrer eigenen n8n-Instanz, Konten und Zugänge auf Ihren Namen, und zur Übergabe gehört eine Dokumentation. Wer n8n bedienen kann, ändert einen Schritt selbst; größere Umbauten übernehme ich nach Absprache.",
      },
      {
        q: "Was passiert, wenn ein Workflow ausfällt?",
        a: "Jeder Workflow bekommt eine Fehlerbehandlung mit Benachrichtigung: Schlägt ein Schritt fehl, wird er wiederholt, und bleibt der Fehler, wird er gemeldet, statt dass Daten unbemerkt liegen bleiben. Im Pilot sind 30 Tage Fehlerbehebung nach der Abnahme enthalten, danach betreue ich Workflows nach Absprache weiter.",
      },
      {
        q: "Übernehmen Sie auch Wartung und Weiterentwicklung?",
        a: "Ja, nach Absprache betreue ich Workflows auch nach der Übergabe, überwache sie und entwickle sie weiter, wenn sich Ihre Prozesse ändern.",
      },
      {
        q: "Arbeiten Sie remote oder vor Ort?",
        a: "Beides. Ich sitze in Frankfurt am Main und arbeite im Rhein-Main-Gebiet auch gerne vor Ort, ansonsten remote in ganz Deutschland, Österreich und der Schweiz.",
      },
      {
        q: "Arbeiten Sie als n8n Freelancer auch für Unternehmen in Österreich und der Schweiz?",
        a: "Ja. Automatisierungsprojekte laufen ohnehin fast vollständig remote: Abstimmung per Video, Zugriff auf die Systeme über die üblichen Freigaben, Übergabe dokumentiert. Mein Standort ist Frankfurt am Main, die Zeitzone ist dieselbe, und Anfragen beantworte ich innerhalb von 24 Stunden. Vor Ort komme ich im Rhein-Main-Gebiet, für Termine in Wien oder Zürich klären wir Aufwand und Reise vorher.",
      },
      {
        q: "Bleiben unsere Prozessdaten in der EU?",
        a: "Ja, wenn Sie das brauchen. n8n lässt sich self-hosted auf Ihrer eigenen Infrastruktur oder bei einem Anbieter mit Rechenzentrum in Deutschland oder der EU betreiben, sodass keine Prozessdaten das Unternehmen verlassen. Für KI-Schritte lassen sich Modelle mit EU-Verarbeitung einsetzen, etwa Azure OpenAI mit EU-Region, mit PII-Filterung vor dem Modellaufruf. Wo KI-Systeme direkt mit Menschen sprechen, gilt seit August 2026 die Transparenzpflicht aus Artikel 50 des EU AI Act, in Deutschland und Österreich gleichermaßen.",
      },
    ],
  },
  {
    path: "/leistungen/webentwicklung",
    bereich: "web",
    /* Zweite Stelle, direkt nach n8n, seit dem 13.10.2026. Vorher stand die
       Seite auf Platz sechs, außerhalb der fünf Leistungen, die die Startseite
       oben zeigt. Die Search Console verzeichnete für sie in sieben Wochen
       eine einzige Impression, und keine Anfrage betraf eine Website: Wer
       Websites verkaufen will, muss auf der ersten Seite sagen, dass er sie
       baut.

       Festpreise statt nur Stundensatz, weil wer eine Website kauft,
       Gesamtpreise vergleicht. Die Beträge kommen aus FESTPREIS in site.js. */
    preisKurz: `Website ab ${euro(FESTPREIS.website)}, Relaunch ab ${euro(FESTPREIS.relaunch)}`,
    preisText: `Festpreise für Unternehmen: eine Firmen-Website ab ${euro(FESTPREIS.website)}, ein Relaunch mit Weiterleitungen und Messung vorher und nachher ab ${euro(FESTPREIS.relaunch)}. Was über den vereinbarten Umfang hinausgeht, etwa weitere Sprachen, Buchung oder Anbindungen, läuft zu ${RATE_MIN} bis ${RATE_MAX}\u00A0€ pro Stunde. Laufende Kosten entstehen nur für Domain und Hosting, nicht für die Seite selbst. ${UST_HINWEIS}`,
    reichweiteText: REICHWEITE_FESTPREIS_TEXT,
    cta: {
      headline: "Brauchen Sie eine Website, die schnell ist und gefunden wird?",
      intro:
        "Schreiben Sie mir, was die jetzige Seite nicht leistet, oder dass es noch keine gibt. Sie bekommen innerhalb von 24 Stunden eine ehrliche Einschätzung, ob sich ein Neubau lohnt und welcher Festpreis dafür realistisch ist.",
    },
    weiterlesen: [
      {
        path: "/leistungen/website-ueberarbeiten",
        label: "Website überarbeiten und modernisieren lassen",
      },
      { path: "/ratgeber/website-kosten", label: "Was kostet eine Website 2026?" },
      { path: "/ratgeber/website-relaunch", label: "Website-Relaunch ohne Ranking-Verlust" },
      {
        path: "/leistungen/web-app-entwicklung",
        label: "Web-App und Buchungssystem entwickeln lassen",
      },
      {
        path: "/projekte/phoenix-parkservice",
        label: "Phoenix Parkservice: Buchungsplattform und Website",
      },
      WEBSITE_AUF_ARABISCH.weiterlesen,
    ],
    flow: {
      caption: "So entsteht eine Website",
      stages: [
        {
          kind: "Auslöser",
          title: "Die alte Seite bremst",
          text: "Zu langsam, nicht auffindbar, nicht pflegbar, oder alles zusammen. Meist merkt man es an den ausbleibenden Anfragen, nicht an der Technik.",
        },
        {
          kind: "Schritt",
          title: "Struktur vor Gestaltung",
          text: "Welche Seiten es gibt, wonach gesucht wird und was auf jeder Seite passieren soll. Erst danach wird etwas gebaut.",
        },
        {
          kind: "Schritt",
          title: "Bauen und messen",
          text: "Statisch erzeugtes HTML statt eines Frameworks, das im Browser mitläuft. Gemessen wird während des Bauens, nicht danach.",
        },
        {
          kind: "Ziel",
          title: "Übergabe mit Dokumentation",
          text: "Sie bekommen den Quelltext, die Zugänge und eine Anleitung. Weiterbetreuung ist ein Angebot, keine Abhängigkeit.",
        },
      ],
      alongside:
        "Mehrsprachigkeit, strukturierte Daten für Suchmaschinen und ein Kontaktweg, der auch ohne Formular funktioniert.",
    },
    badge: "Homepage & Webentwicklung",
    heroBild: {
      art: "lighthouse",
      daten: LIGHTHOUSE_MAFLATS,
      text: "Eine Website, die ich neu gebaut habe.",
      link: "/projekte/maflats",
      linkText: "Zur Fallstudie MA-Flats",
    },
    hero: {
      kurz: "Website erstellen lassen",
      ankerLabel: "Ladezeit mobil",
    },
    teaser: `Homepage und Firmen-Website zum Festpreis ab ${euro(FESTPREIS.website)}, Relaunch ab ${euro(FESTPREIS.relaunch)}: schnell, auffindbar, ohne Baukasten, mit Messwerten statt Versprechen.`,
    /* "Homepage" seit dem 07.11.2026 in Überschrift und Text: "homepage
       erstellen lassen" hat rund 590 Suchen im Monat (Seobility, google.de),
       und das Wort stand nur in Code-Kommentaren. Gemeint ist die ganze
       Website, nicht nur die Startseite; so suchen die Leute. */
    h1: "Homepage und Firmen-Website erstellen lassen",
    intro: `Ob Homepage oder Firmen-Website: Sie soll gefunden werden, schnell laden und Anfragen bringen. Ich baue Firmen-Websites und Relaunches zum Festpreis ab ${euro(FESTPREIS.website)}, vom Webdesign bis zur Technik aus einer Hand, so, dass diese drei Dinge messbar sind, und übergebe sie so, dass Sie nicht an mir hängen. Als Full-Stack-Entwickler baue ich auch, was über Seiten hinausgeht: Formulare, Terminbuchung und die Anbindung an Ihr CRM.`,
    szenarien: [
      {
        title: "Neue Firmen-Website",
        text: "Für Unternehmen, die noch keine Website haben oder nur eine Visitenkarte: klare Struktur, schnelle Ladezeit auf dem Telefon und ein Kontaktweg, über den Anfragen auch ankommen.",
      },
      {
        title: "Relaunch ohne Ranking-Verlust",
        text: "Seiten aus Baukästen laden oft mehrere Megabyte, die alte Startseite von maflats.de rund 6 MB. Der Neubau bringt dieselben Inhalte auf einen Bruchteil, und jede alte Adresse wird weitergeleitet, damit die Platzierungen daran nicht verloren gehen.",
      },
      {
        title: "Branchenseiten mit Standorten und Sprachen",
        text: "Bei maflats.de entstehen alle Standortseiten aus einer Datenquelle: zum Start neun, heute elf, in vier Sprachen. Eine neue Stadt ist ein Eintrag statt einer neuen Seite, und eine fehlende Übersetzung bricht den Build, statt still deutschen Text auszuliefern.",
      },
    ],
    abbildungen: [
      {
        titel: "Erst Struktur und Inhalte, dann die Gestaltung",
        bild: FOTO_ENTWURF,
        text: `Jede Website beginnt als Skizze: welche Seiten es gibt, was darauf steht und wohin ein Besucher klicken soll. ${FOTO_ENTWURF.nachweis}`,
      },
      {
        titel: "Welche Lösung passt zu Ihrer Homepage?",
        bild: { art: "workflow", workflow: ENTSCHEIDUNG_WEBSITE },
        text: "Vereinfacht. Wer täglich selbst Inhalte pflegt, ist mit einem Baukasten oft besser bedient; das sage ich auch im Erstgespräch.",
      },
      {
        titel: "Was eine Homepage kostet: Markt und Festpreis",
        bild: {
          art: "spannen",
          daten: {
            titel: "Marktspannen laut Anbietern und meine Festpreise",
            zeilen: [SPANNE_FIRMENWEBSITE, SPANNE_RELAUNCH],
            quelle: `Marktspannen: RHEINSPACE 06/2026, Adfera 10/2026. Jede Zeile hat ihre eigene Skala. ${UST_KURZ}.`,
          },
        },
        text: "Ausführlich mit allen Quellen im Ratgeber „Was kostet eine Website 2026?“.",
      },
      WEBSITE_AUF_ARABISCH.abbildung,
    ],
    leistungen: [
      "Neubau und Relaunch von Firmen-Websites, statisch erzeugt, etwa mit Astro",
      "Mehrsprachigkeit mit geprüfter Vollständigkeit der Übersetzungen",
      WEBSITE_AUF_ARABISCH.leistung,
      "Technisches SEO: Titel, Beschreibungen, strukturierte Daten, Sitemap, hreflang",
      "Weiterleitung aller alten Adressen beim Relaunch",
      "Barrierefreiheit und Kernwerte: Tastaturbedienung, Kontraste, Ladezeit, Layoutstabilität",
      "Formulare, Terminbuchung und Anbindung an CRM oder bestehende Systeme",
      "Übergabe mit Quelltext, Zugängen und Dokumentation",
    ],
    ablauf: [
      {
        title: "Bestandsaufnahme",
        text: "Was ist da, was wird gesucht, was fehlt. Danach bekommen Sie einen Festpreis für den vereinbarten Umfang. Bei einem Relaunch wird die alte Seite vorher gemessen, damit der Vergleich hinterher belastbar ist.",
      },
      {
        title: "Struktur und Inhalte",
        text: "Seitenstruktur, Adressen und Texte. Die Inhalte kommen von Ihnen oder entstehen gemeinsam, aber sie stehen vor der Gestaltung.",
      },
      {
        title: "Bauen",
        text: "In sichtbaren Schritten, mit einer Vorschauadresse, die Sie jederzeit ansehen können.",
      },
      {
        title: "Umstellung und Übergabe",
        text: "Alte Adressen werden weitergeleitet, damit nichts verloren geht. Danach Quelltext, Zugänge und Dokumentation.",
      },
    ],
    caseStudy: {
      /* Die Ladezeit statt der Null ausgelieferter JavaScript-Dateien: Die Null
         ist der technisch stärkere Wert, aber ein Käufer kann mit ihr nichts
         anfangen. Die Messbedingung steht im Label, weil ungedrosselt 132 ms
         gemessen wurden und eine Zahl ohne Bedingung keine ist. */
      stat: "1,35 s",
      statLabel: "Ladezeit mobil bei maflats.de, als LCP unter Slow 4G mit vierfacher CPU-Drosselung gemessen",
      text: "Für MA-Flats habe ich maflats.de vollständig neu gebaut: elf Städte, vier Sprachen, keine einzige eigene JavaScript-Datei und 100 Punkte für Barrierefreiheit. Vorher lud die Startseite rund 6 MB.",
      link: "/projekte/maflats",
      linkText: "Zur Case Study MA-Flats",
    },
    faq: [
      {
        q: "Was kostet eine Website oder Homepage?",
        a: `Als Festpreis für Unternehmen: eine Firmen-Website ab ${euro(FESTPREIS.website)}, ein Relaunch ab ${euro(FESTPREIS.relaunch)}. ${UST_HINWEIS} Enthalten sind Struktur, Umsetzung, technisches SEO, beim Relaunch die Weiterleitungen und am Ende die Übergabe. Den genauen Betrag nenne ich nach dem Erstgespräch, sobald Umfang, Sprachen und Anbindungen feststehen; was darüber hinausgeht, läuft zu ${RATE_MIN} bis ${RATE_MAX}\u00A0€ pro Stunde.`,
      },
      {
        /* Seit 26.10.2026: "Webdesign" kam auf der ganzen Website nicht vor,
           obwohl "webdesigner frankfurt" 1.000 Suchen im Monat hat (Seobility)
           und das Google-Unternehmensprofil die Kategorie "Website designer"
           trägt. */
        q: "Sind Sie Webdesigner oder Webentwickler?",
        a: "Beides. Ich gestalte die Website und setze sie technisch selbst um, deshalb gibt es keine Übergabe zwischen Webdesigner und Entwickler, bei der Details verloren gehen. Für Unternehmen in Frankfurt und im Rhein-Main-Gebiet auch mit Terminen vor Ort.",
      },
      {
        q: "Wie lange dauert es, bis die neue Website online ist?",
        a: "Eine Firmen-Website mit klarer Struktur ist meist in wenigen Wochen online, sobald die Inhalte stehen. maflats.de, zum Start mit fünf Sprachen und neun Standorten, ist im Juli und August 2026 entstanden.",
      },
      {
        q: "Bauen Sie auch Web-Apps oder Buchungssysteme?",
        a: `Ja. Für Phoenix Parkservice habe ich eine Buchungs- und Verwaltungssoftware mit Spring Boot und Angular entwickelt, dazu Kundenportal und Website. Webanwendungen und Buchungssysteme beginnen bei ${euro(FESTPREIS.webApp)}, Kundenportale mit Schnittstellen bei ${euro(FESTPREIS.portal)}.`,
      },
      {
        q: "Warum keine Baukastenlösung oder WordPress?",
        a: "Beides kann richtig sein, wenn Sie täglich selbst Inhalte pflegen. Für eine Unternehmensseite, die sich selten ändert, zahlen Sie damit dauerhaft mit Ladezeit und Wartungsaufwand für Flexibilität, die Sie nicht nutzen. Statisch erzeugtes HTML hat keine Datenbank, kein Plugin-Update und keine Angriffsfläche dieser Art.",
      },
      {
        q: "Kann ich die Inhalte danach selbst ändern?",
        a: "Ja. Texte liegen in klar benannten Dateien, nicht im Quelltext der Seiten. Für Änderungen, die über Text hinausgehen, gibt es die Dokumentation, und Sie können jederzeit jemand anderen damit beauftragen.",
      },
      {
        q: "Was passiert mit meinen alten Adressen?",
        a: "Sie werden auf die neuen weitergeleitet. Das ist der Punkt, an dem Relaunches am häufigsten Sichtbarkeit verlieren: Wer alte Adressen ins Leere laufen lässt, verliert die Platzierungen, die daran hängen.",
      },
      {
        q: "Arbeiten Sie remote oder vor Ort?",
        a: "Überwiegend remote, in ganz Deutschland, Österreich und der Schweiz. Vor Ort im Rhein-Main-Gebiet nach Absprache.",
      },
    ],
  },
  {
    path: "/leistungen/website-ueberarbeiten",
    bereich: "web",
    /* Eigene Seite seit dem 26.10.2026: der günstige Einstieg für kleinere
       Web-Aufträge. Wer eine Website hat, die alt aussieht, langsam lädt oder
       veraltete Inhalte zeigt, sucht nach "Website überarbeiten lassen" und
       nicht nach einem Neubau. Bis dahin verkaufte die Seite nur Neubau und
       Relaunch ab einigen Tausend Euro. */
    preisKurz: `Überarbeitung ab ${euro(FESTPREIS.update)}`,
    preisText: `Festpreis für Unternehmen: Kleinere Überarbeitungen mit vorher vereinbartem Umfang beginnen bei ${euro(FESTPREIS.update)}. Größere Umbauten rechne ich nach Aufwand zu ${RATE_MIN} bis ${RATE_MAX}\u00A0€ pro Stunde ab oder biete sie ebenfalls als Festpreis an. Lohnt sich eine Überarbeitung nicht, sage ich das, bevor Sie Geld ausgeben. ${UST_HINWEIS}`,
    reichweiteText: REICHWEITE_FESTPREIS_TEXT,
    cta: {
      headline: "Soll Ihre Website wieder zeitgemäß aussehen und schneller laden?",
      intro:
        "Schicken Sie mir die Adresse Ihrer Website und sagen Sie kurz, was Sie stört. Sie bekommen innerhalb von 24 Stunden eine ehrliche Einschätzung: gezielte Überarbeitung oder doch ein Neubau, und was es kostet.",
    },
    weiterlesen: [
      {
        path: "/leistungen/webentwicklung",
        label: "Firmen-Website erstellen lassen und Relaunch",
      },
      { path: "/ratgeber/website-kosten", label: "Was kostet eine Website 2026?" },
      { path: "/ratgeber/barrierefreie-website", label: "Barrierefreie Website: Was das BFSG verlangt" },
      { path: "/ratgeber/website-relaunch", label: "Website-Relaunch ohne Ranking-Verlust" },
    ],
    flow: {
      caption: "So läuft eine Überarbeitung",
      stages: [
        {
          kind: "Auslöser",
          title: "Die Seite passt nicht mehr",
          text: "Sie sieht alt aus, lädt auf dem Telefon langsam oder zeigt Leistungen und Preise von gestern.",
        },
        {
          kind: "Schritt",
          title: "Bestandsaufnahme",
          text: "Ladezeit mobil, Darstellung, Inhalte, Technik und Auffindbarkeit. Daraus eine kurze Liste, was am meisten bringt.",
        },
        {
          kind: "Schritt",
          title: "Gezielt umsetzen",
          text: "In der bestehenden Seite, wo das System es zulässt, mit einer Vorschau, bevor etwas live geht.",
        },
        {
          kind: "Ziel",
          title: "Nachgemessen",
          text: "Dieselben Messungen wie vorher, damit Sie sehen, was sich verbessert hat.",
        },
      ],
      alongside:
        "Kein Neubau aus Prinzip: Wo die bestehende Seite trägt, wird sie verbessert. Wo die Technik selbst das Problem ist, sage ich das vorher.",
    },
    badge: "Website überarbeiten & modernisieren",
    heroBild: {
      art: "lighthouse",
      daten: LIGHTHOUSE_MAFLATS,
      text: "maflats.de nach dem Neubau der alten Baukasten-Seite.",
      link: "/projekte/maflats",
      linkText: "Zur Fallstudie MA-Flats",
    },
    hero: {
      kurz: "Website überarbeiten lassen",
      /* Gehört zu caseStudy.stat weiter unten ("100"). Stand vom 27.10. bis
         29.10.2026 noch auf "organischer Traffic" vom alten Phoenix-Beleg, und
         die Startseite zeigte "100 organischer Traffic". */
      ankerLabel: "Punkte Barrierefreiheit",
    },
    teaser: `Bestehende Websites modernisieren, aktualisieren und schneller machen, ab ${euro(FESTPREIS.update)}, ohne gleich alles neu zu bauen.`,
    h1: "Website überarbeiten und modernisieren lassen",
    intro:
      "Nicht jede Website braucht einen Neubau. Oft reichen ein aufgefrischtes Design, schnellere Ladezeiten, eine saubere Ansicht auf dem Telefon und aktuelle Inhalte, damit sie wieder Anfragen bringt. Ich sehe mir Ihre Seite an, sage ehrlich, ob eine Überarbeitung reicht oder ein Neubau günstiger ist, und setze dann um, was am meisten bringt.",
    szenarien: [
      {
        title: "Das Design ist in die Jahre gekommen",
        text: "Die Seite passt nicht mehr zu Ihrem Unternehmen. Aufgefrischte Schriften, Farben, Abstände und eine klare Struktur machen den ersten Eindruck wieder gut, ohne dass alles neu entstehen muss.",
      },
      {
        title: "Langsam und auf dem Telefon schwer lesbar",
        text: "Wer vom Telefon kommt, wartet nicht lange. Bilder, Code und Mobilansicht werden so verbessert, dass die Seite schnell lädt und sich gut bedienen lässt.",
      },
      {
        title: "Inhalte und Angebote sind veraltet",
        text: "Neue Leistungen, Preise, Ansprechpartner oder Standorte, sauber eingepflegt, dazu ein Kontaktweg, der Anfragen zuverlässig ankommen lässt.",
      },
    ],
    leistungen: [
      "Design auffrischen: Schriften, Farben, Abstände und Seitenaufbau",
      "Ladezeit verbessern: Bilder, Code und Auslieferung",
      "Mobilansicht und Barrierefreiheit verbessern",
      "Texte, Leistungen, Preise und Kontaktwege aktualisieren",
      "Technisches SEO: Titel, Beschreibungen, strukturierte Daten",
      "Kontaktformular und Anfrageweg prüfen und reparieren",
      "Messung vorher und nachher, damit die Verbesserung belegbar ist",
    ],
    ablauf: [
      {
        title: "Website-Check",
        text: "Ich sehe mir Ihre Seite an: Ladezeit mobil, Darstellung, Inhalte, Technik und Auffindbarkeit. Sie bekommen eine kurze Liste, was am meisten bringt.",
      },
      {
        title: "Festpreis",
        text: `Für den vereinbarten Umfang bekommen Sie einen Festpreis. Kleinere Überarbeitungen beginnen bei ${euro(FESTPREIS.update)}.`,
      },
      {
        title: "Umsetzen",
        text: "In Ihrer bestehenden Seite, wo das sinnvoll ist, mit einer Vorschau, bevor etwas live geht.",
      },
      {
        title: "Nachmessen",
        text: "Dieselben Messungen wie vorher, damit Sie sehen, was sich verbessert hat. Adressen bleiben erhalten oder werden weitergeleitet.",
      },
    ],
    /* Seit 27.10.2026 MA-Flats statt Phoenix: Phoenix hatte vorher keine
       eigene Website, dort war es ein Neubau und keine Überarbeitung. Bei
       MA-Flats wurde eine bestehende Seite ersetzt, und die 100 Punkte für
       Barrierefreiheit passen zum BFSG-Ratgeber, der hierher verlinkt. */
    caseStudy: {
      stat: "100",
      statLabel: "Punkte für Barrierefreiheit in Lighthouse mobil nach dem Neubau von maflats.de",
      text: "Die alte Seite von MA-Flats lief auf einem Baukasten und lud auf der Startseite rund 6 MB. Nach dem Neubau lädt der größte sichtbare Inhalt mobil in 1,35 Sekunden (LCP, Slow 4G mit vierfacher CPU-Drosselung), und Lighthouse vergibt 100 Punkte für Barrierefreiheit und für SEO.",
      link: "/projekte/maflats",
      linkText: "Zur Case Study MA-Flats",
    },
    faq: [
      {
        q: "Was kostet es, eine Website überarbeiten zu lassen?",
        a: `Kleinere Überarbeitungen beginnen bei ${euro(FESTPREIS.update)}, als Festpreis für einen vorher vereinbarten Umfang. Größere Umbauten rechne ich nach Aufwand zu ${RATE_MIN} bis ${RATE_MAX}\u00A0€ pro Stunde ab oder biete sie ebenfalls als Festpreis an. Den genauen Betrag nenne ich nach einem Blick auf Ihre Seite.`,
      },
      {
        q: "Überarbeitung oder Neubau: Was lohnt sich?",
        a: "Eine Überarbeitung lohnt sich, wenn Struktur und Technik der Seite tragen und vor allem Design, Inhalte oder Ladezeit hinterherhinken. Ist die Technik selbst das Problem, etwa ein Baukasten, der mehrere Megabyte lädt, ist ein Neubau oft günstiger als jede Reparatur. Das sage ich nach dem ersten Blick, bevor Sie Geld ausgeben.",
      },
      {
        q: "Funktioniert das auch mit WordPress oder einem Baukasten?",
        a: "Meist ja. Ich arbeite an der bestehenden Seite, wenn das System es zulässt. Manche Baukästen setzen enge Grenzen; dann sage ich vorher offen, was dort möglich ist und ob sich ein Neubau mehr lohnt.",
      },
      {
        q: "Wie schnell ist eine Überarbeitung fertig?",
        a: "Kleinere Überarbeitungen sind oft in wenigen Tagen erledigt, umfangreichere in wenigen Wochen. Den Zeitplan stimmen wir vor dem Start ab.",
      },
      {
        q: "Bleiben meine Google-Platzierungen erhalten?",
        a: "Darauf achte ich. Adressen bleiben, wo es geht, gleich; wo sie sich ändern, leite ich sie dauerhaft weiter, damit die Platzierungen daran nicht verloren gehen.",
      },
      {
        q: "Arbeiten Sie remote oder vor Ort?",
        a: "Überwiegend remote, in ganz Deutschland, Österreich und der Schweiz. Vor Ort im Rhein-Main-Gebiet nach Absprache.",
      },
    ],
  },
  {
    path: "/leistungen/web-app-entwicklung",
    bereich: "web",
    /* Eigene Seite für Webanwendungen seit dem 13.10.2026. Wer ein
       Buchungssystem oder ein Kundenportal sucht, sucht nicht nach "Website",
       und die Webentwicklungsseite verkauft Firmen-Websites. Beleg ist Phoenix
       Parkservice, die Plattform aus einem Kundenmandat; die Plattform bei
       TOPEOPLE steht ausdrücklich als Arbeit beim Arbeitgeber da, nie als
       Kundenprojekt. */
    preisKurz: `Web-App ab ${euro(FESTPREIS.webApp)}, Kundenportal ab ${euro(FESTPREIS.portal)}`,
    preisText: `Festpreise für Unternehmen: eine Web-App oder ein Buchungssystem in der ersten Ausbaustufe ab ${euro(FESTPREIS.webApp)}, ein Kundenportal mit Rollen und Schnittstellen ab ${euro(FESTPREIS.portal)}. Weiterentwicklung danach läuft zu ${RATE_MIN} bis ${RATE_MAX}\u00A0€ pro Stunde. Laufende Kosten entstehen für Hosting und Datenbank; die schätzen wir vor dem Start, nicht danach. ${UST_HINWEIS}`,
    reichweiteText: REICHWEITE_FESTPREIS_TEXT,
    cta: {
      headline: "Welcher Ablauf soll endlich über eine eigene Anwendung laufen?",
      intro:
        "Beschreiben Sie, was heute per Telefon, Tabelle oder E-Mail von Hand erledigt wird. Sie bekommen innerhalb von 24 Stunden eine Einschätzung, ob sich eine eigene Anwendung lohnt oder fertige Software reicht, und welcher Festpreis realistisch ist.",
    },
    weiterlesen: [
      {
        path: "/projekte/phoenix-parkservice",
        label: "Phoenix Parkservice: Buchungsplattform und Website",
      },
      {
        path: "/projekte/crm-plattform-personalberatung",
        label: "Eigene CRM-Plattform für eine Personalberatung",
      },
      { path: "/ratgeber/website-kosten", label: "Was kostet eine Website 2026?" },
      {
        path: "/leistungen/webentwicklung",
        label: "Firmen-Website erstellen lassen und Relaunch",
      },
    ],
    flow: {
      caption: "So läuft eine Buchung",
      stages: [
        { kind: "Auslöser", title: "Ein Kunde bucht",
          text: "Online im Kundenportal statt per Telefon oder E-Mail, auch außerhalb der Geschäftszeiten." },
        { kind: "Schritt", title: "Prüfen und reservieren",
          text: "Verfügbarkeit, Preis und Pflichtangaben werden geprüft, bevor eine Buchung entsteht." },
        { kind: "Schritt", title: "Das Team sieht alles",
          text: "Die interne Verwaltung zeigt Buchungen, Status und Aufgaben an einer Stelle." },
        { kind: "Ziel", title: "Bestätigt und dokumentiert",
          text: "Bestätigung an den Kunden, Datensatz in der Datenbank, Anbindung an CRM oder Zahlungsanbieter, wo nötig." },
      ],
      alongside: "Rollen und Rechte für Kunden, Mitarbeitende und Verwaltung, dazu automatisierte Auslieferung über CI/CD statt von Hand gepflegter Server.",
    },
    badge: "Web-Apps & Buchungssysteme",
    heroBild: {
      art: "workflow",
      workflow: WORKFLOW_PHOENIX,
      ausschnitt: { klein: { ab: 2 }, gross: { ab: 1 } },
      text: "Der Buchungsablauf, den ich für Phoenix Parkservice gebaut habe, vereinfacht.",
      link: "/projekte/phoenix-parkservice",
      linkText: "Zur Fallstudie",
    },
    hero: {
      kurz: "Web-App entwickeln lassen",
      ankerLabel: "Systeme aus einer Hand",
    },
    teaser: `Buchungssysteme, Kundenportale und interne Software als eigene Web-App, ab ${euro(FESTPREIS.webApp)}. Mit Rollen, Schnittstellen und Übergabe des Quellcodes.`,
    h1: "Web-App und Buchungssystem entwickeln lassen",
    intro:
      "Wenn Buchungen per Telefon kommen und Termine in Tabellen stehen, lohnt sich oft eine eigene Webanwendung; manchmal reicht fertige Software, und das sage ich vorher. Ich entwickle Buchungssysteme, Kundenportale und interne Software als Web-App. Für Phoenix Parkservice habe ich so 15 Monate lang Website, Kundenportal und Verwaltung aus einer Hand gebaut.",
    szenarien: [
      {
        title: "Buchungssystem",
        text: "Kunden buchen online statt per Telefon, Verfügbarkeiten stimmen, und die Bestätigung geht automatisch hinaus. Bei Phoenix Parkservice liefen Buchungen so über eine eigene Plattform, statt nur über das Portal eines Dritten.",
      },
      {
        title: "Kundenportal",
        text: "Ihre Kunden sehen Buchungen, Unterlagen und Status selbst, statt anzurufen. Mit Anmeldung, Rollen und Rechten, damit jeder nur sieht, was ihn betrifft.",
      },
      {
        title: "Interne Software",
        text: "Was heute in Tabellen und E-Mails verteilt ist, läuft in einer Anwendung für Ihr Team: Aufgaben, Status und Auswertungen an einer Stelle, angebunden an die Systeme, die Sie schon haben.",
      },
    ],
    leistungen: [
      "Individuelle Web-Apps mit Spring Boot und Angular oder mit React und Supabase",
      "Buchungs- und Verwaltungslogik mit Verfügbarkeiten, Status und Benachrichtigungen",
      "Kundenportale mit Anmeldung, Rollen und Rechten",
      "REST-APIs, Datenbankdesign und Anbindung an CRM, Zahlungsanbieter und bestehende Systeme",
      "Nutzung auf dem Telefon als Progressive Web App, wo es gebraucht wird",
      "Automatisierte Auslieferung mit Docker und CI/CD",
      "Übergabe mit Quellcode, Zugängen und Dokumentation",
    ],
    ablauf: [
      {
        title: "Abläufe aufnehmen",
        text: "Wer bucht, wer bearbeitet, wer muss was sehen. Daraus entstehen Rollen, Datenmodell und eine erste Ausbaustufe, kein Pflichtenheft für alles.",
      },
      {
        title: "Festpreis für Stufe eins",
        text: "Sie bekommen einen Festpreis für die erste Ausbaustufe, die schon im Alltag trägt. Alles Weitere planen wir, wenn sie läuft.",
      },
      {
        title: "Bauen und testen",
        text: "In sichtbaren Schritten auf einer Vorschauumgebung, getestet an Ihren echten Abläufen statt an Beispieldaten.",
      },
      {
        title: "Betrieb und Übergabe",
        text: "Automatisierte Auslieferung, Dokumentation und Quellcode bei Ihnen. Weiterentwicklung ist ein Angebot, keine Abhängigkeit.",
      },
    ],
    caseStudy: {
      stat: "3",
      statLabel: "Systeme für Phoenix Parkservice: Website, Kundenportal und interne Software",
      text: "Für Phoenix Parkservice habe ich 15 Monate lang die Buchungs- und Verwaltungssoftware entwickelt, mit Spring Boot im Backend und Angular im Frontend, dazu die erste eigene Website des Unternehmens, ausgeliefert über Docker und CI/CD. Vorher kamen alle Buchungen über das Portal eines Dritten; danach buchten Kunden direkt, mit Online-Zahlung, Kundenkonto und einer Tagesübersicht für das Team.",
      link: "/projekte/phoenix-parkservice",
      linkText: "Zur Case Study Phoenix Parkservice",
    },
    faq: [
      {
        q: "Was kostet eine Web-App oder ein Buchungssystem?",
        a: `Als Festpreis für Unternehmen: eine Web-App oder ein Buchungssystem in der ersten Ausbaustufe ab ${euro(FESTPREIS.webApp)}, ein Kundenportal mit Rollen und Schnittstellen ab ${euro(FESTPREIS.portal)}. ${UST_HINWEIS} Den genauen Betrag nenne ich, sobald Abläufe, Rollen und Schnittstellen feststehen; Weiterentwicklung danach läuft zu ${RATE_MIN} bis ${RATE_MAX}\u00A0€ pro Stunde.`,
      },
      {
        q: "Lohnt sich eine eigene Anwendung oder reicht fertige Software?",
        a: "Wenn eine fertige Software Ihren Ablauf abbildet, ist sie fast immer günstiger, und dann sage ich das. Eine eigene Anwendung lohnt sich, wenn Ihr Ablauf das ist, was Sie von anderen unterscheidet, oder wenn heute mehrere Werkzeuge nur mit Handarbeit zusammenhalten.",
      },
      {
        q: "Welche Technik setzen Sie ein?",
        a: "Für größere Plattformen Spring Boot und Java im Backend mit Angular im Frontend, für schlankere Anwendungen React mit Supabase. Ausgeliefert wird mit Docker und CI/CD. Die Wahl richtet sich nach Ihren Anforderungen und danach, was Ihr Team später selbst betreuen kann.",
      },
      {
        q: "Gehört mir der Quellcode?",
        a: "Ja. Sie bekommen Quellcode, Zugänge und Dokumentation. Die Weiterentwicklung kann ich übernehmen, muss ich aber nicht: Die Anwendung ist so gebaut, dass auch jemand anderes daran weiterarbeiten kann.",
      },
      {
        q: "Wie lange dauert die Entwicklung?",
        a: "Eine erste Ausbaustufe, die im Alltag trägt, ist je nach Rollen und Schnittstellen in einigen Wochen bis wenigen Monaten fertig. Danach wächst die Anwendung in Stufen mit, statt dass alles auf einmal geplant wird.",
      },
      {
        q: "Arbeiten Sie remote oder vor Ort?",
        a: "Überwiegend remote, in ganz Deutschland, Österreich und der Schweiz. Vor Ort im Rhein-Main-Gebiet nach Absprache.",
      },
    ],
  },
  {
    path: "/leistungen/ki-agenten-entwicklung",
    bereich: "ki",
    preisText:
      `${RATE_MIN} bis ${RATE_MAX}\u00A0€ pro Stunde für die Entwicklung. Dazu kommen laufende Modellkosten je Anfrage, die vom eingesetzten Modell und vom Umfang der Eingaben abhängen. Beides wird vorher abgeschätzt, damit der Betrieb später keine Überraschung ist.`,
    /* Eigener Schluss statt der allgemeinen Frage nach dem Prozess.
       Wer diese Seite zu Ende liest, hat eine bestimmte Frage im Kopf,
       und die ist auf jeder der sieben Seiten eine andere. */
    cta: {
      headline: "Welche Aufgabe soll ein Agent für Sie übernehmen?",
      intro:
        "Beschreiben Sie sie so genau wie möglich, samt der Stelle, an der ein Mensch übernehmen muss. Sie bekommen innerhalb von 24 Stunden eine Einschätzung, ob ein Agent dafür trägt.",
    },
    weiterlesen: [
      { path: "/leistungen/chatbot-entwicklung", label: "KI-Chatbot entwickeln lassen" },
      { path: "/ratgeber/n8n-vs-make-vs-zapier", label: "n8n, Make und Zapier im Vergleich" },
      { path: "/ratgeber/n8n-freelancer-kosten", label: "Was kostet ein n8n Freelancer?" },
    ],
    flow: {
      caption: "So arbeitet ein Agent",
      stages: [
        { kind: "Auslöser", title: "Ein Vorgang kommt herein",
          text: "Eine mehrstufige Aufgabe, die sonst jemand von Hand durchklicken müsste." },
        { kind: "Schritt", title: "Werkzeuge mit Grenzen",
          text: "Zugriff über APIs auf klar abgegrenzte Werkzeuge, Vollzugriff ist nicht der Standardfall." },
        { kind: "Schritt", title: "Freigabe durch einen Menschen",
          text: "Freigabeschritt überall dort, wo eine Entscheidung finanzielle oder rechtliche Wirkung hat." },
        { kind: "Ziel", title: "Vorgang abgeschlossen",
          text: "Ergebnis im Zielsystem, jeder Schritt davor nachvollziehbar protokolliert." },
      ],
      alongside: "Evaluation gegen einen festen Testsatz statt Bauchgefühl, dazu Kostenkontrolle und Abbruchbedingungen gegen endlose Schleifen.",
    },
    badge: "KI-Agenten für Unternehmen",
    heroBild: {
      art: "workflow",
      workflow: WORKFLOW_VORSTELLUNG,
      ausschnitt: { klein: { ab: 3 }, gross: { ab: 2 } },
      text: "Ausschnitt aus einem echten Workflow: GPT schreibt die Vorstellung beim Kunden, verschickt wird erst nach Freigabe durch einen Menschen, rund 300 Mal im Monat.",
      link: "/projekte/recruiting-automatisierung",
      linkText: "Mehr in der Fallstudie",
    },
    hero: {
      kurz: "KI-Agenten entwickeln lassen",
      ankerLabel: "KI-Entwürfe mit Freigabe",
    },
    teaser:
      "Agenten, die mehrstufige Aufgaben übernehmen, mit klaren Grenzen, Protokoll und einem Menschen an den richtigen Stellen.",
    h1: "KI-Agenten entwickeln lassen",
    intro:
      "Ein KI-Agent ist ein System, das eine Aufgabe in mehreren Schritten selbst plant und dabei Werkzeuge benutzt, statt nur einen Text zu erzeugen. Das ist mächtig und genau deshalb heikel: Ohne klare Grenzen macht ein Agent Dinge, die niemand beauftragt hat. Ich baue Agenten mit definierten Berechtigungen, protokollierten Schritten und einem Menschen an den Stellen, an denen eine falsche Entscheidung teuer wird.",
    szenarien: [
      {
        title: "Recherche und Aufbereitung",
        text: "Der Agent sammelt Informationen aus Ihren Systemen und dem Web, prüft sie gegeneinander und liefert ein belegtes Ergebnis statt einer Behauptung.",
      },
      {
        title: "Vorgänge bearbeiten",
        text: "Anfragen werden klassifiziert, angereichert, im richtigen System angelegt und der zuständigen Person zugewiesen.",
      },
      {
        title: "Mensch an der richtigen Stelle",
        text: "Alles, was Geld kostet oder nach außen geht, läuft über eine Freigabe. Der Agent bereitet vor, ein Mensch entscheidet.",
      },
    ],
    leistungen: [
      "Agenten-Architektur mit klar abgegrenzten Werkzeugen und Berechtigungen",
      "Anbindung an Ihre Systeme über APIs, ohne Vollzugriff als Standardfall",
      "RAG-Wissensanbindung, damit Antworten aus Ihren Inhalten stammen",
      "Freigabeschritte an den Stellen mit finanzieller oder rechtlicher Wirkung",
      "Protokollierung jedes Schritts, damit Entscheidungen nachvollziehbar bleiben",
      "Evaluation gegen einen festen Testsatz statt Bauchgefühl",
      "Kostenkontrolle und Abbruchbedingungen gegen endlose Schleifen",
      "Betrieb der Umgebung: eigene MCP-Server, dazu Konten und Rechte in den angebundenen Systemen, etwa Google Workspace",
    ],
    ablauf: [
      {
        title: "Aufgabe abgrenzen",
        text: "Wir definieren genau, was der Agent darf und was nicht. Diese Grenze ist die wichtigste Entscheidung im ganzen Projekt.",
      },
      {
        title: "Testsatz aufbauen",
        text: "Bevor gebaut wird, sammeln wir echte Fälle mit bekanntem richtigem Ergebnis. Ohne die lässt sich Qualität später nicht beurteilen.",
      },
      {
        title: "Bauen und messen",
        text: "Umsetzung gegen den Testsatz, mit Protokollierung jedes Schritts und harten Abbruchbedingungen.",
      },
      {
        title: "Begleitet ausrollen",
        text: "Start mit Freigabe bei jedem Schritt, dann schrittweise mehr Autonomie in den Bereichen, in denen die Ergebnisse stimmen.",
      },
    ],
    caseStudy: {
      stat: "~300",
      statLabel: "KI-Entwürfe im Monat, freigegeben von Menschen",
      text: "Bei meinem Arbeitgeber schreibt GPT aus dem Qualifizierungsformular des Recruiters die Vorstellungsmail an den Kunden, rund 300 im Monat. Sie liegt mit Lebenslauf als Entwurf in Outlook und geht erst hinaus, wenn ein Mensch sie freigibt. Gehalt, Geburtsdatum und Kontaktdaten des Kandidaten bleiben dabei außen vor.",
      link: "/projekte/recruiting-automatisierung",
      linkText: "Zur Case Study Recruiting-Automatisierung",
    },
    faq: [
      {
        q: "Was unterscheidet einen KI-Agenten von einem n8n-Workflow?",
        a: "Ein Workflow führt festgelegte Schritte in festgelegter Reihenfolge aus. Ein Agent entscheidet selbst, welche Schritte nötig sind, und benutzt dafür Werkzeuge. Für klar definierte Abläufe ist der Workflow die bessere Wahl: er ist billiger, schneller und vorhersagbar. Ein Agent lohnt sich erst, wenn der Weg zum Ziel nicht vorab feststeht.",
      },
      {
        q: "Wie verhindern Sie, dass ein Agent Unsinn anstellt?",
        a: "Über drei Dinge: enge Werkzeugrechte, sodass der Agent technisch nicht kann, was er nicht soll; Freigabeschritte überall dort, wo eine Aktion Geld kostet oder nach außen geht; und Abbruchbedingungen gegen Schleifen. Dazu kommt Protokollierung, damit im Zweifel nachvollziehbar ist, was passiert ist.",
      },
      {
        q: "Woher weiß ich, ob der Agent gut genug ist?",
        a: "Aus einem Testsatz echter Fälle mit bekanntem richtigem Ergebnis, den wir vor dem Bauen anlegen. Jede Änderung wird dagegen gemessen. Ohne diesen Testsatz bleibt die Qualitätsfrage Meinungssache, und genau daran scheitern die meisten Agentenprojekte.",
      },
      {
        q: "Welche Frameworks setzen Sie ein?",
        a: "Je nach Anforderung n8n für die Orchestrierung, LangChain für Retrieval und Werkzeuganbindung, sowie die Modell-APIs von OpenAI, Azure OpenAI und Anthropic Claude. Die Auswahl richtet sich nach Datenschutzanforderung, Kosten und Qualität, nicht nach Mode.",
      },
      {
        q: "Übernehmen Sie auch Aufbau und Betrieb der KI-Infrastruktur?",
        a: "Ja. Dazu gehören n8n in der Cloud oder selbst gehostet, Schnittstellen und eigene MCP-Server für kontrollierten KI-Zugriff auf Unternehmensdaten sowie die Konten und Rechte in den angebundenen Systemen, etwa Google Workspace. Was überwacht wird und wer im Störfall benachrichtigt wird, legen wir vor dem Start fest.",
      },
      {
        q: "Was kostet die Entwicklung eines KI-Agenten?",
        a: `${RATE_MIN} bis ${RATE_MAX}\u00A0€ pro Stunde nach Absprache und je nach Projektumfang, dazu die laufenden Modellkosten. Der ehrliche Hinweis vorweg: Für viele Aufgaben ist ein normaler Workflow die günstigere und stabilere Lösung. Das prüfen wir im Erstgespräch, bevor Sie in einen Agenten investieren.`,
      },
    ],
  },
  {
    path: "/leistungen/chatbot-entwicklung",
    bereich: "ki",
    /* Neu am 16.12.2026. Getrennt von den KI-Agenten, die Vorgänge erledigen,
       und vom Telefonassistenten, der spricht: Hier geht es um Antworten im
       Chat. Die Tabelle weiter unten sagt, wann welches davon passt. */
    preisKurz: `Chatbot für Ihre Website ab ${euro(FESTPREIS.chatbot)}`,
    preisText: `Festpreis für Unternehmen: ein Chatbot für die Website mit einer Wissensbasis aus bis zu 50 Seiten oder Dokumenten, Übergabe per Mail, Test mit 30 echten Fragen und 30 Tagen Fehlerbehebung. Weitere Kanäle wie WhatsApp, Slack oder Teams und die Anbindung an CRM oder Shop rechne ich nach Aufwand ab, ${RATE_MIN} bis ${RATE_MAX}\u00A0€ pro Stunde. Sprachmodell und Hosting zahlen Sie direkt an die Anbieter; was das bei Ihrer Zahl an Gesprächen ausmacht, rechne ich vorher aus. ${UST_HINWEIS}`,
    reichweiteText: REICHWEITE_FESTPREIS_TEXT,
    cta: {
      headline: "Welche Frage beantworten Sie am häufigsten?",
      intro:
        "Schicken Sie mir drei Fragen, die bei Ihnen immer wieder kommen. Sie bekommen innerhalb von 24 Stunden eine Einschätzung, ob ein Chatbot sie auffängt und was er kosten würde.",
    },
    weiterlesen: [
      { path: "/leistungen/ki-agenten-entwicklung", label: "KI-Agenten entwickeln lassen" },
      { path: "/leistungen/voice-ai-agenten", label: "KI-Telefonassistent für Unternehmen" },
      { path: "/leistungen/webentwicklung", label: "Website zum Festpreis" },
    ],
    flow: {
      caption: "So entsteht eine Antwort",
      stages: [
        { kind: "Auslöser", title: "Jemand stellt eine Frage",
          text: "Auf Ihrer Website, in WhatsApp oder im Team in Slack und Teams." },
        { kind: "Schritt", title: "Suche in Ihren Inhalten",
          text: "Website, PDF und FAQ. Gesucht wird nur in dem, was Sie freigegeben haben." },
        { kind: "Schritt", title: "Antwort mit Quelle",
          text: "Kurz, in Ihrem Ton und mit Verweis auf die Stelle, aus der sie stammt." },
        { kind: "Ziel", title: "Geklärt oder übergeben",
          text: "Ohne Fundstelle geht die Frage samt Verlauf an die richtige Person." },
      ],
      alongside: "Eine Liste der offenen Fragen. Sie zeigt, was Ihre Kunden auf der Website nicht finden.",
    },
    badge: "Chatbots",
    heroBild: {
      art: "livechat",
      daten: CHAT_FENSTER,
      text: "Kein Beispielbild: Diesen Chatbot habe ich gebaut, und er läuft. Er kennt nur die Inhalte dieser Website, nennt die Quelle und gibt ab, was er nicht weiß.",
    },
    hero: {
      kurz: "KI-Chatbot entwickeln lassen",
      ankerLabel: "Antworten nur aus Ihren Inhalten",
    },
    teaser: `KI-Chatbot, der nur aus Ihren Inhalten antwortet, die Quelle nennt und an einen Menschen übergibt. Festpreis ab ${euro(FESTPREIS.chatbot)}.`,
    h1: "KI-Chatbot entwickeln lassen, für Website und Team",
    intro: `Ein guter Chatbot beantwortet die Fragen, die sonst immer wieder im Postfach landen, und zwar nur aus Ihren eigenen Inhalten. Findet er dort nichts, sagt er das und gibt die Frage an einen Menschen weiter. Ich baue ihn zum Festpreis ab ${euro(FESTPREIS.chatbot)} und teste ihn vor dem Start mit echten Fragen.`,
    szenarien: [
      {
        title: "Dieselben Fragen, jeden Tag",
        text: "Öffnungszeiten, Preise, Lieferung, Ablauf: Der Chatbot antwortet sofort, auch abends und am Wochenende, und nennt die Stelle, aus der die Antwort stammt.",
      },
      {
        title: "Anfragen, die nicht verloren gehen",
        text: "Wer etwas Konkretes will, wird nach Anliegen und Kontakt gefragt. Daraus wird eine fertige Anfrage in Ihrem Postfach oder CRM.",
      },
      {
        title: "Wissen fürs Team",
        text: "Intern findet der Chatbot Antworten in Handbüchern und Prozessbeschreibungen, mit Verweis auf das Dokument und nur für die, die es sehen dürfen.",
      },
    ],
    abbildungen: [
      {
        titel: "Chatbot, Agent, Telefon oder gar keine KI?",
        bild: {
          art: "tabelle",
          daten: {
            caption: "Vier Wege, wiederkehrende Fragen abzufangen",
            columns: ["Aufgabe", "Passt, wenn"],
            rows: [
              {
                label: "KI-Chatbot",
                cells: ["Beantwortet Fragen im Chat, aus Ihren Inhalten.", "dieselben Fragen immer wieder kommen"],
              },
              {
                label: "KI-Agent",
                cells: ["Erledigt Vorgänge in Ihren Programmen.", "am Ende kein Text stehen soll, sondern ein fertiger Vorgang"],
              },
              {
                label: "KI-Telefonassistent",
                cells: ["Führt Gespräche am Telefon.", "viele anrufen und nicht alle durchkommen"],
              },
              {
                label: "Gute FAQ-Seite",
                cells: ["Steht auf der Website, ohne KI.", "es ein Dutzend Fragen sind, die sich kaum ändern"],
              },
            ],
          },
        },
      },
    ],
    leistungen: [
      "Auswertung Ihrer häufigsten Fragen aus Postfach, Telefon und Website",
      "Aufbereitung Ihrer Inhalte zur Wissensbasis (RAG): Website, PDF und FAQ",
      "Chatfenster in Ihrer Gestaltung, auf dem Handy und per Tastatur bedienbar",
      "Antworten nur aus Ihren Inhalten, mit Quelle",
      "Übergabe an einen Menschen per Mail, CRM oder Ticket, samt Verlauf",
      "Hinweis auf die KI zu Beginn und die technischen Angaben für Ihre Datenschutzerklärung",
      "Obergrenze für Anfragen und Kosten, damit der Betrieb berechenbar bleibt",
      "Test mit echten Fragen vor dem Start, danach 30 Tage Fehlerbehebung",
    ],
    ablauf: [
      {
        title: "Fragen sammeln",
        text: "Wir nehmen die 30 häufigsten Fragen aus Postfach und Telefon und halten fest, was die richtige Antwort ist. Das ist später der Test.",
      },
      {
        title: "Inhalte ordnen",
        text: "Einen Chatbot erstellen zu lassen heißt vor allem, Inhalte zu ordnen: Was fehlt oder sich widerspricht, klären wir vorher.",
      },
      {
        title: "Bauen und prüfen",
        text: "Der Chatbot beantwortet die gesammelten Fragen. Online geht er erst, wenn das Ergebnis stimmt.",
      },
      {
        title: "Starten und nachschärfen",
        text: "In den ersten Wochen lesen wir die offenen Fragen mit und ergänzen, was fehlt.",
      },
    ],
    caseStudy: {
      statLabel: "KI-Assistent im Account-Management, eingebaut in die Plattform",
      text: "In der internen Plattform der TOPEOPLE Group GmbH, meines Arbeitgebers, steckt im Account-Management ein KI-Assistent auf Basis von OpenAI, den ich entwickelt habe.",
      link: "/projekte/crm-plattform-personalberatung",
      linkText: "Zur Case Study CRM-Plattform",
    },
    faq: [
      {
        q: "Was kostet ein KI-Chatbot?",
        a: `Ein Chatbot für die Website kostet bei mir ab ${euro(FESTPREIS.chatbot)} zum Festpreis: Wissensbasis aus bis zu 50 Seiten oder Dokumenten, Übergabe per Mail, Test mit 30 echten Fragen und 30 Tage Fehlerbehebung. Dazu kommen laufende Kosten für Sprachmodell und Hosting, die Sie direkt an die Anbieter zahlen. Zum Vergleich: Allein die Einrichtung kostet bei Anbietern meist 2.000 bis 5.000\u00A0€ (Qualimero, Stand 2026), die Monatsgebühr kommt dort hinzu.`,
      },
      {
        q: "Wie lange dauert es, bis der Chatbot läuft?",
        a: "Meist zwei bis vier Wochen, gerechnet ab dem Tag, an dem Ihre Inhalte da sind. Dazu gehören die Sammlung der häufigsten Fragen, der Aufbau der Wissensbasis und der Test mit 30 echten Fragen. Online geht der Chatbot erst, wenn die Antworten stimmen.",
      },
      {
        q: "Reicht nicht ein Baukasten?",
        a: "Für einfache Fragen oft ja, und dann sage ich Ihnen das auch. Tidio kostet ab 33 US-Dollar im Monat mit 50 Gesprächen, moinAI ab 750\u00A0€ im Monat, beides bei jährlicher Zahlung (Preislisten der Anbieter, Dezember 2026). Ein eigener Chatbot lohnt sich, wenn er an Ihre Programme soll, die Daten in der EU bleiben müssen oder die Monatsgebühr auf Dauer teurer wird.",
      },
      {
        q: "Kann der Chatbot falsche Antworten geben?",
        a: "Ja, ein Sprachmodell kann sich irren. Deshalb antwortet der Chatbot nur, wenn er in Ihren Inhalten eine Fundstelle hat, und nennt sie dazu. Findet er keine, gibt er die Frage weiter. Vor dem Start prüfen wir ihn mit echten Fragen, danach lesen wir die offenen Fragen mit und bessern nach.",
      },
      {
        q: "Muss ich darauf hinweisen, dass eine KI antwortet?",
        a: "Ja. Seit dem 2. August 2026 muss für Menschen erkennbar sein, dass sie mit einem KI-System schreiben (Artikel 50 der KI-Verordnung). Der Hinweis steht deshalb als erster Satz im Chat. Eine Rechtsberatung ersetzt das nicht.",
      },
      {
        q: "Wo werden die Daten verarbeitet?",
        a: "Auf Wunsch in der EU: das Sprachmodell bei einem Anbieter mit europäischen Rechenzentren, die Wissensbasis auf Ihrem Konto oder Server. Nach Namen und Kontakt fragt der Chatbot nur, wenn jemand eine Rückmeldung möchte. Wie lange Gespräche gespeichert bleiben, legen Sie vorher fest.",
      },
      {
        q: "Geht das auch in WhatsApp, Slack oder Teams?",
        a: "Ja. Ich empfehle, mit der Website anzufangen und weitere Kanäle zu ergänzen, sobald die Antworten stimmen. In WhatsApp läuft der Chatbot über die WhatsApp Business Platform, für die Meta eigene Gebühren berechnet.",
      },
      {
        q: "In welchen Sprachen antwortet der Chatbot?",
        a: "In den Sprachen, die Ihre Kunden sprechen. Deutsch und Arabisch sind meine Muttersprachen, Englisch spreche ich verhandlungssicher; in diesen drei Sprachen prüfe ich die Antworten selbst.",
      },
    ],
  },
  {
    path: "/leistungen/voice-ai-agenten",
    bereich: "ki",
    preisText:
      `${RATE_MIN} bis ${RATE_MAX}\u00A0€ pro Stunde für die Umsetzung. Anders als bei den übrigen Leistungen kommen laufende Kosten dazu: Sprachagenten werden je Gesprächsminute abgerechnet, dazu Telefonie und Rufnummer. Was das konkret bedeutet, steht im Ratgeber zu KI-Telefonagenten.`,
    /* Eigener Schluss statt der allgemeinen Frage nach dem Prozess.
       Wer diese Seite zu Ende liest, hat eine bestimmte Frage im Kopf,
       und die ist auf jeder der sieben Seiten eine andere. */
    cta: {
      headline: "Wie viele Anrufe gehen bei Ihnen verloren?",
      intro:
        "Sagen Sie mir, wann das Telefon klingelt und niemand rangeht. Sie bekommen innerhalb von 24 Stunden eine Einschätzung, ob ein Sprachassistent das auffängt und was er im Monat wirklich kostet.",
    },
    /* Der Ratgeber zu KI-Telefonagenten zuerst: Der preisText oben verweist
       auf ihn, und bis Oktober 2026 verlinkte ihn keine einzige Seite aus dem
       Inhalt heraus. */
    weiterlesen: [
      { path: "/leistungen/chatbot-entwicklung", label: "KI-Chatbot entwickeln lassen" },
      {
        path: "/ratgeber/ki-telefonagent-kosten-recht",
        label: "KI-Telefonagent: Kosten und Rechtslage",
      },
      { path: "/ratgeber/ki-recruiting-ai-act", label: "Was der AI Act für KI-Telefonie verlangt" },
      {
        path: "/ratgeber/recruiting-mit-n8n-automatisieren",
        label: "Recruiting mit n8n automatisieren",
      },
    ],
    flow: {
      caption: "So läuft ein Anruf",
      stages: [
        { kind: "Auslöser", title: "Das Telefon klingelt",
          text: "Twilio oder WebRTC nimmt an, auch außerhalb der Bürozeiten." },
        { kind: "Schritt", title: "Zuhören und verstehen",
          text: "Speech-to-Text, dann die Antwort aus Ihren eigenen Inhalten per RAG." },
        { kind: "Schritt", title: "Antworten oder übergeben",
          text: "Text-to-Speech mit natürlicher deutscher Aussprache, mit klaren Übergabepunkten an Menschen." },
        { kind: "Ziel", title: "Gespräch dokumentiert",
          text: "CRM, ATS oder Ticketsystem, damit kein Anruf unprotokolliert bleibt." },
      ],
      alongside: "Ein Transparenzhinweis zu Gesprächsbeginn nach EU AI Act Artikel 50, dazu Auswertung der Gesprächsverläufe zur laufenden Verbesserung.",
    },
    badge: "Voice-AI & Telefonassistenten",
    heroBild: {
      art: "workflow",
      workflow: WORKFLOW_VORQUALIFIZIERUNG,
      ausschnitt: { klein: { ab: 1, bis: 3 }, gross: { ab: 1, bis: 4 } },
      text: "Ausschnitt aus einem echten Workflow: Die KI-Assistentin ruft neue Bewerber an, GPT wertet das Gespräch aus, rund 1.900 Mal im Monat.",
      link: "/projekte/recruiting-automatisierung",
      linkText: "Ganzer Workflow in der Fallstudie",
    },
    hero: {
      kurz: "Voice-AI-Telefonassistenten",
      ankerLabel: "KI-Anrufe im Monat",
    },
    teaser:
      "Sprachagenten, die Anrufe annehmen, qualifizieren und ins CRM schreiben. Mit Twilio, Speech-to-Text und Text-to-Speech.",
    h1: "KI-Telefonassistent und Voice-AI-Agenten für Unternehmen",
    intro:
      "Ein KI-Telefonassistent, auch Voice Agent oder Call Agent genannt, nimmt Anrufe für Ihr Unternehmen an, beantwortet wiederkehrende Fragen und übergibt an einen Menschen, sobald es nötig wird. Bei meinem Arbeitgeber arbeite ich an einer KI-Telefonvorqualifizierung für Bewerber mit Twilio, ElevenLabs und OpenAI: rund 1.900 automatisch ausgewertete Anrufe im Monat.",
    szenarien: [
      {
        title: "Anrufe außerhalb der Bürozeiten",
        text: "Der Agent nimmt an, erfasst Anliegen und Kontaktdaten strukturiert und legt daraus direkt einen Vorgang im CRM an.",
      },
      {
        title: "Wiederkehrende Fragen",
        text: "Öffnungszeiten, Status einer Bewerbung, Terminverschiebung: Fragen mit klarer Antwort beantwortet der Agent selbst, auf Basis Ihrer eigenen Inhalte.",
      },
      {
        title: "Saubere Übergabe",
        text: "Sobald das Anliegen unklar oder heikel wird, übergibt der Agent an einen Mitarbeiter, mit Gesprächsnotiz statt bei null.",
      },
    ],
    leistungen: [
      "Telefonie-Anbindung über Twilio und WebRTC",
      "Speech-to-Text und Text-to-Speech mit natürlicher deutscher Aussprache",
      "Gesprächslogik mit klaren Übergabepunkten an Menschen",
      "Anbindung an CRM, ATS und Ticketsystem, damit jedes Gespräch dokumentiert ist",
      "Wissensanbindung per RAG, damit Antworten aus Ihren Inhalten stammen",
      "Transparenzhinweis zu Beginn des Gesprächs (EU AI Act, Artikel 50)",
      "Auswertung der Gesprächsverläufe zur laufenden Verbesserung",
    ],
    ablauf: [
      {
        title: "Anrufgründe sortieren",
        text: "Wir schauen an, weswegen tatsächlich angerufen wird, und trennen die Fälle mit klarer Antwort von denen mit Gesprächsbedarf.",
      },
      {
        title: "Erster Anwendungsfall",
        text: "Ein einzelner, eng umrissener Anrufgrund geht zuerst live. Das zeigt schnell und günstig, ob die Qualität trägt.",
      },
      {
        title: "Integration",
        text: "Anbindung an Ihre Systeme, damit aus jedem Gespräch ein sauberer Datensatz wird statt einer Notiz im Nirgendwo.",
      },
      {
        title: "Nachschärfen",
        text: "Anhand echter Gespräche werden Formulierungen, Übergabepunkte und Erkennungsraten verbessert.",
      },
    ],
    caseStudy: {
      /* Bis 29.10.2026 stand hier eine bessere Kundenzufriedenheit durch
         angenommene Anrufe außerhalb der Bürozeiten, ohne Messung und ohne
         Beleg in den Systemen. Belegt ist die KI-Vorqualifizierung. */
      stat: "1.900",
      statLabel: "KI-Anrufe im Monat, automatisch ausgewertet",
      text: "Bei der TOPEOPLE Group GmbH, meinem Arbeitgeber, ruft eine KI-Assistentin neue Bewerber wenige Minuten nach dem Eingang an, über Twilio mit einer Stimme von ElevenLabs. GPT wertet jedes Gespräch aus und schreibt das Ergebnis ins ATS, rund 1.900 Anrufe im Monat mit unter 1 Prozent fehlgeschlagenen Läufen.",
      link: "/projekte/recruiting-automatisierung",
      linkText: "Zur Case Study Recruiting-Automatisierung",
    },
    faq: [
      {
        q: "Merken Anrufer, dass sie mit einer KI sprechen?",
        a: "Ja, und das ist Absicht. Der Agent weist zu Gesprächsbeginn darauf hin. Seit August 2026 verlangt Artikel 50 des EU AI Act ohnehin, dass Menschen erkennen können, wenn sie mit einem KI-System interagieren. Verschleierung wäre nicht nur rechtlich heikel, sie beschädigt auch das Vertrauen, sobald sie auffliegt.",
      },
      {
        q: "Was passiert, wenn die KI nicht weiterweiß?",
        a: "Dann übergibt sie. Der Übergabepunkt wird vorher festgelegt, nicht dem Modell überlassen. Der Mitarbeiter bekommt eine Zusammenfassung des bisherigen Gesprächs, sodass der Anrufer nicht alles wiederholen muss.",
      },
      {
        q: "Funktioniert das auf Deutsch zuverlässig?",
        a: "Ja. Die Erkennungsqualität für Deutsch ist inzwischen gut genug für den Produktivbetrieb. Dialekt, starke Nebengeräusche und Fachbegriffe bleiben die Schwachstellen, weshalb wir vor dem Rollout mit echten Aufnahmen aus Ihrem Umfeld testen.",
      },
      {
        q: "Was kostet ein KI-Telefonagent?",
        a: `Die Umsetzung rechne ich mit ${RATE_MIN} bis ${RATE_MAX}\u00A0€ pro Stunde nach Absprache und je nach Projektumfang ab. Dazu kommen laufende Kosten für Telefonie und Sprachmodelle, die sich pro Gesprächsminute bemessen. Beides schätzen wir vor dem Start anhand Ihres tatsächlichen Anrufaufkommens.`,
      },
      {
        q: "Bleiben die Gesprächsdaten in der EU?",
        a: "Das lässt sich so aufsetzen. Telefonie und Sprachverarbeitung können über EU-Regionen laufen, die Gesprächsdaten landen in Ihren eigenen Systemen. Wie weit das geht, hängt vom gewählten Anbieter ab; wir klären das vor der Architekturentscheidung, nicht danach.",
      },
    ],
  },
  {
    path: "/leistungen/ki-beratung",
    bereich: "ki",
    /* Neu am 07.11.2026. "ki beratung" ist mit rund 2.400 Suchen im Monat der
       größte kaufnahe KI-Begriff, und das Wort kam auf der ganzen Website nicht
       vor (Seobility, google.de, 07.11.2026). Getrennt von der Frankfurt-Seite,
       die die Umsetzung verkauft: Hier geht es um die Frage davor, wo KI sich
       überhaupt lohnt. Beraten wird von jemandem, der KI-Systeme im Betrieb
       hat, und der erste Anwendungsfall endet als Pilot zum Festpreis statt
       als Konzeptpapier. */
    pilot: true,
    preisKurz: `Pilot zum Festpreis: ${euro(FESTPREIS.pilot)}`,
    preisText: `Das Erstgespräch ist kostenlos. Beratung darüber hinaus rechne ich nach Aufwand ab, ${RATE_MIN} bis ${RATE_MAX}\u00A0€ pro Stunde; der erste Anwendungsfall als Pilot kostet ${euro(FESTPREIS.pilot)} zum Festpreis. Laufende Kosten für KI-Modelle und Werkzeuge zahlen Sie direkt an die Anbieter. ${UST_HINWEIS}`,
    cta: {
      headline: "Wo würde KI bei Ihnen Zeit sparen?",
      intro:
        "Beschreiben Sie den Ablauf in zwei Sätzen. Sie bekommen innerhalb von 24 Stunden eine Einschätzung, ob KI dafür passt oder ein normaler Workflow reicht.",
    },
    weiterlesen: [
      { path: "/leistungen/chatbot-entwicklung", label: "KI-Chatbot entwickeln lassen" },
      { path: "/leistungen/ki-automatisierung-frankfurt", label: "KI-Automatisierung in Frankfurt umsetzen lassen" },
      { path: "/leistungen/ki-agenten-entwicklung", label: "KI-Agenten entwickeln lassen" },
      { path: "/ratgeber/ki-recruiting-ai-act", label: "KI im Recruiting und der AI Act" },
      { path: "/ratgeber/n8n-kosten", label: "n8n Kosten und Preise: Lizenz, Betrieb und Umsetzung" },
    ],
    badge: "KI-Beratung",
    heroBild: {
      art: "workflow",
      workflow: ENTSCHEIDUNG_KI,
      text: "Die erste Prüfung im Erstgespräch, vereinfacht. Wo feste Regeln reichen, ist ein Workflow ohne KI billiger und verlässlicher.",
    },
    hero: {
      kurz: "KI-Beratung für Unternehmen",
      ankerLabel: "KI-Entwürfe im Monat, von Menschen freigegeben",
    },
    teaser: `KI-Beratung ohne Folienschlacht: wo KI sich lohnt, was sie kostet, Datenschutz und AI Act, und der erste Anwendungsfall als Pilot zum Festpreis von ${euro(FESTPREIS.pilot)}.`,
    h1: "KI-Beratung für Unternehmen: vom ersten Anwendungsfall zum laufenden Pilot",
    intro: `Viele Unternehmen wissen, dass KI etwas bringen könnte, aber nicht, wo. Ich finde mit Ihnen den Ablauf, in dem sie sich messbar lohnt, rechne Aufwand und laufende Kosten vor und ordne Datenschutz und AI Act ein. Danach steht kein Konzeptpapier, sondern der erste Anwendungsfall als Pilot zum Festpreis.`,
    szenarien: [
      {
        title: "Sie wissen nicht, wo KI sich lohnt",
        text: "Die Ideen reichen vom Chatbot bis zum Komplettumbau. Ich prüfe mit Ihnen die Abläufe, die oft vorkommen, und sage auch, wo ein normaler Workflow ohne KI günstiger ist.",
      },
      {
        title: "Ein KI-Werkzeug wurde gekauft, aber keiner nutzt es",
        text: "Häufig fehlt die Anbindung an die Programme, in denen gearbeitet wird. Ein Werkzeug, in das jemand Daten von Hand kopieren muss, wird bald nicht mehr geöffnet.",
      },
      {
        title: "Unsicherheit bei Datenschutz und AI Act",
        text: "Wo die Daten verarbeitet werden, was der AI Act verlangt und welche Entscheidungen ein Mensch treffen muss, klären wir vor dem Start. Eine Rechtsberatung ersetzt das nicht.",
      },
    ],
    abbildungen: [
      {
        titel: "Am Anfang steht der Ablauf, nicht das Werkzeug",
        bild: FOTO_WORKSHOP,
        text: `Zuerst sammeln wir die Abläufe, die oft vorkommen und Zeit kosten; erst danach geht es um Modelle und Programme. ${FOTO_WORKSHOP.nachweis}`,
      },
      /* Zahlen am 07.11.2026 an der Presseinformation des Bitkom geprüft
         ("Erstmals nutzt die Mehrheit der Unternehmen KI", 14.09.2026). */
      {
        titel: "Was Unternehmen ohne KI bremst",
        bild: {
          art: "balken",
          daten: {
            art: "liste",
            max: 100,
            titel: "Gründe gegen den KI-Einsatz, Unternehmen ohne KI, Mehrfachnennung",
            zeilen: [
              { label: "Fehlendes technisches Know-how", wert: 85, text: "85\u00A0%", ton: "warm" },
              { label: "Rechtliche Hürden und Unklarheiten", wert: 66, text: "66\u00A0%", ton: "warm" },
              { label: "Schwer zu kalkulierende Kosten", wert: 63, text: "63\u00A0%", ton: "warm" },
            ],
            quelle: "Bitkom, repräsentative Befragung von 603 Unternehmen ab 20 Beschäftigten, veröffentlicht am 14.09.2026. 57 Prozent der Unternehmen nutzen KI bereits.",
          },
        },
        text: "Gegen die beiden Bremsen, die sich lösen lassen, hilft ein Pilot: Das Know-how bringe ich mit, und der Preis steht vorher fest.",
      },
      {
        titel: "Wofür KI im Unternehmen taugt, und wofür nicht",
        bild: {
          art: "tabelle",
          daten: {
            caption: "Typische Abläufe im Mittelstand",
            columns: ["Eignung", "Warum"],
            rows: [
              {
                label: "Dokumente auslesen, etwa Rechnungen oder Lebensläufe",
                cells: [
                  { text: "gut geeignet", ton: "erfolg" },
                  "Aus freiem Text werden Felder; feste Regeln prüfen danach Menge, Preis oder Vollständigkeit.",
                ],
              },
              {
                label: "Texte entwerfen, etwa Antworten oder Vorstellungen",
                cells: [
                  { text: "gut, mit Freigabe", ton: "erfolg" },
                  "Der Entwurf spart die meiste Zeit; ein Mensch gibt frei, bevor etwas hinausgeht.",
                ],
              },
              {
                label: "Anrufe annehmen und vorsortieren",
                cells: [
                  { text: "geeignet, mit Hinweis", ton: "akzent" },
                  "Funktioniert bei klaren Fragen. Dass eine KI spricht, muss erkennbar sein (Art. 50 KI-Verordnung).",
                ],
              },
              {
                label: "Entscheidungen über Menschen, etwa Absagen oder Rangfolgen",
                cells: [
                  { text: "nur mit Mensch", ton: "warm" },
                  "Die Entscheidung bleibt bei einem Menschen (Art. 22 DSGVO); KI darf vorbereiten, nicht entscheiden.",
                ],
              },
              {
                label: "Rechnen und feste Regeln",
                cells: [
                  { text: "keine KI nötig", ton: "leise" },
                  "Ein normaler Workflow ist billiger, schneller und liefert jedes Mal dasselbe Ergebnis.",
                ],
              },
            ],
          },
        },
        text: "Aus meiner Praxis, vereinfacht. Was im Einzelfall gilt, klären wir im Erstgespräch.",
      },
    ],
    leistungen: [
      "Bestandsaufnahme: welche Abläufe oft vorkommen, Zeit kosten und mit welchen Daten sie arbeiten",
      "Bewertung jedes Anwendungsfalls nach Nutzen, Aufwand, laufenden Kosten und Risiko",
      "Kostenrechnung für Modelle und Lizenzen, mit Rechenzentren in der EU, wo es nötig ist",
      "Einordnung zu DSGVO und AI Act, mit Hinweis, wo eine Rechtsberatung nötig ist",
      "Der erste Anwendungsfall als Pilot zum Festpreis, getestet mit Ihren echten Daten",
      "Einweisung des Teams in den neuen Ablauf und Übergabe mit Dokumentation",
    ],
    ablauf: [
      {
        title: "Erstgespräch",
        text: "30 Minuten, kostenlos. Sie schildern die Abläufe, die Zeit kosten; ich sage, wo KI passt und wo nicht.",
      },
      {
        title: "Bewertung",
        text: "Die aussichtsreichsten Fälle nach Nutzen, Aufwand, laufenden Kosten und Risiko. Ehrlich, auch wenn die Antwort „noch nicht“ lautet.",
      },
      {
        title: "Pilot",
        text: `Der beste Fall wird als Pilot zum Festpreis von ${euro(FESTPREIS.pilot)} umgesetzt und mit Ihren echten Daten getestet.`,
      },
      {
        title: "Ausbau",
        text: "Mit Zahlen aus dem Pilot entscheiden Sie, ob und wie es weitergeht, nicht mit einer Prognose.",
      },
    ],
    caseStudy: {
      stat: "300",
      statLabel: "KI-Entwürfe für Vorstellungsmails im Monat bei meinem Arbeitgeber, jeder vor dem Versand von einem Menschen freigegeben",
      text: "Bei der TOPEOPLE Group, meinem Arbeitgeber, entwirft eine KI rund 300 Vorstellungsmails im Monat; verschickt wird erst nach Freigabe durch einen Recruiter. Dazu wertet eine KI-Telefonvorqualifizierung, an der ich arbeite, rund 1.900 Anrufe im Monat aus. Stand Oktober 2026.",
      link: "/projekte/recruiting-automatisierung",
      linkText: "Zur Case Study KI-Vorqualifizierung",
    },
    faq: [
      {
        q: "Was kostet eine KI-Beratung?",
        a: `Das Erstgespräch ist kostenlos. Weitere Beratung rechne ich nach Aufwand ab, ${RATE_MIN} bis ${RATE_MAX}\u00A0€ pro Stunde. Der erste Anwendungsfall als Pilot kostet ${euro(FESTPREIS.pilot)} zum Festpreis, mit Test, Übergabe und 30 Tagen Fehlerbehebung. ${UST_HINWEIS}`,
      },
      {
        q: "Brauchen wir zuerst eine KI-Strategie?",
        a: "Selten. Eine Strategie ohne laufenden Anwendungsfall bleibt Papier. Sinnvoller ist ein Pilot an einem Ablauf, der oft vorkommt; die Zahlen daraus sind die Grundlage für alles Weitere.",
      },
      {
        q: "Was verlangt der AI Act von uns?",
        a: "Für die meisten Anwendungen im Mittelstand vor allem Transparenz, etwa den Hinweis, dass ein Kunde mit einer KI spricht (Art. 50 KI-Verordnung). Strenger wird es, wenn KI über Menschen entscheidet, zum Beispiel bei der Bewerberauswahl. Was das konkret heißt, steht im Ratgeber zum AI Act; eine Rechtsberatung ersetzt das nicht.",
      },
      {
        q: "Wo werden unsere Daten verarbeitet?",
        a: "Wo es nötig ist, in der EU: Modelle über Anbieter mit europäischen Rechenzentren, n8n auf Ihrem Konto oder Ihrem eigenen Server. Welche Daten ein Modell überhaupt sieht, legen wir vor dem Start fest.",
      },
      {
        q: "Bieten Sie KI-Schulungen an?",
        a: "Keine Kurse mit Zertifikat. Wer einen Pilot mit mir umsetzt, bekommt eine Einweisung in den neuen Ablauf für das Team, das damit arbeitet. Ein Zertifikat verlangt auch das Gesetz nicht: Artikel 4 der KI-Verordnung verpflichtet Unternehmen seit der Änderung durch die Verordnung (EU) 2026/1744 vom Juli 2026 nur noch, die KI-Kompetenz ihrer Beschäftigten zu unterstützen; ein bestimmtes Niveau muss niemand garantieren.",
      },
      {
        q: "Arbeiten Sie remote?",
        a: "Ja, überwiegend, in ganz Deutschland, Österreich und der Schweiz. Vor Ort im Rhein-Main-Gebiet nach Absprache.",
      },
    ],
  },
  {
    path: "/leistungen/ki-automatisierung-frankfurt",
    bereich: "ki",
    pilot: true,
    /* Eigener Schluss statt der allgemeinen Frage nach dem Prozess.
       Wer diese Seite zu Ende liest, hat eine bestimmte Frage im Kopf,
       und die ist auf jeder der sieben Seiten eine andere. */
    cta: {
      headline: "Wo soll KI bei Ihnen wirklich Arbeit abnehmen?",
      intro:
        "Schreiben Sie mir den Anwendungsfall, nicht die Technik. Wenn KI sich dafür nicht rechnet, sage ich das, bevor wir anfangen.",
    },
    weiterlesen: [
      { path: "/ratgeber/n8n-freelancer-kosten", label: "Was kostet ein n8n Freelancer?" },
      { path: "/ratgeber/n8n-vs-make-vs-zapier", label: "n8n, Make und Zapier im Vergleich" },
      { path: "/leistungen/ki-agenten-entwicklung", label: "KI-Agenten entwickeln lassen" },
    ],
    flow: {
      caption: "So läuft eine KI-Automatisierung",
      stages: [
        { kind: "Auslöser", title: "Eine Anfrage kommt an",
          text: "Aus einem Formular, einem Anruf oder einem System, das eine Entscheidung braucht." },
        { kind: "Schritt", title: "Kontext aus Ihren Inhalten",
          text: "RAG und LangChain holen die Passagen, auf die sich die Antwort stützen soll." },
        { kind: "Schritt", title: "Modell und Prüfung",
          text: "OpenAI, Azure OpenAI oder Claude erzeugen die Ausgabe, Guardrails prüfen sie." },
        { kind: "Ziel", title: "Ergebnis im System",
          text: "Antwort, CRM-Eintrag oder Ticket, n8n als Rückgrat dahinter." },
      ],
      alongside: "PII- und DSGVO-Schutz, RBAC, Audit-Logging und Evaluation gegen einen festen Testsatz. Dazu KPI- und ROI-Tracking, damit der Nutzen messbar bleibt.",
    },
    badge: "KI & LLM Spezialist · Frankfurt",
    heroBild: {
      art: "workflow",
      workflow: WORKFLOW_LEBENSLAUF,
      ausschnitt: { klein: { ab: 2 }, gross: { ab: 1 } },
      text: "Ausschnitt aus einem echten Workflow bei meinem Arbeitgeber: Lebensläufe lesen, auch eingescannte, die Angaben mit GPT ordnen und im Firmenlayout zurück ins ATS legen.",
      link: "/projekte/recruiting-automatisierung",
      linkText: "Mehr in der Fallstudie",
    },
    hero: {
      kurz: "KI-Automatisierung",
      ankerLabel: "KI-Anrufe im Monat",
    },
    teaser:
      "GPT- und LLM-Lösungen, RAG-Systeme und Voice-AI, die Prozesse übernehmen statt nur zu demonstrieren. DSGVO-konform aufgesetzt.",
    h1: "KI-Automatisierung für Unternehmen in Frankfurt",
    intro:
      "Ich entwickle KI-Lösungen, die echte Geschäftsprozesse übernehmen: GPT- und LLM-Integrationen, RAG-Systeme, Voice-AI-Agenten und automatisierte Abläufe. Als AI Automation Manager bei meinem Arbeitgeber in Frankfurt arbeite ich an einer KI-Telefonvorqualifizierung, die rund 1.900 Anrufe im Monat automatisch auswertet. Dieselbe Praxis bringe ich in Ihr Projekt, DSGVO-konform und mit sauberen Guardrails.",
    szenarien: [
      {
        title: "LLM-Lösungen mit Substanz",
        text: "GPT-Integrationen mit OpenAI, Azure und Anthropic Claude, die Dokumente verstehen, Daten anreichern und Antworten liefern (RAG, LangChain).",
      },
      {
        title: "Voice-AI am Telefon",
        text: "Sprachagenten auf Basis von Twilio und WebRTC mit Speech-to-Text und Text-to-Speech, zum Beispiel für Support- und Bewerberkommunikation.",
      },
      {
        title: "DSGVO & Guardrails",
        text: "PII-Schutz, Rollen- und Rechtekonzepte, Audit-Logging und Evaluation, damit KI-Lösungen auch in sensiblen Prozessen tragfähig sind.",
      },
    ],
    leistungen: [
      "GPT- und LLM-Integrationen (OpenAI, Azure OpenAI, Anthropic Claude)",
      "RAG-Systeme und LangChain-Pipelines für firmeneigenes Wissen",
      "Voice-AI-Agenten mit Twilio/WebRTC, Speech-to-Text und Text-to-Speech",
      "Prozessautomatisierung mit n8n und Zapier als Rückgrat der KI-Workflows",
      "Prompt Engineering, Evaluation und Qualitätssicherung von LLM-Ausgaben",
      "LLM-Guardrails: PII/DSGVO, RBAC, Audit-Logging",
      "KPI- und ROI-Tracking, damit der Nutzen messbar bleibt",
    ],
    ablauf: [
      {
        title: "Use-Case-Analyse",
        text: "Wir identifizieren die Prozesse, in denen KI wirklich Zeit oder Kosten spart, und priorisieren nach Aufwand und Nutzen.",
      },
      {
        title: "Prototyp",
        text: "Ein funktionierender Prototyp mit Ihren echten Daten zeigt schnell, was die Lösung leistet, bevor Sie groß investieren.",
      },
      {
        title: "Produktivbetrieb",
        text: "Ausbau zum stabilen System mit Guardrails, Monitoring und Evaluation, integriert in Ihre bestehenden Tools.",
      },
      {
        title: "Messen & Skalieren",
        text: "KPI-Tracking zeigt den Effekt in Zahlen. Danach skalieren wir auf weitere Prozesse, nach Absprache und Bedarf.",
      },
    ],
    caseStudy: {
      stat: "1.900",
      statLabel: "KI-Anrufe im Monat, automatisch ausgewertet",
      text: "Bei meinem Arbeitgeber, einer Frankfurter Personalberatung, ruft eine KI-Assistentin neue Bewerber wenige Minuten nach dem Eingang an. GPT wertet jedes Gespräch aus und schreibt das Ergebnis ins ATS, rund 1.900 Anrufe im Monat mit unter 1 Prozent fehlgeschlagenen Läufen.",
      link: "/projekte/recruiting-automatisierung",
      linkText: "Zur Case Study Recruiting-Automatisierung",
    },
    faq: [
      {
        q: "Was kostet KI-Automatisierung?",
        a: `Mein Stundensatz liegt bei ${RATE_MIN} bis ${RATE_MAX}\u00A0€ nach Absprache und je nach Projektumfang. Ein Prototyp für einen klar umrissenen Use Case ist oft überschaubar; den konkreten Rahmen besprechen wir in einem kostenlosen Erstgespräch.`,
      },
      {
        q: "Ist der Einsatz von GPT und Co. DSGVO-konform möglich?",
        a: "Ja, mit der richtigen Architektur: Azure OpenAI mit EU-Verarbeitung, PII-Filterung vor dem Modellaufruf, Rollen- und Rechtekonzepte und Audit-Logging. Ich habe solche Guardrails in produktiven Systemen etabliert.",
      },
      {
        q: "Was ist ein RAG-System und wann brauche ich es?",
        a: "RAG (Retrieval-Augmented Generation) verbindet ein Sprachmodell mit Ihrem eigenen Wissen, etwa Dokumenten oder Datenbanken. Das Modell antwortet dann auf Basis Ihrer Inhalte statt aus dem Allgemeinwissen. Sinnvoll ist das überall dort, wo Antworten firmenspezifisch und belegbar sein müssen.",
      },
      {
        q: "Arbeiten Sie nur mit Unternehmen in Frankfurt?",
        a: "Nein. Frankfurt und das Rhein-Main-Gebiet sind mein Standort, vor Ort bin ich dort schnell verfügbar. Remote betreue ich Projekte in ganz Deutschland und international.",
      },
      {
        /* "ki agentur" hat 1.000 Suchen im Monat (Seobility, 26.10.2026); wer
           eine Agentur sucht, soll den Freelancer als ehrliche Alternative
           finden, ohne dass die Seite sich als Agentur ausgibt. */
        q: "Sind Sie eine KI-Agentur?",
        a: "Nein, ich arbeite als Freelancer. Für Sie heißt das: Wer berät, setzt auch selbst um, ohne Projektleitung dazwischen und ohne Agenturaufschlag. Braucht ein Vorhaben ein ganzes Team, sage ich das im Erstgespräch offen.",
      },
      {
        q: "Wie schnell sehe ich erste Ergebnisse?",
        a: "Mit einem fokussierten Prototyp meist innerhalb weniger Wochen. Ich arbeite iterativ: erst ein Use Case produktiv, dann skalieren.",
      },
      {
        q: "Welche Modelle und Anbieter setzen Sie ein?",
        a: "OpenAI, Azure OpenAI und Anthropic Claude, je nach Anforderung an Datenschutz, Kosten und Qualität. Die Auswahl treffen wir gemeinsam anhand Ihres Use Cases, nach Absprache auch mit anderen Anbietern.",
      },
    ],
  },
  {
    path: "/leistungen/hubspot-integration",
    bereich: "automatisierung",
    /* Eigener Schluss statt der allgemeinen Frage nach dem Prozess.
       Wer diese Seite zu Ende liest, hat eine bestimmte Frage im Kopf,
       und die ist auf jeder der sieben Seiten eine andere. */
    cta: {
      headline: "Welche Systeme sprechen bei Ihnen nicht miteinander?",
      intro:
        "Nennen Sie mir die beiden Enden und was dazwischen heute von Hand passiert. Sie bekommen innerhalb von 24 Stunden eine Einschätzung, wie die Anbindung aussehen würde.",
    },
    weiterlesen: [
      {
        path: "/ratgeber/recruiting-mit-n8n-automatisieren",
        label: "Recruiting mit n8n automatisieren",
      },
      { path: "/ratgeber/n8n-freelancer-kosten", label: "Was kostet ein n8n Freelancer?" },
    ],
    flow: {
      caption: "So läuft die Synchronisation",
      stages: [
        { kind: "Auslöser", title: "Ein Datensatz ändert sich",
          text: "In HubSpot oder im ATS, gemeldet per Webhook statt per nächtlichem Export." },
        { kind: "Schritt", title: "Abgleich und Dublettenprüfung",
          text: "Feld-Mapping und Datenqualitätsregeln, bevor irgendetwas geschrieben wird." },
        { kind: "Schritt", title: "Anreicherung",
          text: "GPT qualifiziert Leads oder ergänzt fehlende Felder, wo es den Vertrieb entlastet." },
        { kind: "Ziel", title: "Beide Seiten aktuell",
          text: "HubSpot, RecruitCRM und Personio bidirektional, ohne Doppeleingabe." },
      ],
      alongside: "OAuth2 und JWT für die Authentifizierung, dazu Rate-Limit- und Retry-Strategien mit Monitoring. APIs antworten nicht immer, und genau dann entscheidet sich, ob Daten verloren gehen.",
    },
    badge: "HubSpot & CRM Integrationen",
    heroBild: {
      art: "workflow",
      workflow: WORKFLOW_HUBSPOT,
      text: "So lief der Abgleich zwischen HubSpot und RecruitCRM bei meinem Arbeitgeber, bis die eigene Plattform HubSpot abgelöst hat. Vereinfacht.",
      link: "/projekte/crm-plattform-personalberatung",
      linkText: "Zur Fallstudie CRM-Plattform",
    },
    hero: {
      kurz: "HubSpot- und CRM-Integration",
      ankerLabel: "Leads übernommen",
    },
    teaser:
      "HubSpot, RecruitCRM und Personio sauber angebunden: REST, Webhooks, OAuth2, Rate-Limit- und Retry-Strategien.",
    h1: "HubSpot Integration und CRM-Automatisierung",
    intro:
      "Ich verbinde HubSpot mit Ihren übrigen Systemen: ATS, Recruiting-Tools, interne Datenbanken oder Websites. Leads, Kandidaten und Deals fließen automatisch dorthin, wo sie gebraucht werden: CRM-Automatisierung ohne Doppeleingaben. Bei meinem Arbeitgeber habe ich den HubSpot-Import der eigenen Plattform gebaut, die HubSpot abgelöst hat: 16.000 übernommene Leads.",
    szenarien: [
      {
        title: "Daten-Synchronisation",
        text: "Leads, Kandidaten und Deals werden zwischen HubSpot, ATS und internen Tools automatisch synchron gehalten.",
      },
      {
        title: "Workflow-Automatisierung",
        text: "Follow-ups, Benachrichtigungen und Übergaben zwischen Vertrieb und Recruiting laufen automatisch an.",
      },
      {
        title: "Stabile APIs",
        text: "Saubere REST- und Webhook-Anbindungen mit OAuth2, Rate-Limit- und Retry-Strategien, die auch bei Lastspitzen halten.",
      },
    ],
    leistungen: [
      "HubSpot-Anbindung an ATS- und Recruiting-Systeme (RecruitCRM, Personio)",
      "Bidirektionale Daten-Synchronisation für Leads, Kandidaten und Deals",
      "REST-API- und Webhook-Integrationen mit OAuth2/JWT",
      "Workflow-Automatisierung in und um HubSpot, auch mit n8n und Zapier",
      "Web-Formulare mit Validierung und Routing direkt in Ihr CRM",
      "Monitoring, Fehlerbehandlung, Rate-Limit- und Retry-Strategien",
      "GPT-Anreicherung von CRM-Daten, zum Beispiel Lead-Qualifizierung",
    ],
    ablauf: [
      {
        title: "System-Analyse",
        text: "Wir klären, welche Systeme welche Daten führen und wo heute manuell übertragen wird.",
      },
      {
        title: "Datenmodell & Mapping",
        text: "Festlegen, welches System die führende Quelle ist und wie Felder gemappt werden. Das verhindert Datenchaos von Anfang an.",
      },
      {
        title: "Integration",
        text: "Umsetzung der Schnittstellen mit Fehlerbehandlung und Monitoring, getestet mit echten Daten.",
      },
      {
        title: "Betrieb & Ausbau",
        text: "Dokumentierte Übergabe, nach Absprache mit Wartung und schrittweisem Ausbau weiterer Automatisierungen.",
      },
    ],
    caseStudy: {
      /* Bis 29.10.2026 im Präsens ("halte ich HubSpot und RecruitCRM
         permanent synchron"), obwohl HubSpot da schon abgelöst und gekündigt
         war. Jetzt in der Vergangenheit, mit dem Umzug als belegter Zahl. */
      stat: "16.000",
      statLabel: "Leads aus HubSpot in die eigene Plattform übernommen",
      text: "Bei der TOPEOPLE Group GmbH, meinem Arbeitgeber, habe ich HubSpot und RecruitCRM synchron gehalten: Leads, Kandidaten und Deals flossen automatisch, abgesichert durch Rate-Limit- und Retry-Strategien. Als die eigene Plattform den Vertrieb übernahm, habe ich die 16.000 Leads aus HubSpot dorthin übertragen; HubSpot ist seitdem gekündigt.",
      link: "/projekte/crm-plattform-personalberatung",
      linkText: "Zur Case Study CRM-Plattform",
    },
    faq: [
      {
        q: "Was kostet eine HubSpot-Integration?",
        a: `Mein Stundensatz liegt bei ${RATE_MIN} bis ${RATE_MAX}\u00A0€ nach Absprache und je nach Projektumfang. Eine einzelne Anbindung ist oft in wenigen Tagen umgesetzt; komplexe bidirektionale Synchronisationen kalkuliere ich nach einem kostenlosen Erstgespräch.`,
      },
      {
        q: "Welche Systeme haben Sie bereits an HubSpot angebunden?",
        a: "Unter anderem RecruitCRM und Personio sowie eigene Web-Formulare und interne Tools, jeweils über REST-APIs, Webhooks und OAuth2.",
      },
      {
        q: "Wie stellen Sie sicher, dass keine Daten verloren gehen?",
        a: "Mit klarem Mapping, idempotenten Workflows, Retry-Strategien bei API-Fehlern und Monitoring mit Alerts. Fehlerfälle landen in einer Queue statt im Nirwana.",
      },
      {
        q: "Können Sie auch die HubSpot-Workflows selbst optimieren?",
        a: "Ja. Neben der technischen Integration richte ich auch Workflow-Automatisierung in HubSpot ein, zum Beispiel Lead-Routing, Follow-up-Sequenzen und automatische Übergaben zwischen Teams.",
      },
      {
        q: "Arbeiten Sie remote oder vor Ort?",
        a: "Beides, nach Absprache. Standort Frankfurt am Main, vor Ort im Rhein-Main-Gebiet, remote deutschlandweit und international.",
      },
    ],
  },
  {
    path: "/leistungen/geo-seo-optimierung",
    bereich: "web",
    /* Seit 07.11.2026 auf "Generative Engine Optimization" ausgerichtet: rund
       1.300 Suchen im Monat (Seobility, google.de), und der ausgeschriebene
       Begriff kam auf der Seite nicht vor. llms.txt wird nicht mehr als
       Leistung angeboten; was dazu belegt ist, steht in der FAQ. */
    cta: {
      headline: "Werden Sie gefunden, wenn jemand Ihr Problem beschreibt?",
      intro:
        "Schreiben Sie mir, wonach Ihre Kunden suchen und was sie stattdessen finden. Sie bekommen innerhalb von 24 Stunden eine Einschätzung, ob das eine Frage der Inhalte, der Technik oder der Auffindbarkeit für KI-Assistenten ist.",
    },
    weiterlesen: [
      { path: "/leistungen/webentwicklung", label: "Firmen-Website erstellen lassen und Relaunch" },
      { path: "/projekte/maflats", label: "Website-Relaunch für MA-Flats" },
      {
        path: "/projekte/phoenix-parkservice",
        label: "Phoenix Parkservice: 35\u00A0% mehr organischer Traffic",
      },
      { path: "/ratgeber/website-relaunch", label: "Website-Relaunch ohne Ranking-Verlust" },
    ],
    flow: {
      caption: "So entsteht Sichtbarkeit",
      stages: [
        { kind: "Befund", title: "Messen statt raten",
          text: "Search Console, Bing Webmaster Tools, Ladezeiten unter Drosselung und die Frage, welche Seiten Crawler überhaupt zu sehen bekommen." },
        { kind: "Schritt", title: "Technik in Ordnung bringen",
          text: "Serverseitiges Rendern, saubere Weiterleitungen, Sitemap, strukturierte Daten und Zugang für die Crawler der KI-Anbieter." },
        { kind: "Schritt", title: "Zitierfähig schreiben",
          text: "Ein Absatz pro Frage, der für sich steht, Zahlen mit Quelle und Datum und überall dieselben Angaben zur Firma." },
        { kind: "Ziel", title: "In beiden Welten auffindbar",
          text: "In Google und Bing über die Suchergebnisse, in ChatGPT, Perplexity und den KI-Übersichten von Google über zitierte Absätze." },
      ],
      alongside: "Gemessen wird vorher und nachher, mit denselben Werkzeugen unter denselben Bedingungen. Eine Zahl ohne Messbedingung ist keine.",
    },
    badge: "Generative Engine Optimization",
    heroBild: {
      art: "workflow",
      workflow: ENTSCHEIDUNG_GEO,
      text: "Vereinfacht. An jeder Weiche setzt die Arbeit an: Zugang für die Crawler, Aufnahme in den Index und Absätze, die eine Frage mit Zahl und Quelle beantworten.",
    },
    hero: {
      kurz: "GEO- und SEO-Optimierung",
      ankerLabel: "SEO-Wertung bei maflats.de",
    },
    teaser:
      "Generative Engine Optimization (GEO) und SEO: in Google und in den KI-Antworten von ChatGPT, Perplexity und Google genannt werden, gemessen vor und nach der Arbeit.",
    h1: "Generative Engine Optimization (GEO): in Google und KI-Antworten gefunden werden",
    intro:
      "Generative Engine Optimization, kurz GEO, sorgt dafür, dass ChatGPT, Perplexity und die KI-Übersichten von Google Ihre Firma nennen, wenn jemand Ihr Problem beschreibt. Die Grundlage ist dieselbe wie bei SEO. Ich bringe beides in Ordnung und messe vorher und nachher.",
    szenarien: [
      { title: "Die Seite rankt nicht, obwohl der Inhalt gut ist",
        text: "Häufig liegt es nicht am Text, sondern daran, dass Crawler ohne JavaScript eine leere Seite sehen, Weiterleitungen im Kreis laufen oder jede Unterseite denselben Titel trägt." },
      { title: "KI-Assistenten nennen Wettbewerber, nicht Sie",
        text: "Sprachmodelle zitieren, was sie eindeutig zuordnen können. Dafür braucht es belegte Zahlen, konsistente Angaben zur Firma und Inhalte, die eine Frage vollständig beantworten." },
      { title: "Der Relaunch hat die Sichtbarkeit gekostet",
        text: "Neue Seite, alte Rankings weg. Meist fehlen Weiterleitungen der alten Adressen oder die Sitemap meldet URLs, die weiterleiten statt zu antworten." },
    ],
    /* Belege am 07.11.2026 an den Primärquellen geprüft: GEO-Studie
       (arXiv 2311.09735, Tabelle 1), Google Search Central (Leitfaden vom
       10.07.2026), Bing Webmaster Blog (10.02.2026), Search-Console-Blog
       (03.06.2026), Doku von OpenAI, Perplexity und Anthropic. */
    abbildungen: [
      {
        titel: "Gefragt wird nicht mehr nur Google",
        bild: FOTO_KI_ASSISTENTEN,
        text: `Gemini, Claude, ChatGPT: Viele Fragen landen heute zuerst bei einem KI-Assistenten, und der antwortet mit wenigen Quellen statt mit zehn Links. ${FOTO_KI_ASSISTENTEN.nachweis}`,
      },
      {
        titel: "SEO und GEO im Vergleich",
        bild: {
          art: "tabelle",
          daten: {
            caption: "Was gleich bleibt und was dazukommt",
            columns: ["SEO", "GEO"],
            rows: [
              { label: "Ziel", cells: ["ein Platz in den Suchergebnissen", "eine Nennung in der KI-Antwort, mit Link"] },
              { label: "Wer liest mit", cells: ["Googlebot und Bingbot", "dieselben, dazu OAI-SearchBot, PerplexityBot und Claude-SearchBot"] },
              { label: "Was zählt", cells: ["die Seite als Ganzes", "auch einzelne Absätze, etwa bei Perplexity und Copilot"] },
              { label: "Messen", cells: ["Search Console: Klicks, Suchanfragen, Position", "Search Console: Impressionen in KI-Übersichten; Bing: Zitate in Copilot"] },
              { label: "Bringt nichts", cells: ["Keyword-Stuffing", "Keyword-Stuffing und llms.txt als Ersatz für Inhalte"] },
            ],
          },
        },
        text: "Für Google ist GEO nach eigener Aussage weiterhin SEO, ohne zusätzliche Anforderungen (Google Search Central, Stand Juli 2026). Den Unterschied machen die anderen Assistenten und die Messung.",
      },
      {
        titel: "Was in der GEO-Studie wirkte",
        bild: {
          art: "balken",
          daten: {
            art: "liste",
            titel: "Anteil einer Quelle an der KI-Antwort, nachdem ihr Text geändert wurde",
            zeilen: [
              { label: "Wörtliche Zitate aus glaubwürdigen Quellen", wert: 27.2, text: "+41\u00A0%", ton: "erfolg" },
              { label: "Statistiken ergänzt", wert: 25.2, text: "+31\u00A0%", ton: "erfolg" },
              { label: "Flüssiger formuliert", wert: 24.7, text: "+28\u00A0%", ton: "akzent" },
              { label: "Quellen angegeben", wert: 24.6, text: "+27\u00A0%", ton: "akzent" },
              { label: "Ohne Änderung", wert: 19.3, text: "Ausgangswert", ton: "leise" },
              { label: "Keyword-Stuffing", wert: 17.7, text: "−8\u00A0%", ton: "warm" },
            ],
            quelle: "Aggarwal u. a., KDD 2024, Tabelle 1: Position-Adjusted Word Count, Ausgangswert 19,3. Laborversuch von 2023 mit GPT-3.5 und 1.000 Testfragen; ob er für heutige Assistenten gilt, ist nicht belegt.",
          },
        },
        text: "Der Versuch, der dem Begriff seinen Namen gab. Belegte Aussagen halfen, eingestreute Suchbegriffe schadeten.",
      },
    ],
    leistungen: [
      "Technisches Audit: Indexierung, Weiterleitungen, Sitemap, Ladezeiten mobil unter Drosselung",
      "Serverseitiges Rendern oder Vorab-Erzeugung, damit Crawler ohne JavaScript Inhalte sehen",
      "Strukturierte Daten für Person, Dienstleistung, Artikel und Navigationspfade",
      "Zugang für die Crawler von OpenAI, Perplexity und Google prüfen: robots.txt und Bot-Schutz",
      "Zitierfähige Inhalte: ein Absatz pro Frage, Zahlen mit Quelle und Datum",
      "Mehrsprachigkeit mit hreflang, sauber und symmetrisch statt halb gepflegt",
      "Inhaltsarbeit: Ratgeber, die eine Suchfrage vollständig beantworten statt sie anzureißen",
      "Messung vorher und nachher: Search Console mit dem Bericht zu KI-Übersichten, Bing Webmaster Tools und Lighthouse",
    ],
    ablauf: [
      { title: "Befund", text: "Ich messe den Ist-Zustand: Was ist indexiert, was wird ausgeliefert, wie schnell lädt es mobil, was steht in der Search Console." },
      { title: "Prioritäten", text: "Nicht alles lohnt sich. Sie bekommen eine Liste nach Wirkung geteilt durch Aufwand, mit ehrlicher Einschätzung, was nichts bringt." },
      { title: "Umsetzung", text: "Technik zuerst, dann Inhalte. Jede Änderung einzeln, damit sich die Wirkung zuordnen lässt." },
      { title: "Nachmessung", text: "Dieselben Werkzeuge, dieselben Bedingungen, sechs bis zwölf Wochen später. Ohne Vergleich ist jede Verbesserung eine Behauptung." },
    ],
    caseStudy: {
      stat: "100",
      statLabel: "SEO-Wertung bei maflats.de, mobil mit Lighthouse gemessen",
      text: "Für MA-Flats habe ich maflats.de neu gebaut: elf Städte, vier Sprachen, vollständig statisch erzeugt und damit auch ohne JavaScript lesbar. Barrierefreiheit 100, SEO 100.",
      link: "/projekte/maflats",
      linkText: "Die Fallstudie im Detail",
    },
    preisText:
      `${RATE_MIN} bis ${RATE_MAX}\u00A0€ pro Stunde nach Absprache. Ein Audit hat einen absehbaren Umfang und lässt sich deshalb gut als Festpreis abbilden; die anschließende Umsetzung hängt davon ab, was der Befund ergibt. Laufende Kosten entstehen keine.`,
    faq: [
      { q: "Was ist Generative Engine Optimization (GEO)?",
        a: "GEO heißt, Inhalte so aufzubereiten, dass KI-Assistenten wie ChatGPT, Perplexity oder die KI-Übersichten von Google sie als Quelle nennen. Der Begriff stammt aus einer Studie von Forschern aus Princeton und dem IIT Delhi (Aggarwal u. a., KDD 2024): Wörtliche Zitate aus glaubwürdigen Quellen erhöhten dort den Anteil einer Seite an der Antwort um 41 Prozent, ergänzte Statistiken um 31 Prozent, Keyword-Stuffing senkte ihn um 8 Prozent. Gemessen wurde 2023 im Labor, mit GPT-3.5 und 1.000 Testfragen." },
      { q: "Was ist der Unterschied zwischen GEO und SEO?",
        a: "Bei Google kaum einer: Optimierung für die KI-Suche ist laut Google weiterhin SEO, für KI-Übersichten und KI-Modus gibt es keine zusätzlichen Anforderungen (Google Search Central, Stand Juli 2026). Dazu kommen drei Dinge. Die Crawler der KI-Anbieter müssen die Seite lesen dürfen, Absätze sollten für sich verständlich sein, weil Perplexity und Copilot einzelne Abschnitte bewerten, und Erwähnungen auf anderen Seiten zählen: Bei Software-Fragen stammten in einer KI-Suche mit GPT 73 Prozent der Quellen aus unabhängigen Seiten wie Tests und Fachmedien, bei Google 45 Prozent (University of Toronto, Preprint vom September 2025, Daten aus den USA)." },
      { q: "Wie misst man, ob GEO wirkt?",
        a: "Seit Juni 2026 zeigt die Google Search Console in einem eigenen Bericht, wie oft Seiten in KI-Übersichten und im KI-Modus erscheinen, allerdings nur als Impressionen, ohne Klicks. Die Bing Webmaster Tools zählen seit Februar 2026, wie oft Copilot eine Seite zitiert und bei welchen Suchanfragen. Für ChatGPT und Perplexity gibt es keine solche Konsole; dort bleiben Stichproben und die Verweise in der Webanalyse." },
      { q: "Wie lange dauert es, bis man etwas sieht?",
        a: "Technische Korrekturen wirken innerhalb weniger Wochen, sobald Google neu gecrawlt hat. Inhaltliche Arbeit braucht zwei bis drei Monate, bis sich Platzierungen stabilisieren. Wer schnellere Ergebnisse verspricht, verkauft etwas anderes." },
      { q: "Bringt llms.txt überhaupt etwas?",
        a: "Für die Sichtbarkeit nach heutigem Stand nicht. Google ignoriert die Datei nach eigener Aussage, sie hilft und schadet dort nicht (Google Search Central, Juli 2026). Ahrefs fand bei 137.210 Domains, dass 97 Prozent der vorhandenen Dateien im Mai 2026 kein einziges Mal abgerufen wurden. Diese Website hat eine, weil sie fast nichts kostet; als Maßnahme verkaufe ich sie nicht. Wichtiger sind belegte Zahlen im Fließtext und überall dieselben Angaben zur Firma." },
      { q: "Muss die Seite dafür neu gebaut werden?",
        a: "Meistens nicht. Vieles lässt sich an einer bestehenden Seite beheben. Nur wenn die Grundlage das Rendern für Crawler unmöglich macht, ist ein Neubau der günstigere Weg, und das sage ich vorher." },
      { q: "Arbeiten Sie auch außerhalb Deutschlands?",
        a: "Ja. Überwiegend remote, in ganz Deutschland, Österreich und der Schweiz. Mehrsprachige Auftritte mit hreflang sind ein regelmäßiger Teil der Arbeit." },
    ],
  },
  {
    path: "/leistungen/recruiting-automatisierung",
    bereich: "automatisierung",
    /* Eigener Schluss statt der allgemeinen Frage nach dem Prozess.
       Wer diese Seite zu Ende liest, hat eine bestimmte Frage im Kopf,
       und die ist auf jeder der sieben Seiten eine andere. */
    cta: {
      headline: "Wie viele Stunden kostet Sie eine Stelle bis zum Vertrag?",
      intro:
        "Beschreiben Sie kurz Ihren Ablauf und welches Bewerbermanagement Sie nutzen. Sie bekommen innerhalb von 24 Stunden eine Einschätzung, was sich davon automatisieren lässt und was beim Menschen bleiben muss.",
    },
    weiterlesen: [
      { path: "/ratgeber/ki-recruiting-ai-act", label: "KI im Recruiting und der AI Act" },
      {
        path: "/ratgeber/recruiting-mit-n8n-automatisieren",
        label: "Recruiting mit n8n automatisieren",
      },
      { path: "/ratgeber/n8n-freelancer-kosten", label: "Was kostet ein n8n Freelancer?" },
    ],
    flow: {
      caption: "So läuft eine Bewerbung durch",
      stages: [
        { kind: "Auslöser", title: "Bewerbung geht ein",
          text: "Über Web-Formular, Jobbörse oder E-Mail, in jedem Fall an derselben Stelle." },
        { kind: "Schritt", title: "Parsen und anreichern",
          text: "Lebenslauf-Parsing mit GPT, Dublettenprüfung und Datenqualitätsregeln im ATS." },
        { kind: "Schritt", title: "Vorqualifizieren und terminieren",
          text: "Screening nach Ihren Kriterien, Kalenderanbindung, Erinnerungen und Nachfassen." },
        { kind: "Ziel", title: "Status gepflegt",
          text: "RecruitCRM, Personio oder HubSpot, mit Reporting über den ganzen Funnel." },
      ],
      alongside: "Ein DSGVO-Konzept für Bewerberdaten mit Löschfristen, Rollen und Audit-Logging. Bewerberdaten sind der Fall, in dem Datenschutz nicht verhandelbar ist.",
    },
    badge: "Recruiting & ATS Automatisierung",
    heroBild: {
      art: "workflow",
      workflow: WORKFLOW_BEWERBUNG,
      text: "Echter Workflow bei meinem Arbeitgeber: Bewerbungen über die Website, mit Dublettenprüfung und Verteilung auf die Recruiter, rund 50 im Monat.",
      link: "/projekte/recruiting-automatisierung",
      linkText: "Mehr in der Fallstudie",
    },
    hero: {
      kurz: "Recruiting-Automatisierung",
      ankerLabel: "KI-Anrufe im Monat",
    },
    teaser:
      "Bewerbungseingang, Screening, Terminierung und Statuspflege automatisiert. Der Bereich, in dem ich täglich arbeite.",
    h1: "Recruiting-Automatisierung mit n8n und ATS-Anbindung",
    intro:
      "Recruiting ist der Prozess, in dem ich täglich automatisiere: Bei meinem Arbeitgeber ruft eine KI-Telefonvorqualifizierung neue Bewerber wenige Minuten nach dem Eingang an, rund 1.900 Anrufe im Monat. Eingang, Vorqualifizierung, Vorstellung und Absage verbinde ich über RecruitCRM, Personio oder HubSpot, ohne Copy-and-paste.",
    szenarien: [
      {
        title: "Bewerbungen ohne Copy-and-paste",
        text: "Eingehende Bewerbungen landen automatisch im ATS, mit geparsten Lebenslaufdaten, Dublettenprüfung und passender Zuordnung zur Vakanz.",
      },
      {
        title: "Vorqualifizierung mit GPT",
        text: "Profile werden gegen die Anforderungen geprüft, angereichert und mit einer nachvollziehbaren Begründung eingestuft, statt nur nach Stichworten gefiltert.",
      },
      {
        title: "Kommunikation, die nicht liegen bleibt",
        text: "Eingangsbestätigungen, Terminvorschläge, Erinnerungen und Absagen laufen automatisch und im richtigen Ton, inklusive Voice-AI für Rückrufe.",
      },
    ],
    leistungen: [
      "Anbindung von RecruitCRM, Personio und HubSpot über REST und Webhooks",
      "Lebenslauf-Parsing und Datenanreicherung mit GPT-Modellen",
      "Automatische Dublettenprüfung und Datenqualitätsregeln im ATS",
      "Terminierung mit Kalenderanbindung, Erinnerungen und Nachfassen",
      "Statuspflege und Reporting über den gesamten Funnel",
      "Voice-AI-Agenten für Erstkontakt und Rückfragen (Twilio, STT/TTS)",
      "DSGVO-Konzept für Bewerberdaten: Löschfristen, Rollen, Audit-Logging",
    ],
    ablauf: [
      {
        title: "Funnel aufnehmen",
        text: "Wir gehen Ihren Recruiting-Prozess Schritt für Schritt durch und markieren, wo Zeit verloren geht und wo Daten doppelt erfasst werden.",
      },
      {
        title: "Priorisieren",
        text: "Der Schritt mit dem größten Zeitverlust kommt zuerst. Sie bekommen eine Aufwandsschätzung, bevor gebaut wird.",
      },
      {
        title: "Umsetzen",
        text: "Aufbau in n8n mit Anbindung an Ihr ATS, getestet mit echten Bewerbungen und abgesichert gegen API-Ausfälle.",
      },
      {
        title: "Ausrollen",
        text: "Übergabe an Ihr Team mit Dokumentation, danach schrittweise Erweiterung auf die nächsten Prozessschritte.",
      },
    ],
    caseStudy: {
      stat: "1.900",
      statLabel: "KI-Anrufe im Monat, automatisch ausgewertet",
      text: "Bei der TOPEOPLE Group GmbH in Frankfurt, meinem Arbeitgeber, ruft eine KI-Assistentin neue Bewerber wenige Minuten nach dem Eingang an, vorher geschah das meist am selben Tag. Dazu kommen rund 300 Vorstellungsmails im Monat als fertiger Entwurf zur Freigabe und 500 bis 1.500 automatische Absagen.",
      link: "/projekte/recruiting-automatisierung",
      linkText: "Zur Case Study Recruiting-Automatisierung",
    },
    faq: [
      {
        q: "Welche ATS- und CRM-Systeme können Sie anbinden?",
        a: "Produktiv angebunden habe ich RecruitCRM, Personio und HubSpot, dazu Stripe, Slack, Calendly und DocuSeal. Grundsätzlich lässt sich jedes System mit einer REST-API oder Webhooks anbinden. Wenn eine API fehlt, prüfen wir vorab, ob ein Export- oder E-Mail-basierter Weg tragfähig ist.",
      },
      {
        q: "Was passiert mit Bewerberdaten im Sinne der DSGVO?",
        a: "Bewerberdaten sind besonders sensibel. n8n lässt sich self-hosted betreiben, sodass die Daten Ihre Infrastruktur nicht verlassen. Dazu kommen Löschfristen, ein Rollen- und Rechtekonzept und Audit-Logging. Für KI-Schritte lässt sich Azure OpenAI mit EU-Verarbeitung einsetzen, mit PII-Filterung vor dem Modellaufruf.",
      },
      {
        q: "Ersetzt die Automatisierung meine Recruiter?",
        a: "Nein, und das ist auch nicht das Ziel. Automatisiert werden die Schritte ohne Urteilsanteil: Daten erfassen, Dubletten prüfen, Termine koordinieren, Status pflegen. Die Entscheidung über Kandidaten bleibt beim Menschen. Der Gewinn ist, dass Recruiter wieder Zeit für Gespräche haben.",
      },
      {
        q: "Was kostet Recruiting-Automatisierung?",
        a: `Mein Stundensatz liegt bei ${RATE_MIN} bis ${RATE_MAX}\u00A0€ nach Absprache und je nach Projektumfang. Ein einzelner Workflow, etwa der automatisierte Bewerbungseingang, ist meist in wenigen Tagen produktiv. Eine durchgängige Kette über den ganzen Funnel dauert je nach Systemlandschaft einige Wochen.`,
      },
      {
        q: "Wie messe ich, ob sich das gelohnt hat?",
        a: "Vor dem Start halten wir fest, wie lange die betroffenen Schritte heute dauern und wie oft sie anfallen. Nach dem Rollout stehen dieselben Kennzahlen im Reporting. Ohne diese Ausgangsmessung ist jede Prozentzahl hinterher wertlos.",
      },
    ],
  },
  {
    path: "/leistungen/linkedin-automatisierung",
    bereich: "automatisierung",
    cta: {
      headline: "Wie viel Zeit kostet Sie LinkedIn im Monat?",
      intro:
        "Schreiben Sie mir, wie viele Profile Sie betreuen und was daran heute Handarbeit ist. Sie bekommen innerhalb von 24 Stunden eine Einschätzung, was sich davon sinnvoll automatisieren lässt und was besser bei Menschen bleibt.",
    },
    weiterlesen: [
      { path: "/ratgeber/ki-recruiting-ai-act", label: "KI im Recruiting und die KI-Verordnung" },
      { path: "/leistungen/ki-agenten-entwicklung", label: "KI-Agenten entwickeln lassen" },
    ],
    flow: {
      caption: "So läuft ein betreutes Profil",
      stages: [
        { kind: "Grundlage", title: "Persona festlegen",
          text: "Rolle, Fachgebiet, Tonfall und Zielgruppe je Profil, dazu klare Tabuthemen. Ohne das klingt jeder Beitrag gleich." },
        { kind: "Schritt", title: "Themen planen",
          text: "Themenpools je Zielgruppe und Wochentag, damit über Wochen Abwechslung entsteht statt derselben drei Botschaften." },
        { kind: "Schritt", title: "Beiträge erzeugen und kennzeichnen",
          text: "KI schreibt aus dem Thema, Bilder werden maschinenlesbar und sichtbar als KI-generiert gekennzeichnet." },
        { kind: "Ziel", title: "Terminiert und protokolliert",
          text: "Veröffentlichung nach Zeitplan, dazu ein Bericht je Lauf: was lief, was nicht, und warum." },
      ],
      alongside: "Grenzen sind Teil des Aufbaus: Tageslimits, Themenfilter und Sperrlisten. Ein System ohne Bremse produziert früher oder später etwas, das niemand so gesagt hätte.",
    },
    badge: "LinkedIn-Automatisierung",
    heroBild: {
      art: "workflow",
      workflow: WORKFLOW_LINKEDIN,
      ausschnitt: { klein: { ab: 3 }, gross: { ab: 2 } },
      text: "So läuft ein Beitrag: Ohne Kennzeichnung als KI-Inhalt geht nichts hinaus.",
      link: "/ratgeber/ki-recruiting-ai-act",
      linkText: "Was die KI-Verordnung verlangt",
    },
    hero: {
      kurz: "LinkedIn-Automatisierung",
      ankerLabel: "Kennzeichnung nach IPTC-Standard",
    },
    teaser:
      "Mehrere Profile mit eigener Persona, geplanten Themen und KI-Beiträgen, die als solche gekennzeichnet sind.",
    h1: "LinkedIn-Automatisierung für Unternehmen und Teams",
    intro:
      "Wer mehrere LinkedIn-Profile bespielt, etwa für Geschäftsführung, Vertrieb und Teams, verbringt damit schnell mehrere Stunden pro Woche, und am Ende klingen alle gleich. Ich baue Systeme mit eigener Persona je Profil, Themen nach Redaktionsplan und gekennzeichneten KI-Beiträgen. Die Kontrolle bleibt bei Ihnen.",
    szenarien: [
      { title: "Mehrere Profile, eine Handschrift",
        text: "Wenn Vertrieb, Recruiting und Geschäftsführung dasselbe posten, merkt es die Zielgruppe. Je Profil eine eigene Persona löst das, ohne dass jemand dreimal schreibt." },
      { title: "Der Redaktionsplan reißt nach drei Wochen ab",
        text: "Themenpools nach Zielgruppe und Wochentag halten die Abwechslung, auch wenn niemand Zeit hat, sich etwas auszudenken." },
      { title: "KI-Inhalte ohne Kennzeichnung",
        text: "Die KI-Verordnung verlangt für synthetische Inhalte eine erkennbare Kennzeichnung. Handarbeit vergisst das zuverlässig, ein System nicht." },
    ],
    leistungen: [
      "Persona je Profil: Rolle, Fachgebiet, Tonfall, Zielgruppe und ausdrückliche Tabuthemen",
      "Redaktionsplanung mit Themenpools nach Zielgruppe und Wochentag",
      "KI-geschriebene Beiträge aus dem jeweiligen Thema, in der Sprache der Zielgruppe",
      "Kennzeichnung erzeugter Bilder: maschinenlesbar in den Metadaten nach IPTC-Standard und sichtbar im Bild",
      "Bildverwaltung mit Benachrichtigung, bevor der Vorrat ausgeht",
      "Zeitplanung mit Streuung, damit nichts im Takt einer Maschine erscheint",
      "Themenfilter und Sperrlisten, damit unpassende Inhalte gar nicht erst in die Auswahl geraten",
      "Bericht je Lauf: was passiert ist, was übersprungen wurde und warum",
    ],
    ablauf: [
      { title: "Persona schärfen", text: "Wir legen je Profil fest, wer da spricht, worüber, in welchem Ton und worüber ausdrücklich nicht." },
      { title: "Aufbau", text: "Themenpools, Zeitplan, Kennzeichnung und Berichte werden eingerichtet und an einem Profil erprobt." },
      { title: "Probelauf", text: "Zunächst mit Freigabe vor jeder Veröffentlichung. Sie sehen, was das System vorschlägt, bevor irgendetwas online geht." },
      { title: "Betrieb", text: "Erst wenn die Vorschläge sitzen, läuft es nach Plan. Berichte bleiben, damit Sie jederzeit sehen, was geschehen ist." },
    ],
    caseStudy: {
      statLabel: "Jedes erzeugte Bild wird maschinenlesbar und sichtbar als KI-Inhalt gekennzeichnet",
      text: "In einem laufenden Aufbau betreue ich mehrere Profile mit je eigener Persona, getrennten Themenpools und eigenem Zeitplan. Die Kennzeichnung erzeugter Bilder passiert automatisch beim Veröffentlichen, in den Metadaten und sichtbar im Bild. Ohne Kennzeichnung wird nichts veröffentlicht.",
      link: "/ratgeber/ki-recruiting-ai-act",
      linkText: "Was die KI-Verordnung verlangt",
    },
    preisText:
      `${RATE_MIN} bis ${RATE_MAX}\u00A0€ pro Stunde für den Aufbau. Der Umfang hängt vor allem an der Zahl der Profile und daran, wie klar die Personas schon sind. Laufende Kosten entstehen für die eingesetzten Sprachmodelle, abgerechnet je Beitrag; das lässt sich vorher abschätzen.`,
    faq: [
      { q: "Ist das mit den Regeln von LinkedIn vereinbar?",
        a: "Das hängt davon ab, was automatisiert wird. Inhalte vorbereiten, planen und veröffentlichen ist unkritisch, dafür gibt es offizielle Schnittstellen. Alles, was darüber hinaus im Namen eines Kontos handelt, sollte man bewusst entscheiden und eng begrenzen. Wir klären das vor dem Aufbau, nicht danach." },
      { q: "Merkt man den Beiträgen an, dass sie von einer KI stammen?",
        a: "Wenn man nichts dagegen tut, ja. Deshalb gehören Persona, Tonfall und eine Liste verbotener Floskeln zum Aufbau. Und die Kennzeichnung ist ohnehin Pflicht: erzeugte Bilder werden als solche markiert." },
      { q: "Wer entscheidet, was veröffentlicht wird?",
        a: "Sie. Der Probelauf verlangt Freigabe vor jeder Veröffentlichung, und auch danach lässt sich das jederzeit wieder einschalten. Jeder Lauf wird protokolliert." },
      { q: "Wie viele Profile lassen sich betreuen?",
        a: "Technisch beliebig viele, praktisch begrenzt die Persona-Arbeit. Jedes zusätzliche Profil braucht eine eigene Stimme, sonst entsteht genau der Einheitsbrei, den das System vermeiden soll." },
      { q: "Was passiert, wenn ein Lauf ausfällt?",
        a: "Der Zustand wird über Läufe hinweg mitgeführt, ausgefallene Läufe sind eingeplant. Das Tagesziel bleibt auch dann erreichbar, wenn nur ein Teil der Termine zustande kommt." },
    ],
  },
  {
    path: "/leistungen/n8n-automatisierung-oesterreich",
    bereich: "automatisierung",
    /* Eigene Seite für Österreich seit dem 13.10.2026. Im August bewusst
       verworfen, weil eine Domain von sieben Tagen keinen Puffer gegen den
       Eindruck einer Doorway-Seite hatte, mit Wiedervorlage ab rund 100
       österreichischen Impressionen im Monat. Im Oktober standen 252
       Impressionen aus Österreich in drei Monaten, dazu rund 290 auf Suchen
       mit "Wien", ohne einen einzigen Klick.

       Deshalb eine Seite, und nur eine: ausdrücklich remote, ohne erfundene
       Kunden, mit Inhalten, die nur für Österreich gelten (Rechnung, DSG,
       Termine in Wien). Szenarien, Liste und Fragen sind bewusst andere als
       auf der n8n-Seite. Keine Seiten für weitere Städte.

       Steht als letzte Leistung, damit sie nie unter die fünf auf der
       Startseite rückt. */
    preisText: `${RATE_MIN} bis ${RATE_MAX}\u00A0€ pro Stunde, für Auftraggeber in Österreich derselbe Satz wie in Deutschland, abgerechnet in Euro. Für Unternehmen mit UID-Nummer stelle ich netto in Rechnung, die Umsatzsteuer schuldet nach dem Reverse-Charge-Verfahren der Auftraggeber. Klar umrissene Workflows und Integrationen gehen auch zum Festpreis.`,
    reichweiteText:
      "Der Standort ist Frankfurt am Main. Für Unternehmen in Wien und ganz Österreich läuft die Zusammenarbeit remote, in derselben Zeitzone und auf Deutsch; Termine vor Ort klären wir mit Aufwand und Reise vorher.",
    cta: {
      headline: "Welcher Ablauf kostet Ihr Team die meiste Zeit?",
      intro:
        "Beschreiben Sie ihn in zwei Sätzen, mit den Systemen, die daran hängen. Sie bekommen innerhalb von 24 Stunden eine Einschätzung, ob n8n dafür das richtige Werkzeug ist, per E-Mail oder in einem Videotermin.",
    },
    weiterlesen: [
      {
        path: "/leistungen/n8n-automatisierung",
        label: "n8n Freelancer und Experte für Workflow-Automatisierung",
      },
      { path: "/ratgeber/n8n-freelancer-kosten", label: "Was kostet ein n8n Freelancer?" },
      { path: "/ratgeber/n8n-vs-make-vs-zapier", label: "n8n, Make und Zapier im Vergleich" },
    ],
    badge: "n8n für Wien und Österreich · remote",
    heroBild: {
      art: "workflow",
      workflow: WORKFLOW_VORQUALIFIZIERUNG,
      ausschnitt: { klein: { bis: 2 }, gross: { bis: 3 } },
      text: "Ausschnitt aus einem echten Workflow: die KI-Vorqualifizierung neuer Bewerber bei meinem Arbeitgeber in Frankfurt, rund 1.900 Anrufe im Monat.",
      link: "/projekte/recruiting-automatisierung",
      linkText: "Ganzer Workflow in der Fallstudie",
    },
    hero: {
      kurz: "n8n für Österreich (remote)",
      ankerLabel: "aktive Workflows",
    },
    teaser:
      "n8n-Workflows für Unternehmen in Wien und ganz Österreich, remote aus Frankfurt: derselbe Satz, Rechnung in Euro, Datenschutz nach DSGVO wie in Deutschland.",
    h1: "n8n Freelancer und Beratung für Wien und Österreich",
    intro:
      "Für Unternehmen in Wien und ganz Österreich berate ich zu n8n und baue Workflow-Automatisierungen: Tools verbinden, Abläufe beschleunigen, KI dort einbinden, wo sie messbar Arbeit abnimmt. Die Zusammenarbeit läuft remote aus Frankfurt, in derselben Zeitzone und auf Deutsch. Was für Österreich anders ist, Rechnung und Datenschutz, steht auf dieser Seite.",
    szenarien: [
      {
        title: "Remote in derselben Zeitzone",
        text: "Abstimmung per Video, Zugriff auf Ihre Systeme über die üblichen Freigaben, Übergabe dokumentiert. Automatisierung braucht keinen Schreibtisch im selben Büro, wohl aber feste Ansprechzeiten, und die sind dieselben wie bei Ihnen.",
      },
      {
        title: "Rechnung ohne Umwege",
        text: "Abgerechnet wird in Euro zum selben Satz wie in Deutschland. Für Unternehmen mit österreichischer UID-Nummer stelle ich netto in Rechnung, die Umsatzsteuer läuft über das Reverse-Charge-Verfahren.",
      },
      {
        title: "Datenschutz wie gewohnt",
        text: "Die DSGVO gilt in Österreich wie in Deutschland, ergänzt um das österreichische Datenschutzgesetz. n8n lässt sich auf Ihrer eigenen Infrastruktur betreiben, sodass Prozessdaten Ihr Unternehmen nicht verlassen.",
      },
    ],
    leistungen: [
      "n8n-Workflows für Unternehmen in Österreich, self-hosted oder in der Cloud",
      "Betrieb auf Ihrer Infrastruktur oder bei einem Anbieter mit Rechenzentrum in der EU",
      "Anbindung Ihrer Systeme über REST-APIs und Webhooks, auch CRM und ATS",
      "KI-Schritte im Workflow mit EU-Verarbeitung und PII-Filterung",
      "Abstimmung per Video, Übergabe mit Dokumentation",
      "Termine vor Ort in Wien nach Absprache",
    ],
    ablauf: [
      {
        title: "Videotermin",
        text: "Wir gehen Ihren Ablauf und die beteiligten Systeme durch, kostenlos und ohne Vorbereitung auf Ihrer Seite.",
      },
      {
        title: "Angebot in Euro",
        text: "Sie bekommen einen Workflow-Entwurf mit Aufwandsschätzung, als Fest- oder Stundenpreis, mit den Angaben, die Ihre Buchhaltung für das Reverse-Charge-Verfahren braucht.",
      },
      {
        title: "Umsetzung remote",
        text: "Ich baue und teste mit Ihren echten Daten. Zugriffe laufen über Freigaben, die Sie vergeben und jederzeit wieder entziehen können.",
      },
      {
        title: "Übergabe",
        text: "Dokumentation, Monitoring und Fehlerbehandlung, auf Wunsch mit laufender Betreuung.",
      },
    ],
    caseStudy: {
      stat: "60+",
      statLabel: "aktive n8n-Workflows, produktiv in Frankfurt",
      text: "Bei der TOPEOPLE Group GmbH in Frankfurt, meinem Arbeitgeber, laufen über 60 aktive n8n-Workflows mit über 40.000 Ausführungen im Monat, vom Bewerbungseingang bis zur KI-Telefonvorqualifizierung. Referenzen aus Österreich habe ich noch keine, die Werkzeuge und die Arbeitsweise sind dieselben.",
      link: "/projekte/recruiting-automatisierung",
      linkText: "Zur Case Study Recruiting-Automatisierung",
    },
    faq: [
      {
        q: "Arbeiten Sie auch vor Ort in Wien?",
        a: "Nach Absprache, ja. Automatisierungsprojekte laufen fast vollständig remote, deshalb ist ein Termin vor Ort die Ausnahme. Wenn er sinnvoll ist, etwa zum Start, klären wir Aufwand und Reise vorher.",
      },
      {
        q: "Wie wird für Unternehmen in Österreich abgerechnet?",
        a: `In Euro, zum selben Satz wie in Deutschland: ${RATE_MIN} bis ${RATE_MAX}\u00A0€ pro Stunde oder als Festpreis. Für Unternehmen mit UID-Nummer stelle ich netto in Rechnung, die Umsatzsteuer schuldet nach dem Reverse-Charge-Verfahren Ihr Unternehmen. Die Rechnung trägt dafür beide UID-Nummern und den entsprechenden Hinweis.`,
      },
      {
        q: "Gilt für Unternehmen in Österreich dieselbe DSGVO?",
        a: "Ja. Die DSGVO gilt in der ganzen EU unmittelbar, in Österreich ergänzt durch das Datenschutzgesetz, zuständig ist die österreichische Datenschutzbehörde. Für die Automatisierung heißt das dasselbe wie in Deutschland: Daten nur dort verarbeiten, wo es nötig ist, und n8n bei Bedarf auf eigener Infrastruktur betreiben.",
      },
      {
        q: "Gilt der EU AI Act auch in Österreich?",
        a: "Ja. Er ist eine EU-Verordnung und gilt in Österreich wie in Deutschland. Wo ein KI-System direkt mit Menschen spricht, verlangt Artikel 50 seit August 2026 einen deutlichen Hinweis darauf.",
      },
      {
        q: "Bieten Sie auch reine n8n-Beratung an, ohne Umsetzung?",
        a: `Ja. Manche Unternehmen brauchen zuerst eine Einschätzung: welcher Ablauf sich lohnt, ob n8n das richtige Werkzeug ist und was Betrieb und Wartung kosten. Die Beratung rechne ich nach Aufwand zu ${RATE_MIN} bis ${RATE_MAX}\u00A0€ pro Stunde ab; das Erstgespräch ist kostenlos.`,
      },
      {
        q: "Haben Sie Referenzen aus Österreich?",
        a: "Noch nicht. Meine Belege stammen aus Deutschland, vor allem aus dem Recruiting bei meinem Arbeitgeber, wo eine KI-Telefonvorqualifizierung, an der ich arbeite, rund 1.900 Anrufe im Monat auswertet. Die Werkzeuge und die Arbeitsweise sind für ein Unternehmen in Wien dieselben.",
      },
      {
        q: "Was kostet ein n8n Freelancer in Österreich?",
        a: `Belastbare Durchschnittswerte nur für Österreich gibt es nicht: Der Freelancer-Kompass 2026 weist für IT-Freelancer im DACH-Raum einen Median von 95\u00A0€ pro Stunde aus, ohne nach Ländern zu trennen. Mein Satz liegt bei ${RATE_MIN} bis ${RATE_MAX}\u00A0€ pro Stunde, unabhängig vom Sitz des Auftraggebers.`,
      },
    ],
  },
];

/* Die fünf Leistungen im ersten Bild der Startseite, aus jedem Bereich
   mindestens eine. tests/startseite-bereiche.test.js prüft das. */
export const HERO_PFADE = [
  "/leistungen/ki-agenten-entwicklung",
  "/leistungen/webentwicklung",
  "/leistungen/web-app-entwicklung",
  "/leistungen/n8n-automatisierung",
  "/leistungen/geo-seo-optimierung",
];

export function getLeistung(path) {
  const item = LEISTUNGEN.find((l) => l.path === path);
  if (!item) {
    throw new Error(`No Leistung content defined for "${path}"`);
  }
  return item;
}
