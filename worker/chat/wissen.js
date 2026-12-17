// Was der Chatbot weiß, und die Suche darin.
//
// Das Wissen sind die Inhaltsdateien der Website selbst, nicht eine Kopie
// davon: Ändert sich ein Preis in site.js, kennt ihn der Chatbot mit dem
// nächsten Deploy. Jede Leistung, jede Antwort und jede Preiszeile wird ein
// kurzer Auszug mit der Adresse, unter der er steht.
//
// Gesucht wird nach Stichwörtern (BM25), nicht über Vektoren: Es sind rund
// dreihundert Auszüge, und der Überblick über alle Leistungen und Preise geht
// ohnehin bei jeder Frage mit. Fragen auf Englisch und Arabisch findet die
// kleine Wortliste unten.
import { LEISTUNGEN, PREIS_TEXT } from "../../src/content/leistungen.de.js";
import { RATGEBER } from "../../src/content/ratgeber.de.js";
import { INHALT as DOLMETSCHER } from "../../src/content/dolmetscher.de.js";
import { DOLMETSCH_RATGEBER } from "../../src/content/dolmetscher.ratgeber.de.js";
import { PILOT } from "../../src/content/pilot.de.js";
import startseite from "../../src/i18n/dict/startseite.js";
import { CONTACT, FESTPREIS, PERSON, RATE_TEXT, UST_HINWEIS, euro } from "../../src/content/site.js";

const DOLMETSCHER_PFAD = "/dolmetscher-arabisch-frankfurt";

/** @typedef {{ titel: string, pfad: string, text: string }} Auszug */

/** @type {Auszug} */
export const UEBERBLICK = {
  titel: "Leistungen und Preise",
  pfad: "/leistungen",
  text: [
    `Stundensatz: ${RATE_TEXT}.`,
    "Festpreise für Unternehmen:",
    `- KI-Chatbot: ab ${euro(FESTPREIS.chatbot)}`,
    `- ein automatisierter Workflow als Pilot: ${euro(FESTPREIS.pilot)}`,
    `- neue Firmen-Website oder Homepage: ab ${euro(FESTPREIS.website)}`,
    `- bestehende Website überarbeiten: ab ${euro(FESTPREIS.update)}`,
    `- Relaunch einer Website: ab ${euro(FESTPREIS.relaunch)}`,
    `- Web-App oder Buchungssystem: ab ${euro(FESTPREIS.webApp)}`,
    `- Kundenportal: ab ${euro(FESTPREIS.portal)}`,
    UST_HINWEIS,
    `Leistungen: ${LEISTUNGEN.map((leistung) => leistung.hero.kurz).join("; ")}; Dolmetschen und Übersetzen für Arabisch, Deutsch und Englisch.`,
  ].join("\n"),
};

/** @type {Auszug} */
export const KONTAKT = {
  titel: "Kontakt",
  pfad: "/kontakt",
  text: `Auf dieser Website antwortet ein Chatbot, also eine KI, die nur die Inhalte dieser Website kennt. Dahinter steht ${PERSON.name}, Freelancer in ${PERSON.city}, ${PERSON.jobTitles.join(" und ")}. Wege zum Kontakt: Formular auf der Kontaktseite mit kostenloser Einschätzung und Antwort innerhalb von 24 Stunden, E-Mail ${CONTACT.email}, Telefon ${CONTACT.phoneDisplay}. Das Erstgespräch dauert 30 Minuten und ist kostenlos. Zusammenarbeit remote in Deutschland, Österreich und der Schweiz, vor Ort im Rhein-Main-Gebiet. Sprachen: Deutsch, Arabisch, Englisch.`,
};

/* Ein Satz wie „Zum Vergleich: Anbieter nehmen meist …“ wird aus dem
   Zusammenhang gerissen schnell zum eigenen Preis. */
const ohneVergleich = (text) => text.split(/(?<=[.!?])\s+(?=[A-ZÄÖÜ])/).filter((satz) => !satz.startsWith("Zum Vergleich")).join(" ");

const fragenAus = (fragen, titel, pfad) => fragen.map(({ q, a }) => ({ titel, pfad, text: `${q} ${ohneVergleich(a)}` }));
const zeilenAus = (zeilen, titel, pfad) =>
  zeilen.map(({ label, cells }) => ({ titel, pfad, text: `${label}: ${cells.filter(Boolean).join(". ")}` }));

