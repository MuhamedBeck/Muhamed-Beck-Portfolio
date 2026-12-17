// Tests für die Verbindung des Chatfensters. Ausführen mit `npm test`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { chatFragen } from "../src/services/chat.js";
import { CHAT_FENSTER } from "../src/content/chat.de.js";

const mitFetch = async (ersatz, ablauf) => {
  const original = globalThis.fetch;
  globalThis.fetch = ersatz;
  try {
    return await ablauf();
  } finally {
    globalThis.fetch = original;
  }
};
const json = (status, body) => async () => new Response(JSON.stringify(body), { status });

test("jeder Ausgang wird ein Zustand, den das Fenster zeigen kann", async () => {
  const faelle = [
    [json(200, { antwort: "Ab 2.900 €.", quellen: [] }), "antwort"],
    [json(200, { uebergabe: true, sprache: "de" }), "uebergabe"],
    [json(429, {}), "zuSchnell"],
    [json(503, { pause: true }), "pause"],
    [json(502, { gestoert: true }), "fehler"],
    [json(500, {}), "fehler"],
    [async () => new Response("<html>", { status: 200 }), "fehler"],
    [async () => { throw new TypeError("offline"); }, "fehler"],
  ];
  for (const [ersatz, art] of faelle) {
    assert.equal((await mitFetch(ersatz, () => chatFragen("Was kostet eine Website?", []))).art, art);
  }
});

test("Zahl und Einheit bleiben auch in einer Antwort zusammen", async () => {
  const roh = { antwort: "Ab 2.900 €, 35 % mehr, 50 km Umkreis. من 2.900 يورو", quellen: [] };
  const { antwort } = await mitFetch(json(200, roh), () => chatFragen("Was kostet eine Website?", []));
  assert.equal(antwort, "Ab 2.900\u00A0€, 35\u00A0% mehr, 50\u00A0km Umkreis. من 2.900\u00A0يورو");
});

test("eine hängende Anfrage wird abgebrochen", async () => {
  let signal;
  await mitFetch(async (_, optionen) => { signal = optionen.signal; return json(200, { antwort: "", quellen: [] })(); }, () => chatFragen("Hallo?", []));
  assert.ok(signal instanceof AbortSignal);
});

test("nur die letzten vier Nachrichten reisen mit, ohne Quellen", async () => {
  let gesendet;
  const verlauf = Array.from({ length: 7 }, (_, i) => ({ von: i % 2 ? "bot" : "gast", text: `Zeile ${i}`, quellen: [] }));
  await mitFetch(async (_, optionen) => {
    gesendet = JSON.parse(optionen.body);
    return json(200, { antwort: "", quellen: [] })();
  }, () => chatFragen("Und ein Relaunch?", verlauf));
  assert.equal(gesendet.verlauf.length, 4);
  assert.deepEqual(gesendet.verlauf.at(-1), { rolle: "gast", text: "Zeile 6" });
});

test("für jeden Ausgang und jede Sprache gibt es einen Text", () => {
  for (const art of ["zuSchnell", "pause", "fehler"]) assert.ok(CHAT_FENSTER[art], art);
  for (const sprache of ["de", "en", "ar"]) {
    assert.ok(CHAT_FENSTER.uebergabe[sprache].text, sprache);
    assert.ok(CHAT_FENSTER.uebergabe[sprache].knopf, sprache);
  }
  assert.match(CHAT_FENSTER.hinweis, /KI/);
});
