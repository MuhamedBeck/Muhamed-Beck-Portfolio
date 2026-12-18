// Tests für die Regeln, wann der Splash beim Einstieg laufen darf
// (src/components/splashRegeln.js). Ausführen mit `npm test`.
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  SPAETESTENS_MS,
  seiteSchonGemalt,
  splashDarfLaufen,
  wenigerBewegung,
} from "../src/components/splashRegeln.js";

const leistung = (eintraege, jetzt = 0) => ({
  getEntriesByType: (typ) => (typ === "paint" ? eintraege : []),
  now: () => jetzt,
});

test("schon gemalt, sobald der Browser einen Paint-Eintrag hat", () => {
  const perf = leistung([{ name: "first-paint" }, { name: "first-contentful-paint" }]);
  assert.equal(seiteSchonGemalt(perf, ["paint"]), true);
});

test("noch nicht gemalt ohne Paint-Eintrag", () => {
  assert.equal(seiteSchonGemalt(leistung([], 5000), ["paint"]), false);
});

test("ohne Paint Timing entscheidet die Zeit seit dem Seitenstart", () => {
  assert.equal(seiteSchonGemalt(leistung([], SPAETESTENS_MS + 1), []), true);
  assert.equal(seiteSchonGemalt(leistung([], SPAETESTENS_MS - 1), undefined), false);
});

test("ein Fehler der Messung lässt den Splash zu wie bisher", () => {
  const kaputt = {
    getEntriesByType: () => {
      throw new Error("nicht erlaubt");
    },
    now: () => 0,
  };
  assert.equal(seiteSchonGemalt(kaputt, ["paint"]), false);
});

test("reduzierte Bewegung wird aus der Medienabfrage gelesen", () => {
  const fenster = (passt) => ({ matchMedia: () => ({ matches: passt }) });
  assert.equal(wenigerBewegung(fenster(true)), true);
  assert.equal(wenigerBewegung(fenster(false)), false);
  assert.equal(wenigerBewegung({}), false);
  assert.equal(wenigerBewegung(undefined), false);
});

test("der Splash läuft nur beim ersten Einstieg, vor dem ersten Bild und mit Bewegung", () => {
  const frei = { gesehen: false, amEinstieg: true, gemalt: false, ruhig: false };
  assert.equal(splashDarfLaufen(frei), true);
  assert.equal(splashDarfLaufen({ ...frei, gesehen: true }), false);
  assert.equal(splashDarfLaufen({ ...frei, amEinstieg: false }), false);
  assert.equal(splashDarfLaufen({ ...frei, gemalt: true }), false);
  assert.equal(splashDarfLaufen({ ...frei, ruhig: true }), false);
});