const ausLeistung = (leistung) => {
  const titel = leistung.hero.kurz;
  const auszug = (text) => ({ titel, pfad: leistung.path, text });
  return [
    auszug(`${leistung.h1}. ${leistung.intro}`),
    auszug(`Preis: ${leistung.preisKurz ? `${leistung.preisKurz}. ` : ""}${leistung.preisText ?? PREIS_TEXT}`),
    auszug(`Enthalten: ${leistung.leistungen.join("; ")}.`),
    auszug(`Ablauf eines Projekts: ${leistung.ablauf.map((schritt) => `${schritt.title}: ${schritt.text}`).join(" ")}`),
    ...leistung.szenarien.map((szenario) => auszug(`Typischer Einsatz, ${szenario.title}: ${szenario.text}`)),
    auszug(`Beispiel aus der Praxis: ${leistung.caseStudy.text}`),
    ...fragenAus(leistung.faq, titel, leistung.path),
  ];
};

const ausRatgeber = (artikel) => [
  { titel: artikel.h1, pfad: artikel.path, text: `${artikel.h1} ${artikel.lede}` },
  ...fragenAus(artikel.faq ?? [], artikel.h1, artikel.path),
];

const ausDolmetscher = () => {
  const titel = "Dolmetscher Arabisch, Deutsch, Englisch";
  const auszug = (text) => ({ titel, pfad: DOLMETSCHER_PFAD, text });
  const { kopf, einsatzarten, preise, sprachen, unternehmen, vertraulichkeit, fragen } = DOLMETSCHER;
  return [
    auszug(`${kopf.h1}. ${kopf.einleitung} ${kopf.belege}`),
    ...zeilenAus(einsatzarten.tabelle.rows, titel, DOLMETSCHER_PFAD),
    ...zeilenAus(preise.tabelle.rows, titel, DOLMETSCHER_PFAD),
    auszug(`Anfahrt: ${preise.anfahrt.tabelle.rows.map((zeile) => `${zeile.label}: ${zeile.cells.join(", ")}`).join("; ")}. ${preise.anfahrt.beispiel}`),
    auszug(`${sprachen.text} ${sprachen.richtungen}.`),
    auszug(unternehmen.text),
    auszug(vertraulichkeit.text),
    ...fragenAus(fragen.liste, titel, DOLMETSCHER_PFAD),
  ];
};

/** @type {Auszug[]} */
export const AUSZUEGE = [
  ...LEISTUNGEN.flatMap(ausLeistung),
  {
    titel: PILOT.name,
    pfad: "/leistungen/n8n-automatisierung",
    text: `${PILOT.kurz}. ${PILOT.text} Enthalten: ${PILOT.enthalten.join("; ")}. Nicht enthalten: ${PILOT.nichtEnthalten.join("; ")}. ${PILOT.dauer} ${PILOT.zahlung}`,
  },
  ...fragenAus(startseite.de.faq.items, "Häufige Fragen", "/leistungen"),
  ...RATGEBER.flatMap(ausRatgeber),
  ...ausDolmetscher(),
  ...DOLMETSCH_RATGEBER.flatMap(ausRatgeber),
];

/* Suche ------------------------------------------------------------------ */

const STOPP = new Set(
  ("ab aber alle als also am an auch auf aus bei bin bis bist da das dass dein dem den der des die dies dir du durch ein eine einem einen einer eines er es etwas euch euer " +
    "fuer gibt geht haben hab habe hat hier ich ihm ihr ihre ihren im in ist ja kann kannst kein keine koennen koennt man machen macht mein meine meinen mich mir mit nach nicht noch nur ob oder " +
    "sein sich sie sind so ueber um und uns unser unsere von vom vor war was wenn wer werden wie wir wird wo zu zum zur brauche brauchen moechte will wollen denn mal dort dazu dafuer " +
    "a an and are can do does for how i in is it me my of on the to we what you your " +
    "هل ما من في على الى عن مع هو هي انا")
    .split(" "),
);

/* Andere Wörter für dasselbe. Links, was Besucher tippen, rechts, was auf der
   Website steht. Nach falten() geschrieben: ohne Umlaute, klein. Ein „=“
   davor ersetzt das getippte Wort, statt es zu ergänzen: „läuft“ steht in
   vielen Sätzen, die nichts mit dem Ablauf zu tun haben. */
