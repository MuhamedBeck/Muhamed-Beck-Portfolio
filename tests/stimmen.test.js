// Tests für die freigegebenen Kundenstimmen (src/content/stimmen.de.js).
// Ausführen mit `npm test`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { STIMMEN } from "../src/content/stimmen.de.js";

// Der Kernsatz steht groß auf der Startseite. Er darf nur ein ganzer Satz aus
// dem freigegebenen Wortlaut sein, sonst stünde dort etwas, das die Person so
// nie freigegeben hat.
test("jeder Kernsatz ist ein ganzer Satz aus dem freigegebenen Zitat", () => {
  for (const stimme of STIMMEN) {
    if (!stimme.kernsatz) continue;
    assert.ok(stimme.zitat.includes(stimme.kernsatz), `${stimme.name}: Kernsatz nicht wörtlich im Zitat`);
    assert.match(stimme.kernsatz, /[.!?]$/, `${stimme.name}: Kernsatz endet nicht mit einem Satzzeichen`);
    const davor = stimme.zitat.slice(0, stimme.zitat.indexOf(stimme.kernsatz)).trimEnd();
    assert.ok(davor === "" || /[.!?]$/.test(davor), `${stimme.name}: Kernsatz beginnt mitten im Satz`);
  }
});
