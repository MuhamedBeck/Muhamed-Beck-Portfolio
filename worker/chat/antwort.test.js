// Tests für Prompt und Prüfung der Antworten. Ausführen mit `npm test`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { KEINE_ANTWORT, NACHTRAG, PREIS_WOERTER, auswerten, nachrichten } from "./antwort.js";
import { UEBERBLICK } from "./wissen.js";
import { FESTPREIS } from "../../src/content/site.js";

const AUSZUEGE = [
  { titel: "Leistungen und Preise", pfad: "/leistungen", text: "Stundensatz 80 bis 120\u00A0€. Firmen-Website ab 2.610 €, Pilot 1.340 €. Antwort in 24 Stunden." },
  { titel: "Kontakt", pfad: "/kontakt", text: "Mail an muhamed@muhamedbeck.com." },
  { titel: "Dolmetscher", pfad: "/dolmetscher-arabisch-frankfurt", text: "Dolmetschen vor Ort 70 € je Stunde." },
];

const WEBSITE = "Was kostet eine Website?";

test("eine belegte Antwort kommt ohne Marken und mit Quelle an", () => {
  assert.deepEqual(auswerten("Eine Firmen-Website kostet ab 2.610 € [1].", AUSZUEGE), {
    antwort: "Eine Firmen-Website kostet ab 2.610 €.",
    quellen: [{ titel: "Leistungen und Preise", pfad: "/leistungen" }],
  });
});

test("mehrere Marken, auch zusammengefasst, ergeben jede Quelle einmal", () => {
  const { antwort, quellen } = auswerten("Ab 2.610 € [1, 2]. Schreiben Sie eine Mail [2][1].", AUSZUEGE, WEBSITE);
  assert.equal(antwort, "Ab 2.610 €. Schreiben Sie eine Mail.");
  assert.deepEqual(quellen.map((quelle) => quelle.pfad), ["/leistungen", "/kontakt"]);
});

test("ohne Quelle, mit unbekannter Quelle oder ohne Fundstelle wird übergeben", () => {
  for (const roh of ["Eine Website kostet ab 2.610 €.", "Ab 2.610 € [9].", KEINE_ANTWORT, `${KEINE_ANTWORT} [1]`, `Zum Wetter weiß ich nichts. ${KEINE_ANTWORT}`, "", "   ", undefined]) {
    assert.equal(auswerten(roh, AUSZUEGE).uebergabe, true, String(roh));
  }
});

test("eine Zahl, die in keinem Auszug steht, kommt nicht durch", () => {
  assert.deepEqual(auswerten("Eine Website kostet ab 1.900 € [1].", AUSZUEGE), { uebergabe: true, grund: "zahl" });
  assert.deepEqual(auswerten("Mit 20 % Rabatt kostet sie 2.610 € [1].", AUSZUEGE), { uebergabe: true, grund: "zahl" });
});

test("englische Schreibweise und arabische Ziffern gelten als dieselbe Zahl", () => {
  assert.ok(auswerten("A website starts at €2,610 [1].", AUSZUEGE).antwort);
  assert.ok(auswerten("يبدأ السعر من ٢٦١٠ يورو [1].", AUSZUEGE, "كم تكلفة الموقع؟").antwort);
});

test("geschützte Bezeichnungen kommen beim Dolmetschen nicht durch, in der IT schon", () => {
  assert.deepEqual(auswerten("Ja, als vereidigter Dolmetscher für 70 € [3].", AUSZUEGE), { uebergabe: true, grund: "bezeichnung" });
  assert.ok(auswerten("Die Lizenz zahlen Sie selbst [1].", AUSZUEGE).antwort);
});

test("Auszeichnungen aus Markdown und Zeilenumbrüche werden zu reinem Text", () => {
  assert.equal(auswerten("**Ab 2.610 €** [1]\nAntwort in 24 Stunden. [1]", AUSZUEGE, WEBSITE).antwort, "Ab 2.610 € Antwort in 24 Stunden.");
});