const SYNONYME = {
  homepage: "website", webseite: "website", internetseite: "website", internetauftritt: "website", webauftritt: "website", seite: "website",
  moderner: "ueberarbeiten", modernisieren: "ueberarbeiten", erneuern: "ueberarbeiten", veraltet: "ueberarbeiten", alte: "ueberarbeiten", redesign: "ueberarbeiten",
  preis: "kosten", preise: "kosten", teuer: "kosten", viel: "kosten", bezahlen: "kosten", tarif: "kosten", budget: "kosten",
  bot: "chatbot", bots: "chatbot", chat: "chatbot", assistent: "chatbot",
  anruf: "telefonassistent", anrufe: "telefonassistent", telefon: "telefonassistent", rangehen: "telefonassistent", hotline: "telefonassistent",
  dolmetschen: "dolmetscher", uebersetzer: "dolmetscher", uebersetzen: "uebersetzung",
  doctor: "arzt klinik", hospital: "arzt klinik", "طبيب": "arzt klinik", "مستشفي": "arzt klinik",
  arzt: "arzt klinik", krankenhaus: "arzt klinik", amt: "behoerde",
  crm: "hubspot crm", buchen: "buchungssystem", terminbuchung: "buchungssystem", reservierung: "buchungssystem", app: "web app",
  google: "seo google", gefunden: "seo", sichtbarkeit: "seo geo", chatgpt: "geo ki", empfohlen: "geo",
  gebaut: "beispiel praxis", referenz: "beispiel praxis", referenzen: "beispiel praxis", erfahrung: "beispiel praxis", projekte: "beispiel praxis", portfolio: "beispiel praxis", references: "beispiel praxis", experience: "beispiel praxis", built: "beispiel praxis",
  mehrwertsteuer: "umsatzsteuer", steuer: "umsatzsteuer", netto: "umsatzsteuer", brutto: "umsatzsteuer",
  laeuft: "=ablauf", vorgehen: "ablauf", schritte: "ablauf", process: "ablauf", steps: "ablauf",
  lange: "dauer dauert", schnell: "dauer dauert", fertig: "dauer dauert", zeitraum: "dauer", automatisieren: "automatisierung workflow",
  cost: "kosten", costs: "kosten", price: "kosten", prices: "kosten", pricing: "kosten", much: "kosten", rate: "stundensatz",
  websites: "website", chatbots: "chatbot", interpreter: "dolmetscher", interpreting: "dolmetscher", translation: "uebersetzung", translate: "uebersetzung",
  phone: "telefonassistent", calls: "telefonassistent", long: "dauer dauert", fast: "dauer dauert", quickly: "dauer dauert", booking: "buchungssystem", austria: "oesterreich", languages: "sprachen", arabic: "arabisch",
  "سعر": "kosten", "تكلفه": "kosten", "كم": "kosten", "اسعار": "kosten", "موقع": "website", "ترجمه": "dolmetscher uebersetzung", "مترجم": "dolmetscher",
  "بوت": "chatbot", "روبوت": "chatbot", "دردشه": "chatbot", "تطبيق": "web app", "هاتف": "telefonassistent", "مده": "dauer dauert", "يستغرق": "dauer dauert", "تستغرق": "dauer dauert",
};

const falten = (text) =>
  text
    .normalize("NFKC")
    .toLowerCase()
    .replaceAll("ä", "ae").replaceAll("ö", "oe").replaceAll("ü", "ue").replaceAll("ß", "ss")
    .replace(/[أإآ]/g, "ا").replaceAll("ة", "ه").replaceAll("ى", "ي");

const stamm = (wort) => (wort.length > 4 ? wort.replace(/(ungen|ung|ern|en|er|es|em|et|e|n|s)$/u, "") : wort);

const woerter = (text) =>
  (falten(text).match(/[\p{L}\p{N}]+/gu) ?? [])
    .map((wort) => (/^ال\p{L}{3,}/u.test(wort) ? wort.slice(2) : wort))
    .filter((wort) => wort.length > 1 && !STOPP.has(wort));

