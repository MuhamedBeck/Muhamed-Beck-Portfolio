// Verbindung des Chatfensters zu POST /api/chat (worker/chat.js).
//
// Ohne Importe, damit der Worker und die Tests dieselbe Grenze lesen.

export const MAX_FRAGE = 300;

/* Zwei Runden des Modells dauern höchstens ein paar Sekunden. Hängt die
   Anfrage länger, soll das Fenster wieder benutzbar sein. */
const FRIST_MS = 30_000;

/** Wie viele Nachrichten mitreisen, damit „Und ein Relaunch?“ verstanden wird. */
const MAX_VERLAUF = 4;

/* Das Modell schreibt normale Leerzeichen. Zahl und Einheit sollen trotzdem in
   einer Zeile bleiben, wie überall sonst (tests/zahl-und-einheit.test.js). */
const ZAHL_VOR_EINHEIT = /([0-9]) (?=€|%|km\b|يورو)/g;

/**
 * Stellt eine Frage. Wirft nie: Jeder Ausgang ist ein Zustand, den das Fenster
 * anzeigen kann.
 *
 * @param {string} frage
 * @param {Array<{ von: "gast" | "bot", text: string }>} verlauf
 * @returns {Promise<{ art: "antwort", antwort: string, quellen: Array<{ titel: string, pfad: string }> }
 *   | { art: "uebergabe", sprache: string } | { art: "zuSchnell" | "pause" | "fehler" }>}
 */
export async function chatFragen(frage, verlauf) {
  try {
    const antwort = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(FRIST_MS),
      body: JSON.stringify({
        frage,
        verlauf: verlauf.slice(-MAX_VERLAUF).map(({ von, text }) => ({ rolle: von, text })),
      }),
    });
    if (antwort.status === 429) return { art: "zuSchnell" };
    if (antwort.status === 503) return { art: "pause" };
    if (!antwort.ok) return { art: "fehler" };
    const daten = await antwort.json();
    return daten.uebergabe
      ? { art: "uebergabe", sprache: daten.sprache }
      : { art: "antwort", antwort: daten.antwort.replace(ZAHL_VOR_EINHEIT, "$1\u00A0"), quellen: daten.quellen };
  } catch {
    return { art: "fehler" };
  }
}
