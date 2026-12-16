// Tests für die Leistungsseite zum KI-Chatbot. Ausführen mit `npm test`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { LEISTUNGEN } from "../src/content/leistungen.de.js";
import { FESTPREIS, euro } from "../src/content/site.js";
import { ROUTES } from "../src/routes/registry.js";

const PFAD = "/leistungen/chatbot-entwicklung";
const seite = LEISTUNGEN.find((leistung) => leistung.path === PFAD);
const route = ROUTES.find((eintrag) => eintrag.path === PFAD);

test("die Seite steht in Inhalt und Registry, mit derselben Überschrift", () => {
  assert.ok(seite, "Eintrag in leistungen.de.js fehlt");
  assert.ok(route, "Eintrag in registry.js fehlt");
  assert.equal(route.h1, seite.h1);
  assert.equal(route.props.path, PFAD);
  assert.match(route.title, /Chatbot/);
});

test("der Festpreis kommt überall aus site.js", () => {
  const preis = euro(FESTPREIS.chatbot);
  assert.ok(FESTPREIS.chatbot > 0);
  for (const text of [seite.preisKurz, seite.teaser, seite.intro, seite.faq[0].a, route.description]) {
    assert.ok(text.includes(preis), text);
  }
});

// Das Gespräch im Kopf ist ausgedacht. Ohne den Hinweis läse es sich wie ein
// Kundensystem.
test("das Gespräch im Kopf ist als Beispiel beschriftet", () => {
  assert.equal(seite.heroBild.art, "chat");
  assert.match(seite.heroBild.text, /^Beispielgespräch/);
});

test("das Beispiel zeigt Hinweis, Antwort mit Quelle und Übergabe", () => {
  const { hinweis, nachrichten, uebergabe } = seite.heroBild.daten;
  assert.match(hinweis, /KI/);
  assert.ok(nachrichten.some((zeile) => zeile.von === "bot" && zeile.quelle));
  assert.ok(nachrichten.some((zeile) => zeile.von === "bot" && !zeile.quelle));
  assert.ok(uebergabe);
});

test("jeder Verweis der Seite führt auf eine bestehende Route", () => {
  const ziele = [seite.caseStudy.link, ...seite.weiterlesen.map((eintrag) => eintrag.path)];
  for (const ziel of ziele) assert.ok(ROUTES.some((eintrag) => eintrag.path === ziel), ziel);
});

test("die verwandten Leistungen verweisen auf die Seite", () => {
  for (const pfad of ["/leistungen/ki-agenten-entwicklung", "/leistungen/voice-ai-agenten", "/leistungen/ki-beratung"]) {
    const leistung = LEISTUNGEN.find((eintrag) => eintrag.path === pfad);
    assert.ok(leistung.weiterlesen.some((eintrag) => eintrag.path === PFAD), pfad);
  }
});
