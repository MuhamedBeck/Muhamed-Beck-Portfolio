// Tests für die Gruppen der Leistungen auf der Startseite
// (src/components/pages/Startseite.jsx). Ausführen mit `npm test`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { LEISTUNGEN } from "../src/content/leistungen.de.js";
import { ROUTES } from "../src/routes/registry.js";
import startseite from "../src/i18n/dict/startseite.js";

const BEREICHE = startseite.de.services.bereiche ?? [];
const IDS = BEREICHE.map((bereich) => bereich.id);
// Dolmetschen ist eine eigene Seitengruppe, keine Leistung unter /leistungen.
const DOLMETSCHEN = "dolmetschen";
const LEISTUNGS_IDS = IDS.filter((id) => id !== DOLMETSCHEN);

// Die Startseite zeigt nur Leistungen, deren Bereich sie kennt. Eine neue
// Leistung ohne Bereich fiele dort still heraus.
test("jede Leistung gehört genau einem Bereich der Startseite an", () => {
  assert.ok(IDS.length, "services.bereiche fehlt im Wörterbuch");
  for (const leistung of LEISTUNGEN) {
    assert.ok(IDS.includes(leistung.bereich), `${leistung.path}: bereich "${leistung.bereich}"`);
  }
});

test("jeder Bereich der Startseite hat mindestens eine Leistung", () => {
  assert.ok(LEISTUNGS_IDS.length, "services.bereiche fehlt im Wörterbuch");
  for (const id of LEISTUNGS_IDS) {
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
    { id: "dolmetschen", titel: "Dolmetschen" },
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

// Dolmetschen steht seit 18.12.2026 als eigene Gruppe neben den anderen.
// Jeder Eintrag muss auf eine bestehende deutsche Seite der Gruppe zeigen.
test("die Gruppe Dolmetschen verlinkt bestehende Dolmetscher-Seiten", () => {
  const eintraege = startseite.de.services.dolmetschen ?? [];
  assert.ok(eintraege.length, "services.dolmetschen fehlt im Wörterbuch");
  for (const eintrag of eintraege) {
    const route = ROUTES.find((r) => r.path === eintrag.to);
    assert.ok(route, `${eintrag.to} gibt es nicht`);
    assert.equal(route.locale, "de", eintrag.to);
    assert.ok(route.path.startsWith("/dolmetscher-"), eintrag.to);
    assert.ok(eintrag.kurz?.trim(), `${eintrag.to}: Name fehlt`);
  }
});