// Das Modell hängt das Wort manchmal an eine richtige, belegte Antwort an.
test("ein angehängtes KEINE_ANTWORT verwirft eine belegte Antwort nicht", () => {
  assert.equal(auswerten(`Eine Firmen-Website kostet ab 2.610 € [1]. ${KEINE_ANTWORT}`, AUSZUEGE).antwort, "Eine Firmen-Website kostet ab 2.610 €.");
});

test("die Sprache der Frage steht ausdrücklich im Auftrag", () => {
  const auftrag = (frage) => nachrichten({ frage, verlauf: [], auszuege: AUSZUEGE }).at(-1).content;
  assert.match(auftrag("Was kostet eine Website?"), /auf Deutsch/);
  assert.match(auftrag("How much does a website cost?"), /auf Englisch/);
  assert.match(auftrag("كم تكلفة الموقع؟"), /auf Arabisch/);
  // Deutsche Fragen mit englischen Fachwörtern bleiben deutsch.
  assert.match(auftrag("Macht ihr auch Webdesign und SEO?"), /auf Deutsch/);
});

test("der Prompt trägt Regeln, nummerierte Auszüge, Verlauf und zuletzt die Frage", () => {
  const liste = nachrichten({
    frage: "Und ein Relaunch?",
    verlauf: [{ rolle: "gast", text: "Was kostet eine Website?" }, { rolle: "bot", text: "Ab 2.610 €." }],
    auszuege: AUSZUEGE,
  });
  assert.equal(liste[0].role, "system");
  assert.match(liste[0].content, /\[1\] Leistungen und Preise/);
  assert.match(liste[0].content, /\[3\] Dolmetscher/);
  assert.match(liste[0].content, new RegExp(KEINE_ANTWORT));
  assert.deepEqual(liste.slice(1).map((zeile) => zeile.role), ["user", "assistant", "user"]);
  assert.match(liste.at(-1).content, /^Und ein Relaunch\?/);
});

// Aus „80 bis 120 €“ wurde im Versuch „ab 80 €“: belegt, aber irreführend.
test("eine Spanne kommt nur ganz durch", () => {
  assert.deepEqual(auswerten("Das kostet ab 80 € pro Stunde [1].", AUSZUEGE), { uebergabe: true, grund: "spanne" });
  assert.ok(auswerten("Das kostet 80 bis 120 € pro Stunde [1].", AUSZUEGE).antwort);
  assert.ok(auswerten("It costs €80 to €120 per hour [1].", AUSZUEGE).antwort);
});

test("der Chatbot spricht nicht als die Person hinter der Website", () => {
  assert.equal(auswerten("Ich berechne keine Umsatzsteuer [1].", AUSZUEGE).mangel, "person");
  assert.equal(auswerten("Muhamed Nur Beck arbeitet in Frankfurt [2]. Er baut Websites [1].", AUSZUEGE).mangel, "person");
  assert.equal(auswerten("Der Chatbot antwortet sofort [1]. Er nennt die Quelle [1].", AUSZUEGE).mangel, undefined);
});

test("entfernte Marken hinterlassen keine losen Satzzeichen", () => {
  assert.equal(auswerten("Das sind Endpreise [1]. [2].", AUSZUEGE).antwort, "Das sind Endpreise.");
});

test("ein Nachtrag für die zweite Runde steht in der letzten Nachricht", () => {
  const liste = nachrichten({ frage: "Was kostet das?", verlauf: [], auszuege: AUSZUEGE, nachtrag: NACHTRAG.spanne });
  assert.ok(liste.at(-1).content.includes(NACHTRAG.spanne));
});

// Im Versuch nannte das Modell für den Chatbot den Preis der Überarbeitung.
// Die Zahl stand in einem anderen Auszug, aber nicht in dem, den es nannte.
test("eine Zahl muss in dem Auszug stehen, den ihr Satz nennt", () => {
  assert.deepEqual(auswerten("Schreiben Sie eine Mail, das kostet 70 € [2].", AUSZUEGE), { uebergabe: true, grund: "zahl" });
  assert.ok(auswerten("Schreiben Sie eine Mail [2]. Vor Ort kostet es 70 € [3].", AUSZUEGE).antwort);
});

