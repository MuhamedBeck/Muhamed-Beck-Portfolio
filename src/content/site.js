// Identity and contact details, in one place.
//
// These strings were previously repeated across the navbar, footer, hero,
// contact section, hire form, legal pages and three JSON-LD blocks. That is a
// problem beyond tidiness: an LLM or a search engine confirms that a person,
// a profile and a business are the same entity by matching these values against
// each other and against LinkedIn, GitHub and directory listings. Inconsistent
// spellings are the usual reason an assistant cannot answer "who is X".
//
// Keep byte-identical with the Impressum and with every external profile.

export const PERSON = {
  name: "Muhamed Nur Beck",
  shortName: "Muhamed Beck",
  jobTitles: ["AI Automation Manager", "Full-Stack Developer"],
  employer: "TOPEOPLE Group GmbH",
  city: "Frankfurt am Main",
  region: "Hessen",
  countryCode: "DE",
};

export const CONTACT = {
  email: "muhamed@muhamedbeck.com",
  // E.164 for tel: hrefs and schema; the display form is separate so the
  // markup and the structured data cannot drift apart.
  phone: "+4917666008485",
  phoneDisplay: "+49 176 66008485",
};

/**
 * mailto-Verweis mit Betreff.
 *
 * Der Betreff ist die einzige Herkunftsangabe, die eine Mail von dieser Seite
 * mitbringt. Die Adresse steht auch auf LinkedIn und in den Verzeichnissen,
 * und Mails von dort tragen ihn nicht. So lässt sich im Posteingang ohne jedes
 * Tracking unterscheiden, woher eine Anfrage kam. Im Oktober 2026 kamen die
 * ersten beiden Anfragen per Mail, und niemand konnte das sagen.
 *
 * Bewusst nicht im Impressum und in der Datenschutzerklärung verwendet: Eine
 * rechtliche Mitteilung ist keine Anfrage.
 *
 * @param {string} [betreff] Aus ui.mailBetreff der jeweiligen Sprache.
 */
export const mailtoHref = (betreff) =>
  `mailto:${CONTACT.email}${betreff ? `?subject=${encodeURIComponent(betreff)}` : ""}`;

/**
 * WhatsApp-Verweis auf die Nummer aus CONTACT, wahlweise mit vorbereitetem
 * Text. wa.me verlangt die Nummer nur aus Ziffern, ohne Plus.
 *
 * @param {string} [text] vorbereiteter Text der Nachricht
 */
