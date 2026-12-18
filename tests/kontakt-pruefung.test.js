// Tests für die Prüfung des Kontaktformulars auf /kontakt
// (src/components/kontaktPruefung.js). Ausführen mit `npm test`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { PFLICHTFELDER, pruefeKontakt } from "../src/components/kontaktPruefung.js";

const gueltig = {
  name: "Erika Muster",
  email: "erika@firma.de",
  service_type: "Website erstellen lassen",
  message: "Wir brauchen eine neue Website.",
};

test("ein vollständiges Formular hat keine Fehler", () => {
  assert.deepEqual(pruefeKontakt(gueltig), {});
});

test("leere Pflichtfelder bekommen je eine eigene Meldung", () => {
  const fehler = pruefeKontakt({});
  assert.deepEqual(Object.keys(fehler).sort(), [...PFLICHTFELDER].sort());
  for (const meldung of Object.values(fehler)) assert.ok(meldung.trim().length > 10);
});

test("nur Leerzeichen zählen als leer", () => {
  const fehler = pruefeKontakt({ ...gueltig, name: "   ", message: "\n " });
  assert.deepEqual(Object.keys(fehler).sort(), ["message", "name"]);
});

test("eine E-Mail-Adresse ohne Endung wird abgewiesen", () => {
  assert.ok(pruefeKontakt({ ...gueltig, email: "max@firma" }).email);
  assert.ok(pruefeKontakt({ ...gueltig, email: "max firma.de" }).email);
  assert.equal(pruefeKontakt({ ...gueltig, email: " max@firma.de " }).email, undefined);
});
