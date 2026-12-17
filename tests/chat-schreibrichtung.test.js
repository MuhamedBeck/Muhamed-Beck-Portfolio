// Arabische Fragen und Antworten laufen im Chatfenster von rechts nach links.
// Ausführen mit `npm test`.
//
// dir="auto" richtet sich nach dem ersten Buchstaben im Element. Steht davor
// das deutsche „Chatbot:“ für Screenreader, bleibt jede arabische Antwort
// linksbündig, und ihr Punkt landet auf der falschen Seite.
import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { createServer } from "vite";
import { CHAT_FENSTER } from "../src/content/chat.de.js";

let vite;
let Zeile;
before(async () => {
  vite = await createServer({ server: { middlewareMode: true, hmr: false }, appType: "custom", logLevel: "error", optimizeDeps: { noDiscovery: true } });
  ({ Zeile } = await vite.ssrLoadModule("/src/components/LiveChat.jsx"));
});
after(() => vite?.close());

/* Der erste Buchstabe, nach dem der Browser die Richtung wählt. */
const richtungsBuchstabe = (zeile) => {
  const markup = renderToStaticMarkup(createElement(MemoryRouter, null, createElement(Zeile, { zeile, daten: CHAT_FENSTER })));
  const abAuto = markup.slice(markup.search(/<[a-z]+[^>]*dir="auto"/));
  return abAuto.replace(/<[^>]*>/g, "").match(/\p{L}/u)[0];
};

test("die Schreibrichtung folgt der Nachricht, nicht dem Namen des Sprechers", () => {
  const { knopf, text } = CHAT_FENSTER.uebergabe.ar;
  for (const zeile of [
    { von: "gast", text: "كم تكلفة موقع إلكتروني؟" },
    { von: "bot", text: "تبدأ من 2.900 يورو.", quellen: [{ titel: "Website erstellen lassen", pfad: "/leistungen/webentwicklung" }] },
    { von: "bot", text, weiter: { frage: "؟", knopf } },
  ]) {
    assert.match(richtungsBuchstabe(zeile), /\p{Script=Arabic}/u, zeile.text);
  }
  assert.match(richtungsBuchstabe({ von: "bot", text: "Ab 2.900 €." }), /\p{Script=Latin}/u);
});