const begriffe = (text) =>
  woerter(text)
    .flatMap((wort) => {
      // hasOwn, weil jedes Objekt auch ein Feld „constructor“ hat.
      const andere = Object.hasOwn(SYNONYME, wort) ? SYNONYME[wort] : "";
      return andere.startsWith("=") ? andere.slice(1).split(" ") : [wort, ...andere.split(" ").filter(Boolean)];
    })
    .map(stamm);

/* Der Index entsteht einmal beim Start des Workers, nicht je Frage. Der Titel
   zählt dreifach: Er sagt, worum es geht, der Text streift vieles. */
const INDEX = (() => {
  const treffer = new Map();
  const laengen = AUSZUEGE.map((auszug, nummer) => {
    const liste = [...Array(3).fill(woerter(auszug.titel)).flat(), ...woerter(auszug.text)].map(stamm);
    for (const wort of liste) {
      if (!treffer.has(wort)) treffer.set(wort, new Map());
      const stellen = treffer.get(wort);
      stellen.set(nummer, (stellen.get(nummer) ?? 0) + 1);
    }
    return liste.length;
  });
  return { treffer, laengen, mittel: laengen.reduce((a, b) => a + b, 0) / laengen.length, vokabeln: [...treffer.keys()] };
})();

const K1 = 1.2;
const B = 0.6;

const bewerten = (punkte, begriff, gewicht) => {
  const zaehlen = (wort, faktor) => {
    const stellen = INDEX.treffer.get(wort);
    const seltenheit = Math.log(1 + (AUSZUEGE.length - stellen.size + 0.5) / (stellen.size + 0.5));
    for (const [nummer, anzahl] of stellen) {
      const norm = K1 * (1 - B + (B * INDEX.laengen[nummer]) / INDEX.mittel);
      punkte[nummer] += gewicht * faktor * seltenheit * ((anzahl * (K1 + 1)) / (anzahl + norm));
    }
  };
  if (INDEX.treffer.has(begriff)) zaehlen(begriff, 1);
  // Zusammengesetzte Wörter: „telefon“ findet auch „telefonassistent“.
  if (begriff.length >= 5) {
    for (const wort of INDEX.vokabeln) if (wort !== begriff && wort.includes(begriff)) zaehlen(wort, 0.35);
  }
};

/**
 * Die passendsten Auszüge zu einer Frage, höchstens zwei je Seite.
 *
 * @param {string} frage
 * @param {string[]} davor  frühere Fragen desselben Gesprächs, die letzte zuletzt
 * @returns {Auszug[]}
 */
export function suche(frage, davor = [], anzahl = 6) {
  const punkte = new Float64Array(AUSZUEGE.length);
  for (const begriff of new Set(begriffe(frage))) bewerten(punkte, begriff, 1);
  // „Und wie lange dauert das?“ sagt nicht, worum es geht. Die Frage davor
  // schon, und sie zählt halb.
  for (const begriff of new Set(begriffe(davor.at(-1) ?? ""))) bewerten(punkte, begriff, 0.5);

  const jeSeite = new Map();
  return [...punkte.keys()]
    .filter((nummer) => punkte[nummer] > 0)
    .sort((a, b) => punkte[b] - punkte[a])
    .map((nummer) => AUSZUEGE[nummer])
    .filter((auszug) => {
      const schon = jeSeite.get(auszug.pfad) ?? 0;
      jeSeite.set(auszug.pfad, schon + 1);
      return schon < 2;
    })
    .slice(0, anzahl);
}

/**
 * Alles, was das Modell zu einer Frage zu lesen bekommt, in dieser Reihenfolge.
 * Zwei Auszüge gehören dem Thema davor: „Und wie lange dauert das?“ fände
 * sonst nur Seiten, auf denen etwas lange dauert.
 */
export const auszuegeFuer = (frage, davor = []) => {
  const gefunden = suche(frage, davor);
  // Die Seite, die am besten passt, stellt sich mit ihrer Einleitung vor. Ohne
  // sie stand auf die Frage nach dem Telefon nur die Wortfehlerrate da.
  const einleitung = gefunden[0] && AUSZUEGE.find((auszug) => auszug.pfad === gefunden[0].pfad);
  return [
    ...new Set([UEBERBLICK, KONTAKT, einleitung, ...gefunden, ...suche(davor.at(-1) ?? "", [], 2)].filter(Boolean)),
  ];
};
