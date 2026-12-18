// Tests für die festgelegten Texte im Kopfbereich der deutschen Startseite
// (src/i18n/dict/home.js). Ausführen mit `npm test`.
import { test } from "node:test";
import assert from "node:assert/strict";
import home from "../src/i18n/dict/home.js";
import { FESTPREIS, RATE_MAX, RATE_MIN, euro } from "../src/content/site.js";
import nav from "../src/i18n/dict/nav.js";
import { ROUTES } from "../src/routes/registry.js";

test("Startseite: Quellenhinweis und Preiszeile wie freigegeben", () => {
  assert.equal(
    home.de.statsNote,
    "Werte aus laufenden Systemen meines Arbeitgebers TOPEOPLE Group GmbH, Stand Oktober 2026.",
  );
  assert.equal(
    home.de.preisZeile,
    `${RATE_MIN} bis ${RATE_MAX}\u00A0€ pro Stunde, Websites zum Festpreis ab ${euro(FESTPREIS.website)}, Überarbeitungen ab ${euro(FESTPREIS.update)}.`,
  );
});

// /en und /ar zeigen keine Zahl von Phoenix Parkservice; der Halbsatz dazu fehlt.
test("Startseite EN und AR: Quellenhinweis ohne Phoenix Parkservice", () => {
  assert.equal(
    home.en.statsNote,
    "All figures come from systems running in production, not from demos, as of October 2026. TOPEOPLE Group GmbH is my employer.",
  );
  assert.equal(
    home.ar.statsNote,
    "جميع الأرقام مأخوذة من أنظمة تعمل في بيئة الإنتاج، لا من عروض توضيحية، بحسب بيانات أكتوبر 2026. شركة TOPEOPLE Group GmbH هي جهة عملي.",
  );
});

// Drei Felder stehen gleichwertig nebeneinander. Der Google-Titel nannte lange
// nur Automatisierung, und wer eine Website suchte, fand sich nicht wieder.
const FELDER = {
  de: [/KI/, /Websites/, /[Aa]utomatisier/],
  en: [/\bAI\b/, /websites?/i, /automat/i],
  ar: [/الذكاء الاصطناعي/, /المواقع|مواقع/, /أتمتة|الأتمتة/],
};

for (const [sprache, muster] of Object.entries(FELDER)) {
  test(`Startseite ${sprache}: KI, Websites und Automatisierung stehen überall`, () => {
    const route = ROUTES.find((r) => r.group === "home" && r.locale === sprache);
    // Im Kopf genügt die Überschrift oder die Zeile darüber: Seit 18.12.2026
    // nennt die deutsche Überschrift die drei Felder, und die Zeile darüber
    // sagt „Freelancer in Frankfurt am Main“, damit nichts doppelt steht.
    const texte = {
      kopf: `${home[sprache].label} ${home[sprache].h1}`,
      intro: home[sprache].intro,
      title: route.title,
      description: route.description,
      fusszeile: nav[sprache].footer?.tagline ?? nav[sprache].tagline,
    };
    for (const [ort, text] of Object.entries(texte)) {
      for (const feld of muster) assert.match(text, feld, `${ort}: ${text}`);
    }
    assert.equal(route.h1, home[sprache].h1);
  });
}
