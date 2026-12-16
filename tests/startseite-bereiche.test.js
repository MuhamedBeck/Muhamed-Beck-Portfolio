// Tests für die Gruppen der Leistungen auf der Startseite
// (src/components/pages/Startseite.jsx). Ausführen mit `npm test`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { HERO_PFADE, LEISTUNGEN } from "../src/content/leistungen.de.js";
import startseite from "../src/i18n/dict/startseite.js";

const BEREICHE = startseite.de.services.bereiche ?? [];
const IDS = BEREICHE.map((bereich) => bereich.id);

// Die Startseite zeigt nur Leistungen, deren Bereich sie kennt. Eine neue
// Leistung ohne Bereich fiele dort still heraus.
test("jede Leistung gehört genau einem Bereich der Startseite an", () => {
  assert.ok(IDS.length, "services.bereiche fehlt im Wörterbuch");
  for (const leistung of LEISTUNGEN) {
    assert.ok(IDS.includes(leistung.bereich), `${leistung.path}: bereich "${leistung.bereich}"`);
  }
});

test("jeder Bereich der Startseite hat mindestens eine Leistung", () => {
  assert.ok(IDS.length, "services.bereiche fehlt im Wörterbuch");
  for (const id of IDS) {
    assert.ok(LEISTUNGEN.some((leistung) => leistung.bereich === id), id);
  }
});

test("Zuordnung der Leistungen zu den Bereichen", () => {
  const pfade = (id) =>
    LEISTUNGEN.filter((leistung) => leistung.bereich === id).map((leistung) => leistung.path);
  assert.deepEqual(BEREICHE, [
    { id: "ki", titel: "KI" },
    { id: "web", titel: "Websites und Apps" },
    { id: "automatisierung", titel: "Automatisierung" },
  ]);
  assert.deepEqual(pfade("automatisierung"), [
    "/leistungen/n8n-automatisierung",
    "/leistungen/hubspot-integration",
    "/leistungen/recruiting-automatisierung",
    "/leistungen/linkedin-automatisierung",
    "/leistungen/n8n-automatisierung-oesterreich",
  ]);
  assert.deepEqual(pfade("ki"), [
    "/leistungen/ki-agenten-entwicklung",
    "/leistungen/chatbot-entwicklung",
    "/leistungen/voice-ai-agenten",
    "/leistungen/ki-beratung",
    "/leistungen/ki-automatisierung-frankfurt",
  ]);
  assert.deepEqual(pfade("web"), [
    "/leistungen/webentwicklung",
    "/leistungen/website-ueberarbeiten",
    "/leistungen/web-app-entwicklung",
    "/leistungen/geo-seo-optimierung",
  ]);
});

// Der Hero zeigt nur fünf Leistungen. Jeder Bereich muss dort vorkommen, sonst
// hält sich jemand, der etwas anderes sucht, schon im ersten Bild für falsch.
test("der Hero zeigt fünf bestehende Leistungen aus allen Bereichen", () => {
  assert.equal(HERO_PFADE.length, 5);
  const gezeigt = HERO_PFADE.map((pfad) => LEISTUNGEN.find((leistung) => leistung.path === pfad));
  assert.ok(gezeigt.every(Boolean), "unbekannter Pfad");
  assert.deepEqual([...new Set(gezeigt.map((leistung) => leistung.bereich))].sort(), [...IDS].sort());
});
