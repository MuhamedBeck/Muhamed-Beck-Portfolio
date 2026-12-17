// POST /api/chat: eine Frage an den Chatbot der Website.
//
// Läuft über Workers AI im Gratis-Umfang (10.000 Neuronen am Tag, Wechsel um
// 00:00 UTC, rund hundert Antworten). Ist er verbraucht, antwortet Workers AI
// mit einem Fehler und der Chatbot macht bis zum nächsten Tag Pause. Testfragen
// zählen mit: Am 17.12.2026 kam die Sperre nach 4.900 Neuronen an diesem Tag und
// 8.700 am Abend davor, also früher als dokumentiert. Testläufe klein halten.
//
// Diese Grenze gilt nur ohne bezahlten Workers-Tarif: Wer ihn bucht, braucht
// hier vorher eine eigene Obergrenze.
//
// Gespeichert wird nichts. Die Datenschutzerklärung sagt das zu, und das
// Protokoll des Workers ist eingeschaltet: Deshalb steht auch in den
// Fehlermeldungen nie eine Frage, eine Antwort oder der Text einer Ausnahme.
import { auszuegeFuer } from "./chat/wissen.js";
import { NACHTRAG, auswerten, nachrichten, spracheVon } from "./chat/antwort.js";
import { antwortJson } from "./anfrage.js";
import { MAX_FRAGE } from "../src/services/chat.js";

const HERKUNFT_ERLAUBT = "https://muhamedbeck.com";
export const MODELL = "@cf/mistralai/mistral-small-3.1-24b-instruct";

const MAX_VERLAUF = 4;
const MAX_ZEILE = 600;
const MAX_ZEICHEN_ANFRAGE = 8_000;

/* Ein Gruß allein braucht kein Sprachmodell. */
const GRUSS = /^(hallo|hi|hey|moin|servus|grüß gott|guten (tag|morgen|abend)|hello|good (morning|evening)|salam|مرحبا|اهلا|أهلا|السلام عليكم)[\s!.,،]*$/i;
const KUERZEL = { Deutsch: "de", Englisch: "en", Arabisch: "ar" };
const GEGENGRUSS = {
  Deutsch: "Hallo! Fragen Sie mich nach Leistungen, Preisen oder dem Ablauf eines Projekts.",
  Englisch: "Hello! Ask me about services, prices or how a project works.",
  Arabisch: "مرحبًا! اسألني عن الخدمات أو الأسعار أو سير العمل في المشروع.",
};
const grussFuer = (frage) =>
  GRUSS.test(frage) ? GEGENGRUSS[/^(hello|good )/i.test(frage) ? "Englisch" : spracheVon(frage)] : null;

const verlaufPruefen = (roh) =>
  (Array.isArray(roh) ? roh : [])
    .filter((zeile) => (zeile?.rolle === "gast" || zeile?.rolle === "bot") && typeof zeile.text === "string" && zeile.text.trim())
    .slice(-MAX_VERLAUF)
    .map(({ rolle, text }) => ({ rolle, text: text.trim().slice(0, MAX_ZEILE) }));

/* Ein Anschluss mit IPv6 hat ein ganzes Netz voller Adressen; gezählt wird
   das Netz (die ersten vier Blöcke), nicht die einzelne Adresse. */
const zaehlSchluessel = (request) => {
  const ip = request.headers.get("CF-Connecting-IP") ?? "unbekannt";
  return ip.includes(":") ? ip.split(":").slice(0, 4).join(":") : ip;
};

/* 3036 meldet Workers AI, 4006 die Schnittstelle davor. */
const KONTINGENT_LEER = /\b(?:3036|4006)\b|daily free allocation/i;

const lesen = async (request) => {
  if (Number(request.headers.get("Content-Length") ?? 0) > MAX_ZEICHEN_ANFRAGE) return null;
  const text = await request.text();
  if (text.length > MAX_ZEICHEN_ANFRAGE) return null;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
};

/**
 * @param {Request} request
 * @param {{ AI?: { run: Function }, CHAT_GRENZE?: { limit: Function }, CHAT_HERKUNFT?: string }} env
 */
export async function chatBeantworten(request, env) {
  if (request.method !== "POST") return antwortJson(405, { fehler: "Nur POST." });
  const herkunft = request.headers.get("Origin");
  if (!herkunft || ![HERKUNFT_ERLAUBT, env.CHAT_HERKUNFT].includes(herkunft)) {
    return antwortJson(403, { fehler: "Diese Herkunft ist nicht erlaubt." });
  }

  const daten = await lesen(request);
  const frage = typeof daten?.frage === "string" ? daten.frage.trim() : "";
  if (!frage || frage.length > MAX_FRAGE) {
    return antwortJson(400, { fehler: `Eine Frage mit höchstens ${MAX_FRAGE} Zeichen.` });
  }

  const gruss = grussFuer(frage);
  if (gruss) return antwortJson(200, { antwort: gruss, quellen: [] });

  // Die IP-Adresse dient nur als Schlüssel der Zählung und wird nicht abgelegt.
  const grenze = await env.CHAT_GRENZE?.limit({ key: zaehlSchluessel(request) });
  if (grenze && !grenze.success) return antwortJson(429, { zuSchnell: true });

  const verlauf = verlaufPruefen(daten.verlauf);
  const davor = verlauf.filter((zeile) => zeile.rolle === "gast").map((zeile) => zeile.text);

  let auszuege;
  const runde = async (nachtrag) => {
    const { response } = await env.AI.run(MODELL, {
      messages: nachrichten({ frage, verlauf, auszuege, nachtrag }),
      max_tokens: 300,
      // Dieselbe Frage bekommt dieselbe Antwort, so wie sie getestet wurde.
      temperature: 0,
    });
    return auswerten(response, auszuege, frage, davor.at(-1));
  };

  try {
    auszuege = auszuegeFuer(frage, davor);
    let ergebnis = await runde();
    // Eine zweite Runde, höchstens eine. Stört nur die Wortwahl, bleibt die
    // erste Antwort stehen, falls die zweite nicht besser ist.
    if (ergebnis.grund) ergebnis = await runde(NACHTRAG[ergebnis.grund]);
    else if (ergebnis.mangel) {
      const zweite = await runde(NACHTRAG[ergebnis.mangel]).catch(() => null);
      if (zweite?.antwort && !zweite.mangel) ergebnis = zweite;
    }
    const { antwort, quellen } = ergebnis;
    return antwortJson(200, antwort ? { antwort, quellen } : { uebergabe: true, sprache: KUERZEL[spracheVon(frage)] });
  } catch (fehler) {
    const meldung = fehler?.message ?? "";
    // Nur die Nummer, die Workers AI in die Meldung schreibt.
    console.error(`chat: Modell nicht erreichbar (${/\b\d{4}\b/.exec(meldung)?.[0] ?? "ohne Nummer"})`);
    // Pause heißt: bis morgen. Eine kurze Störung soll das nicht behaupten.
    return KONTINGENT_LEER.test(meldung) ? antwortJson(503, { pause: true }) : antwortJson(502, { gestoert: true });
  }
}