test("ein Festpreis kommt nur bei seiner Leistung durch", () => {
  const pruefen = (roh, frage = "") => auswerten(roh, [UEBERBLICK], frage);
  assert.deepEqual(pruefen("Ein Chatbot für die Website kostet ab 890 € [1]."), { uebergabe: true, grund: "preis" });
  assert.deepEqual(pruefen("Ein Relaunch kostet ab 2.610 € [1]."), { uebergabe: true, grund: "preis" });
  assert.deepEqual(pruefen("A customer portal costs from €7,110 [1]."), { uebergabe: true, grund: "preis" });
  for (const roh of [
    "Ein Chatbot für die Website kostet ab 1.340 € [1].",
    "Eine Firmen-Website oder Homepage kostet ab 2.610 € [1]. Ein Relaunch mit Weiterleitungen und Messung vorher und nachher ab 3.510 € [1].",
    "Ab 2.610 € gibt es eine neue Firmen-Website [1].",
    "Eine Firmen-Website kostet ab 2.610 €, ein Relaunch ab 3.510 € [1].",
    "A booking system costs from €7,110 [1].",
    "تكلفة الموقع تبدأ من 2610 يورو [1].",
  ]) assert.ok(pruefen(roh).antwort, roh);
  // „Website“ steht in fast jedem Satz; das genauere Wort daneben zählt.
  assert.deepEqual(pruefen("Der Relaunch einer Website kostet ab 2.610 € [1]."), { uebergabe: true, grund: "preis" });
  // Sagt der Satz nur „das“, entscheidet die Frage.
  assert.ok(pruefen("Das kostet ab 890 € [1].", "Könnt ihr meine Seite modernisieren?").antwort);
  assert.deepEqual(pruefen("Das kostet ab 890 € [1].", "Was kostet ein Chatbot?"), { uebergabe: true, grund: "preis" });
});

test("jeder Festpreis hat Wörter, an denen er erkannt wird", () => {
  assert.deepEqual(Object.keys(PREIS_WOERTER).sort(), Object.keys(FESTPREIS).sort());
});

test("„Angebot“ ist kein Bot, und eine barrierefreie Website ist keine Überarbeitung", () => {
  const pruefen = (roh, frage, davor) => auswerten(roh, [UEBERBLICK], frage, davor);
  for (const falsch of [
    "Das Angebot für eine neue Website beginnt bei 1.340 € [1].",
    "Eine barrierefreie Website kostet ab 890 € [1].",
    "SEO kostet ab 2.610 € [1].",
  ]) assert.equal(pruefen(falsch, "Was kostet SEO für meine Website?").grund, "preis", falsch);
  for (const richtig of [
    "Das Angebot für eine neue Website beginnt bei 2.610 € [1].",
    "Eine bestehende Website erneuern kostet ab 890 € [1].",
    "Ein Webauftritt kostet ab 2.610 € [1].",
    "An overhaul of your website costs from €890 [1].",
  ]) assert.ok(pruefen(richtig).antwort, richtig);
});

test("nennt weder Satz noch Frage die Leistung, zählt die Frage davor", () => {
  assert.ok(auswerten("Das kostet ab 1.340 € [1].", [UEBERBLICK], "Und was kostet das?", "Baut ihr auch Chatbots?").antwort);
  assert.equal(auswerten("Das kostet ab 1.340 € [1].", [UEBERBLICK], "Und was kostet das?", "Baut ihr auch Websites?").grund, "preis");
});

test("auch der letzte Satz braucht eine Quelle", () => {
  assert.deepEqual(auswerten("Eine Website kostet ab 2.610 € [1]. Dazu gibt es zehn Prozent Rabatt.", AUSZUEGE), { uebergabe: true, grund: "quelle" });
});

