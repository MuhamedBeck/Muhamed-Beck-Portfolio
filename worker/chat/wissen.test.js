// Tests für das Wissen des Chatbots und die Suche darin. Ausführen mit `npm test`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { AUSZUEGE, KONTAKT, UEBERBLICK, auszuegeFuer, suche } from "./wissen.js";
import { LEISTUNGEN } from "../../src/content/leistungen.de.js";
import { CONTACT, FESTPREIS, RATE_MAX, RATE_MIN, euro } from "../../src/content/site.js";

test("der Überblick nennt jede Leistung, jeden Festpreis und den Stundensatz", () => {
  for (const leistung of LEISTUNGEN) assert.ok(UEBERBLICK.text.includes(leistung.hero.kurz), leistung.path);
  for (const betrag of Object.values(FESTPREIS)) assert.ok(UEBERBLICK.text.includes(euro(betrag)), euro(betrag));
  assert.ok(UEBERBLICK.text.includes(`${RATE_MIN} bis ${RATE_MAX}`));
});

test("der Kontakt nennt Mail und Telefon aus site.js", () => {
  assert.ok(KONTAKT.text.includes(CONTACT.email));
  assert.ok(KONTAKT.text.includes(CONTACT.phoneDisplay));
});

test("jeder Auszug hat Titel, Text und einen Pfad der Website", () => {
  assert.ok(AUSZUEGE.length > 150, `nur ${AUSZUEGE.length} Auszüge`);
  for (const { titel, text, pfad } of AUSZUEGE) {
    assert.ok(titel && text, pfad);
    assert.match(pfad, /^\/[a-z0-9/-]+$/);
    assert.doesNotMatch(text, /undefined|\[object/, pfad);
  }
});

// „Zum Vergleich: Allein die Einrichtung kostet bei Anbietern …“ gab der
// Chatbot ohne den Vergleich wieder, und dann klang es wie ein eigener Preis.
test("Vergleiche mit anderen Anbietern stehen nicht in den Auszügen", () => {
  assert.deepEqual(AUSZUEGE.filter(({ text }) => /Zum Vergleich/.test(text)), []);
});

// Frage eines Besuchers, darunter die Seiten, von denen mindestens eine unter
// den gefundenen Auszügen sein muss.
const FRAGEN = [
  ["Was kostet eine Homepage?", ["/leistungen/webentwicklung", "/ratgeber/website-kosten"]],
  ["Könnt ihr meine alte Internetseite moderner machen?", ["/leistungen/website-ueberarbeiten"]],
  ["was kostet ein chatbot", ["/leistungen/chatbot-entwicklung"]],
  ["Baut ihr auch Bots für WhatsApp?", ["/leistungen/chatbot-entwicklung"]],
  ["Gibt der Chatbot auch falsche Antworten?", ["/leistungen/chatbot-entwicklung"]],
  ["Kann eine KI bei uns ans Telefon gehen?", ["/leistungen/voice-ai-agenten", "/ratgeber/ki-telefonagent-kosten-recht"]],
  ["Könnt ihr HubSpot an unsere Software anbinden?", ["/leistungen/hubspot-integration"]],
  ["Ich brauche ein Buchungssystem", ["/leistungen/web-app-entwicklung"]],
  ["Wie werde ich von ChatGPT empfohlen?", ["/leistungen/geo-seo-optimierung"]],
  ["Was kostet ein Workflow mit n8n?", ["/leistungen/n8n-automatisierung", "/ratgeber/n8n-kosten", "/ratgeber/n8n-freelancer-kosten"]],
  ["Dolmetschen Sie auch beim Arzt?", ["/dolmetscher-arabisch-frankfurt"]],
  ["Was kostet ein Dolmetscher pro Stunde?", ["/dolmetscher-arabisch-frankfurt", "/dolmetscher-arabisch-frankfurt/kosten"]],
  ["Welche arabischen Dialekte sprechen Sie?", ["/dolmetscher-arabisch-frankfurt"]],
  ["Arbeiten Sie auch für Firmen in Österreich?", ["/leistungen/n8n-automatisierung-oesterreich"]],
  ["How much does a website cost?", ["/leistungen/webentwicklung", "/ratgeber/website-kosten"]],
  ["Do you build chatbots?", ["/leistungen/chatbot-entwicklung"]],
  ["هل تقدمون ترجمة عند الطبيب؟", ["/dolmetscher-arabisch-frankfurt"]],
  ["كم تكلفة الموقع الإلكتروني؟", ["/leistungen/webentwicklung", "/ratgeber/website-kosten"]],
];

for (const [frage, pfade] of FRAGEN) {
  test(`Suche: ${frage}`, () => {
    const gefunden = suche(frage).map((auszug) => auszug.pfad);
    assert.ok(pfade.some((pfad) => gefunden.includes(pfad)), `gefunden: ${gefunden.join(", ")}`);
  });
}

test("die Seite, die am besten passt, stellt sich selbst vor", () => {
  const texte = auszuegeFuer("Kann eine KI bei uns ans Telefon gehen?").map((auszug) => auszug.text);
  assert.ok(texte.some((text) => text.includes("nimmt Anrufe für Ihr Unternehmen an")), texte.map((text) => text.slice(0, 50)).join(" | "));
});

// Solche Wörter gibt es an jedem JavaScript-Objekt.
test("Wörter wie „constructor“ bringen die Suche nicht zum Absturz", () => {
  for (const frage of ["Schreiben Sie auch JavaScript constructor?", "constructor", "toString valueOf hasOwnProperty"]) {
    assert.deepEqual(auszuegeFuer(frage, ["constructor"]).slice(0, 2), [UEBERBLICK, KONTAKT]);
  }
});

test("eine Nachfrage zum Ablauf findet den Ablauf des Themas davor", () => {
  const gefunden = auszuegeFuer("Und wie läuft das ab?", ["Was kostet ein Chatbot?"]);
  assert.ok(gefunden.some((auszug) => auszug.pfad === "/leistungen/chatbot-entwicklung" && auszug.text.startsWith("Ablauf")));
});

test("eine Nachfrage ohne Thema bekommt das Thema der Frage davor mit", () => {
  const gefunden = auszuegeFuer("Und wie lange dauert das?", ["Was kostet ein Chatbot?"]).map((auszug) => auszug.pfad);
  assert.ok(gefunden.includes("/leistungen/chatbot-entwicklung"), gefunden.join(", "));
});

test("Überblick und Kontakt sind immer dabei, und der Umfang bleibt klein", () => {
  for (const frage of ["Was kostet eine Website?", "xyz", "Dolmetscher für das Standesamt, was kostet das und wie läuft es ab?"]) {
    const auszuege = auszuegeFuer(frage);
    assert.deepEqual(auszuege.slice(0, 2), [UEBERBLICK, KONTAKT]);
    const zeichen = auszuege.reduce((summe, auszug) => summe + auszug.text.length, 0);
    // Rund vier Zeichen je Token: 10.000 Zeichen sind 2.500 Token je Antwort,
    // damit der Gratis-Umfang für etwa hundert Antworten am Tag reicht.
    assert.ok(zeichen < 10_000, `${frage}: ${zeichen} Zeichen`);
  }
});

test("nach der Dauer fragt man auch mit „schnell“, „fertig“ und auf Arabisch", () => {
  for (const frage of ["Wie lange dauert es, bis ein Chatbot läuft?", "Wie schnell könnt ihr einen Bot bauen?", "Wann ist so ein Chatbot fertig?", "كم يستغرق بناء روبوت الدردشة؟"]) {
    assert.ok(auszuegeFuer(frage).some((auszug) => auszug.text.includes("zwei bis vier Wochen")), frage);
  }
});
