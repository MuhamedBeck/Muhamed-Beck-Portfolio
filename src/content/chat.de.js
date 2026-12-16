// Texte des Chatfensters auf /leistungen/chatbot-entwicklung.
//
// Das Fenster ist deutsch wie die Seite. Nur die Übergabe gibt es in drei
// Sprachen: Wer auf Arabisch fragt, bekommt die Antwort auf Arabisch und soll
// dann nicht mit einem deutschen Satz enden.

export const CHAT_FENSTER = {
  titel: "Fragen Sie den Chatbot",
  verlauf: "Gespräch",
  /* Nur für Screenreader, vor jeder Zeile. */
  sprecher: { gast: "Sie: ", bot: "Chatbot: " },
  hinweis: "Hier antwortet eine KI. Sie kennt nur die Inhalte dieser Website.",
  gruss: "Guten Tag! Was möchten Sie über Leistungen, Preise oder den Ablauf wissen?",
  /* Drei Bereiche, drei Fragen: Website, Chatbot, Dolmetschen. */
  beispiele: ["Was kostet eine Website?", "Geht ein Chatbot auch in WhatsApp?", "Dolmetschen Sie auch beim Arzt?"],
  feld: "Ihre Frage",
  senden: "Frage senden",
  schreibt: "Der Chatbot sucht auf der Website …",
  quelle: "Quelle:",
  uebergabe: {
    de: {
      text: "Dazu steht auf dieser Website nichts, und raten möchte ich nicht. Über das Formular kommt die Antwort innerhalb von 24 Stunden.",
      knopf: "Frage ins Formular übernehmen",
    },
    en: {
      text: "This website says nothing about that, and I would rather not guess. Send the question through the form and you will get an answer within 24 hours.",
      knopf: "Take the question to the form",
    },
    ar: {
      text: "لا يوجد على هذا الموقع ما يجيب عن هذا السؤال، ولا أريد التخمين. أرسل السؤال عبر النموذج وستصلك الإجابة خلال 24 ساعة.",
      knopf: "انقل السؤال إلى النموذج",
    },
  },
  pause: "Für heute sind alle Antworten des Chatbots verbraucht, morgen geht es weiter. Über das Formular kommt die Antwort innerhalb von 24 Stunden.",
  zuSchnell: "Das waren viele Fragen kurz hintereinander. Bitte versuchen Sie es in einer Minute noch einmal.",
  fehler: "Die Verbindung hat nicht geklappt. Bitte versuchen Sie es noch einmal.",
  datenschutz: "Bitte keine persönlichen Daten eingeben. Das Gespräch wird nicht gespeichert.",
  datenschutzVerweis: "Datenschutz",
  ohneSkript: "Der Chatbot braucht JavaScript. Schreiben Sie direkt an",
};