test("Zahlwörter und Rabatte, die kein Auszug nennt, kommen nicht durch", () => {
  assert.equal(auswerten("Eine Website kostet zweitausend Euro [1].", AUSZUEGE).grund, "zahl");
  assert.equal(auswerten("Für Vereine gibt es einen Rabatt [1].", AUSZUEGE).grund, "zahl");
  assert.equal(auswerten("Eine Website kostet 3k [1].", AUSZUEGE).grund, "zahl");
});

test("Komma und Tausenderpunkt sind nicht dasselbe", () => {
  const zeile = [{ titel: "Übersetzung", pfad: "/dolmetscher-arabisch-frankfurt", text: "Übersetzung 1,40\u00A0€ je Normzeile." }];
  assert.ok(auswerten("Das kostet 1,40 € je Normzeile [1].", zeile).antwort);
  assert.ok(auswerten("It costs €1.40 per line [1].", zeile).antwort);
  assert.equal(auswerten("Das kostet 140 € je Normzeile [1].", zeile).grund, "zahl");
});

test("beim Thema Dolmetschen gilt die Wortliste, egal welche Quelle genannt ist", () => {
  assert.equal(auswerten("Nein, Muhamed Nur Beck ist kein beeidigter Dolmetscher [1].", AUSZUEGE, "Sind Sie beeidigter Dolmetscher?").grund, "bezeichnung");
});

// Die Auszüge aus den FAQ beginnen mit ihrer Frage, und das Modell schreibt sie
// manchmal mit ab.
test("eine Frage aus den Auszügen landet nicht in der Antwort", () => {
  const faq = [{ titel: "KI-Chatbot", pfad: "/leistungen/chatbot-entwicklung", text: "Geht das auch in WhatsApp, Slack oder Teams? Ja. In WhatsApp läuft der Chatbot über die WhatsApp Business Platform." }];
  assert.equal(
    auswerten("Ja, das ist möglich [1]. Geht das auch in WhatsApp, Slack oder Teams? Der Chatbot läuft über die WhatsApp Business Platform [1].", faq).antwort,
    "Ja, das ist möglich. Der Chatbot läuft über die WhatsApp Business Platform.",
  );
  assert.equal(auswerten("Geht das auch in WhatsApp, Slack oder Teams? [1]", faq).uebergabe, true);
});

test("eine Dauer kommt nur bei der Leistung durch, nach der gefragt wurde", () => {
  const auszuege = [
    { titel: "Leistungen und Preise", pfad: "/leistungen", text: "KI-Chatbot: ab 1.340 €." },
    { titel: "n8n- und Workflow-Automatisierung", pfad: "/leistungen/n8n-automatisierung", text: "Ein einzelner Workflow ist meist innerhalb weniger Tage produktiv." },
  ];
  const workflow = "Ein einzelner Workflow ist meist innerhalb weniger Tage produktiv [2].";
  assert.deepEqual(
    auswerten(`Ein KI-Chatbot kostet ab 1.340 € [1]. ${workflow}`, auszuege, "Was kostet ein Chatbot und wie lange dauert das?"),
    { uebergabe: true, grund: "dauer" },
  );
  assert.equal(auswerten(workflow, auszuege, "Und wie lange dauert das?", "Was kostet ein Chatbot?").grund, "dauer");
  assert.ok(auswerten(workflow, auszuege, "Wie lange dauert ein Workflow mit n8n?").antwort);
  assert.ok(auswerten(workflow, auszuege, "Wie lange dauert das?").antwort);
  assert.ok(NACHTRAG.dauer);
  // Ein Auszug darf von mehreren Leistungen handeln.
  const web = [{ titel: "Firmen-Website erstellen lassen und Relaunch", pfad: "/leistungen/webentwicklung", text: "Eine Firmen-Website ist meist in wenigen Wochen online." }];
  assert.ok(auswerten("Eine Firmen-Website ist meist in wenigen Wochen online [1].", web, "Wie lange dauert eine neue Website?").antwort);
});