export const whatsappHref = (text) =>
  `https://wa.me/${CONTACT.phone.replace(/\D/g, "")}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

/* Der erste Schritt seit 19.11.2026: eine kostenlose Einschätzung per Mail,
   nicht gleich ein Termin. Jeder deutsche Knopf, der auf /kontakt führt, trägt
   diesen Text, damit Knopf und Zielseite dasselbe sagen; tests/einschaetzung.test.js
   prüft das. Das Erstgespräch bleibt über die Terminbuchung erreichbar. */
export const ANFRAGE_KNOPF = "Kostenlose Einschätzung anfordern";

/* Terminbuchung für das kostenlose Erstgespräch, seit 07.11.2026.
   Cal.com Free, verbunden mit dem privaten Outlook-Kalender des Inhabers,
   angemeldet mit muhamed@muhamedbeck.com. Jede Buchung, Verschiebung und
   Absage meldet Cal.com per Webhook an /api/termin (worker/termin.js), das
   sie im privaten Archiv neben den Anfragen ablegt. */
export const BUCHUNG = {
  url: "https://cal.com/muhamedbeck/30min",
};

export const SOCIAL = {
  linkedin: "https://www.linkedin.com/in/muhamed-nur-beck",
  // Without www: github.com answers www.github.com with a 301, which Ahrefs
  // reported as a link to a redirect on every page.
  github: "https://github.com/MuhamedBeck",
  /* Öffentliches Profil, am 07.10.2026 geprüft: erreichbar ohne Anmeldung und
     index,follow. Nicht /profile/307578/form, das ist die Bearbeitungsansicht
     und leitet Fremde zum Login. */
  freelancermap: "https://www.freelancermap.de/profil/muhamed-nur-beck",
};

/** Everything a search engine should be able to confirm is the same person. */
export const SAME_AS = [
  SOCIAL.linkedin,
  SOCIAL.github,
  /* GULP und freelance.de fehlen hier bewusst. Beide Profile sind öffentlich,
     zeigen Besuchern ohne Anmeldung aber keinen Namen, und GULP trägt dazu
     noindex. Ein sameAs soll belegen, dass dort dieselbe Person steht; eine
     Seite ohne Namen kann das nicht. Die Seite /links nennt freelance.de
     trotzdem: Dort geht es um den Weg zum Profil, nicht um den Beleg. */
  SOCIAL.freelancermap,
];

// The hourly rate, in one place. Every page, FAQ, guide, llms.txt and the
// ProfessionalService priceRange (injected by prerender-meta.js) reads these
// two numbers; before 26.10.2026 the range stood as text in some thirty places.
// 90 to 135 € until 26.10.2026, 80 to 120 € until 18.12.2026, each time
// lowered at the owner's request (on 18.12.2026 by 10 %, together with every
// fixed price below). The Freelancer-Kompass 2026 puts the
// DACH median for IT freelancers at 95 € and for software and web at 90 €;
// 72 to 108 € sits around both, slightly below.
export const RATE_MIN = 72;
export const RATE_MAX = 108;

export const RATE_TEXT = `${RATE_MIN} bis ${RATE_MAX}\u00A0€ nach Absprache und je nach Projektumfang`;
// English rendering of the same rate, so the English pages do not print a
// German sentence at a reader.
export const RATE_TEXT_EN = `${RATE_MIN} to ${RATE_MAX}\u00A0€ by agreement, depending on project scope`;
// Arabic deliberately does not get a third suffix here. Its rate sentence lives
// with the rest of its page copy in src/content/ar.js, the way the Arabic case
// studies live in projects.ar.js: a suffix per locale stops scaling at three,
// and a translated sentence sitting far from the page that renders it is how
// translations drift.

/* Umsatzsteuer: Der Inhaber ist Kleinunternehmer nach § 19 UStG und berechnet
   keine Umsatzsteuer; jeder Preis auf der Website ist ein Endpreis. Das
   Impressum sagte das schon immer, die Preisangaben aber sprachen vom
   13.10. bis 27.10.2026 von "netto zuzüglich Umsatzsteuer" und
   widersprachen ihm. Alle Preisangaben lesen deshalb von hier, statt den
   Satz zu wiederholen.

   Fällt die Kleinunternehmerregel weg (Umsatz über der Grenze), sind genau
   diese beiden Konstanten zu ändern, etwa auf "zuzüglich 19 % Umsatzsteuer",
   und die Stellen zu prüfen, die einen Preis ohne Zusatz nennen; die Suche
   nach UST_ zeigt alle. Der ausführliche Satz der Dolmetscher-Seite steht
   in drei Sprachen in src/i18n/dict/dolmetscher.js unter preise.endpreise. */
export const UST_HINWEIS =
  "Als Kleinunternehmer nach § 19 UStG berechne ich keine Umsatzsteuer, alle Preise sind Endpreise.";
/** Kurzform für Tabellen- und Bildunterschriften. */
export const UST_KURZ = "Endpreise ohne Umsatzsteuer, Kleinunternehmer";

/* Festpreise für Webprojekte, für Unternehmen, am 13.10.2026 mit dem
   Inhaber festgelegt. Marktrahmen laut Anbieterseiten, also keine neutrale
   Erhebung, am selben Tag an den Quellen geprüft:
   - Firmen-Website: Freelancer 800 bis 5.000 €, Agentur 3.600 bis 18.000 €
     (RHEINSPACE, Stand 06/2026); Agentur mit 5 bis 10 Seiten 5.000 bis
     12.000 € (Adfera, Stand 10/2026).
   - Relaunch mit SEO-Migration: 8.000 bis 20.000 € (Adfera, Stand 10/2026).
   - Buchungssystem: erste Version ab 10.000 €, mit Schnittstellen ab
     20.000 € (Shopboostr, 02/2026).
   - Kundenportal: 25.000 bis 150.000 € (CodeGuides, abgerufen 10/2026).
   Seitdem dreimal auf Wunsch des Inhabers gesenkt: am 13.10.2026 von 4.900,
   6.900, 15.000 und 25.000 € um rund 25 %, am 26.10.2026 noch einmal um rund
   20 % und am 18.12.2026 alle Festpreise und der Stundensatz um 10 % auf die
   Werte unten (vorher 990, 2.900, 3.900, 7.900, 14.900 €, Pilot und Chatbot
   je 1.490 €). Marktvergleich vom selben Tag:
   Freelancer-Websites 500 bis 5.000 €, fünf Seiten meist 2.000 bis 4.000 €
   (Wix, alloq, Stand 2026). Dazu kam die Überarbeitung einer bestehenden
   Website als günstiger Einstieg. Die Preise liegen damit im Bereich der
   Freelancer, über Baukasten-Angeboten und unter Agenturen; was über den
   Grundumfang hinausgeht, läuft zum Stundensatz. Die Quellen stehen
   ausführlich im Ratgeber /ratgeber/website-kosten. Eine Stelle, damit
   Leistungsseiten, FAQ, Fallstudien, Ratgeber und llms.txt nicht
   auseinanderlaufen. */
export const FESTPREIS = {
  update: 890,
  website: 2610,
  relaunch: 3510,
  webApp: 7110,
  portal: 13410,
  /* Der bezahlte Einstieg in eine Automatisierung, vom Inhaber am 07.11.2026
     beauftragt ("mit einem sinnvollen Preis"). Ein abgegrenzter Workflow mit
     bis zu zwei Systemen, Test, Übergabe und 30 Tagen Fehlerbehebung, also
     12 bis 18 Stunden zum Stundensatz. Bis 18.12.2026 1.490 €, seitdem
     10 % weniger wie alle Festpreise. Einordnung, an 13 Preisseiten in DACH
     am 07.11.2026 geprüft: der erste Workflow ohne KI ab 500 bis 1.490 €, mit
     KI-Schritt 1.800 bis 2.500 €, fast alle netto. Als Endpreis kostet der
     Pilot einen Kunden mit Vorsteuerabzug so viel wie 1.490 € netto
     anderswo. Der KI-Schritt bleibt deshalb auf eine Aufgabe begrenzt, und
     der eigene Ratgeber nennt für eine Stufe mit einem Lieferanten schon
     "unter 1.500 €". Umfang in pilot.de.js. */
  pilot: 1340,
  /* KI-Chatbot für eine Website: Wissensbasis aus bis zu 50 Seiten oder
     Dokumenten, Übergabe per Mail, Test mit 30 echten Fragen, 30 Tage
     Fehlerbehebung. Marktrahmen laut Anbieterseiten, am 16.12.2026 gelesen:
     Einrichtung durch Anbieter meist 2.000 bis 5.000 € (Qualimero, Stand
     Q3 2026), Plattformen von 33 $ (Tidio) bis 750 € im Monat (moinAI, beide
     bei jährlicher Zahlung). Bis 18.12.2026 1.490 €. */
  chatbot: 1340,
};

/** "4.900 €", mit deutschem Tausenderpunkt wie überall auf der Seite. */
export const euro = (betrag) => `${betrag.toLocaleString("de-DE")}\u00A0€`;

/* Dolmetsch- und Übersetzungspreise, am 15.11.2026 mit dem Inhaber
   festgelegt. Anfahrt in festen Beträgen je Entfernungsstufe; Entfernungen
   ab der Frankfurter Hauptwache, Stand 15.11.2026. */
export const DOLMETSCH_PREIS = {
  vorOrtStunde: 70,
  halbeStunde: 35,
  notarStandesamt: 240,
  normzeile: 1.4,
  mindestauftrag: 30,
  messeHalbtag: 320,
  messeTag: 590,
};

export const ANFAHRT_START = "Frankfurter Hauptwache";

/* bisKm null und betrag null heißen: weiter entfernt, nach Absprache. */
export const ANFAHRT_STUFEN = [
  {
    id: "bis15",
    vonKm: 0,
    bisKm: 15,
    betrag: 0,
    orte: ["Frankfurt (ganzes Stadtgebiet)", "Offenbach", "Neu-Isenburg", "Bad Vilbel", "Eschborn", "Flughafen"],
  },
  {
    id: "bis25",
    vonKm: 15,
    bisKm: 25,
    betrag: 15,
    orte: ["Bad Homburg", "Oberursel", "Kronberg", "Hofheim", "Langen", "Hanau"],
  },
  { id: "bis35", vonKm: 25, bisKm: 35, betrag: 25, orte: ["Rüsselsheim", "Friedberg"] },
  {
    id: "bis50",
    vonKm: 35,
    bisKm: 50,
    betrag: 35,
    orte: ["Darmstadt", "Wiesbaden", "Mainz", "Bad Nauheim", "Aschaffenburg"],
  },
  { id: "weiter", vonKm: 50, bisKm: null, betrag: null, orte: ["Gießen"] },
];

/* Tausender gruppieren, ohne Intl: Prerender und Browser sollen dieselbe
   Zeichenkette liefern, unabhängig von der ICU-Ausstattung. */
const gruppiert = (ganzzahl, trenner) => String(ganzzahl).replace(/\B(?=(\d{3})+(?!\d))/g, trenner);

/**
 * Betrag in der Schreibweise der Sprache. Ganze Beträge ohne
 * Nachkommastellen, alle anderen mit genau zwei.
 *
 * de (und jede unbekannte Sprache): "1.200 €", "1,40 €"
 * en: "€1,200", "€1.40"
 * ar: "1.200 يورو", "1,40 يورو"; das Wort statt des Zeichens, weil ein
 *     neutrales Zeichen in arabischem Text die Seite wechselt.
 *
 * @param {number} betrag
 * @param {string} [locale]
 */
export const preisText = (betrag, locale = "de") => {
  const cent = Math.round(betrag * 100);
  const ganz = Math.trunc(cent / 100);
  const rest = cent % 100;
  const englisch = locale === "en";
  const zahl =
    gruppiert(ganz, englisch ? "," : ".") +
    (rest === 0 ? "" : `${englisch ? "." : ","}${String(rest).padStart(2, "0")}`);
  if (englisch) return `€${zahl}`;
  if (locale === "ar") return `${zahl}\u00A0يورو`;
  return `${zahl}\u00A0€`;
};
