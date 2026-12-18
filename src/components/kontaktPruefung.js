/**
 * Checks the contact form on /kontakt before it is sent, so every problem can
 * be named under its own field. Until 18.12.2026 the browser did this with its
 * own bubble, which names one field at a time, disappears after a moment and
 * is not styled like the page. Kept free of React for the tests
 * (tests/kontakt-pruefung.test.js).
 */

/* The same rule the field's pattern attribute has carried since type="email"
   alone let "max@firma" through, and such a request cannot be answered. */
export const EMAIL_MUSTER = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

/** Field order on the page: the first field with a problem gets the focus. */
export const PFLICHTFELDER = ["name", "email", "service_type", "message"];

/**
 * @param {{ name?: string, email?: string, service_type?: string, message?: string }} daten
 * @returns {Record<string, string>} one message per field with a problem, empty when all is fine
 */
export function pruefeKontakt({ name = "", email = "", service_type = "", message = "" }) {
  const fehler = {};
  if (!name.trim()) fehler.name = "Bitte geben Sie Ihren Namen an.";
  if (!email.trim()) {
    fehler.email = "Bitte geben Sie Ihre E-Mail-Adresse an.";
  } else if (!EMAIL_MUSTER.test(email.trim())) {
    fehler.email = "Bitte eine vollständige E-Mail-Adresse, z. B. name@firma.de.";
  }
  if (!service_type) fehler.service_type = "Bitte wählen Sie aus, worum es geht.";
  if (!message.trim()) fehler.message = "Bitte beschreiben Sie kurz Ihr Vorhaben.";
  return fehler;
}
