import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { LuArrowUp, LuBookOpen, LuMessageCircle } from "react-icons/lu";
import { CONTACT, mailtoHref } from "../content/site";
import { MAX_FRAGE, chatFragen } from "../services/chat";
import { useBereit } from "./useBereit";

/**
 * The chatbot of this website, live, in a chat window.
 *
 * It stands on the page that sells chatbots, so it has to show what that page
 * promises: it says it is a machine before the first answer, names the page an
 * answer comes from, and hands over instead of guessing. The answers and all
 * checks on them come from worker/chat.js; this component only shows them.
 *
 * The conversation lives in this component and nowhere else. Leaving the page
 * or reloading it ends the conversation, which is what the privacy policy says.
 */
const BLASE = {
  gast: "ms-auto rounded-2xl rounded-ee-sm bg-accent text-accent-ink",
  bot: "me-auto rounded-2xl rounded-es-sm border border-hairline bg-ink text-paper",
};

const KONTAKTWEGE = {
  [CONTACT.email]: mailtoHref(),
  [CONTACT.phoneDisplay]: `tel:${CONTACT.phone}`,
};
const KONTAKT_MUSTER = new RegExp(
  `(${Object.keys(KONTAKTWEGE).map((weg) => weg.replace(/[.+]/g, "\\$&")).join("|")})`
);

/* Mail und Telefon aus einer Antwort zum Antippen. */
const MitKontakt = ({ text }) =>
  text.split(KONTAKT_MUSTER).map((teil, index) =>
    KONTAKTWEGE[teil] ? (
      <a key={index} href={KONTAKTWEGE[teil]} className="underline underline-offset-4">
        <bdi dir="ltr">{teil}</bdi>
      </a>
    ) : (
      teil
    )
  );

/* Nur die Nachricht bestimmt ihre Schreibrichtung. Stünde dir="auto" an der
   ganzen Zeile, entschiede das deutsche „Chatbot:“ für Screenreader davor, und
   eine arabische Antwort liefe von links nach rechts. Die Sprechblase selbst
   bleibt auf ihrer Seite. */
export const Zeile = ({ zeile, daten }) => (
  <li className={`chat-zeile max-w-[88%] px-4 py-2.5 text-[0.9375rem] leading-relaxed ${BLASE[zeile.von]}`}>
    <span className="sr-only">{daten.sprecher[zeile.von]}</span>
    <div dir="auto">
      <MitKontakt text={zeile.text} />
      {zeile.weiter ? (
        <Link
          to="/kontakt"
          state={{ nachricht: zeile.weiter.frage }}
          className="mt-2 block w-fit text-sm text-accent underline underline-offset-4">
          {zeile.weiter.knopf}
        </Link>
      ) : null}
    </div>
    {zeile.quellen?.length ? (
      <span className="mt-2 flex items-start gap-1.5 text-xs leading-relaxed text-paper-mute">
        <LuBookOpen aria-hidden="true" focusable="false" className="mt-0.5 shrink-0" />
        <span>
          {daten.quelle}{" "}
          {zeile.quellen.map((quelle, index) => (
            <span key={quelle.pfad}>
              {index > 0 ? ", " : null}
              <Link to={quelle.pfad} className="text-paper-soft underline underline-offset-2 hover:text-accent">
                {quelle.titel}
              </Link>
            </span>
          ))}
        </span>
      </span>
    ) : null}
  </li>
);

/* Was der Chatbot zu einem Ausgang sagt, und ob das Formular angeboten wird. */
const alsZeile = (ergebnis, frage, daten) => {
  if (ergebnis.art === "antwort") return { von: "bot", text: ergebnis.antwort, quellen: ergebnis.quellen };
  const uebergabe = daten.uebergabe[ergebnis.sprache] ?? daten.uebergabe.de;
  if (ergebnis.art === "uebergabe") return { von: "bot", text: uebergabe.text, weiter: { frage, knopf: uebergabe.knopf } };
  if (ergebnis.art === "pause") return { von: "bot", text: daten.pause, weiter: { frage, knopf: uebergabe.knopf } };
  return { von: "bot", text: daten[ergebnis.art] };
};

export const LiveChat = ({ daten }) => {
  const bereit = useBereit();
  const [zeilen, setZeilen] = useState([]);
  const [eingabe, setEingabe] = useState("");
  const [laeuft, setLaeuft] = useState(false);
  const verlauf = useRef(null);
  const feld = useRef(null);

  /* Nur das Fenster rollt mit, nie die Seite. */
  useEffect(() => {
    if (zeilen.length) verlauf.current?.scrollTo({ top: verlauf.current.scrollHeight });
  }, [zeilen, laeuft]);

  const stellen = async (text) => {
    const frage = text.trim();
    if (!frage || laeuft) return;
    setZeilen((alt) => [...alt, { von: "gast", text: frage }]);
    setEingabe("");
    setLaeuft(true);
    const ergebnis = await chatFragen(frage, zeilen);
    setZeilen((alt) => [...alt, alsZeile(ergebnis, frage, daten)]);
    setLaeuft(false);
  };

  return (
    <section
      aria-label={daten.titel}
      className="overflow-hidden rounded-[14px] border border-hairline-strong bg-surface">
      <p className="flex items-center gap-2.5 border-b border-hairline px-4 py-3 text-sm text-paper-dim sm:px-5">
        <LuMessageCircle aria-hidden="true" focusable="false" className="shrink-0 text-accent" />
        {daten.titel}
      </p>

      <div
        ref={verlauf}
        role="log"
        tabIndex={0}
        aria-label={daten.verlauf}
        aria-busy={laeuft}
        className="h-[21rem] overflow-y-auto overscroll-contain px-4 py-5 sm:px-5">
        <p className="text-center text-xs leading-relaxed text-paper-mute">{daten.hinweis}</p>
        <ol className="mt-5 flex flex-col gap-3">
          <Zeile zeile={{ von: "bot", text: daten.gruss }} daten={daten} />
          {zeilen.map((zeile, index) => (
            <Zeile key={index} zeile={zeile} daten={daten} />
          ))}
        </ol>
        {laeuft ? (
          <p className="chat-wartet mt-3 text-sm text-paper-mute">{daten.schreibt}</p>
        ) : null}
        {zeilen.length ? null : (
          <ul className="mt-4 flex flex-col items-end gap-2">
            {daten.beispiele.map((beispiel) => (
              <li key={beispiel}>
                <button
                  type="button"
                  disabled={!bereit}
                  onClick={() => {
                    stellen(beispiel);
                    // Der Knopf verschwindet gleich. Der Fokus geht ins Gespräch
                    // und nicht ins Feld, sonst klappt auf dem Telefon die
                    // Tastatur über die Antwort.
                    verlauf.current?.focus({ preventScroll: true });
                  }}
                  className="cursor-pointer rounded-2xl border border-hairline-strong px-4 py-2 text-start text-sm text-paper-dim transition-colors hover:border-accent hover:text-paper">
                  {beispiel}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <form
        onSubmit={(ereignis) => {
          ereignis.preventDefault();
          stellen(eingabe);
          // Der Sendeknopf wird gleich gesperrt und verlöre den Fokus.
          feld.current?.focus({ preventScroll: true });
        }}
        className="flex items-center gap-2 border-t border-hairline px-3 py-3 sm:px-4">
        <label htmlFor="chat-frage" className="sr-only">
          {daten.feld}
        </label>
        <input
          ref={feld}
          id="chat-frage"
          name="frage"
          type="text"
          dir="auto"
          value={eingabe}
          onChange={(ereignis) => setEingabe(ereignis.target.value)}
          maxLength={MAX_FRAGE}
          placeholder={daten.feld}
          autoComplete="off"
          enterKeyHint="send"
          className="min-w-0 flex-1 rounded-lg border border-paper-mute/70 bg-ink px-3.5 py-2.5 text-base text-paper transition placeholder:text-paper-mute focus:border-accent"
        />
        <button
          type="submit"
          disabled={!bereit || laeuft || !eingabe.trim()}
          aria-label={daten.senden}
          className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-accent text-accent-ink transition-opacity disabled:cursor-default disabled:opacity-45">
          <LuArrowUp aria-hidden="true" focusable="false" size={20} />
        </button>
      </form>
      <p className="px-4 pb-3 text-xs leading-relaxed text-paper-mute sm:px-5">
        {daten.datenschutz}{" "}
        <Link to="/datenschutz" className="underline underline-offset-2 hover:text-accent">
          {daten.datenschutzVerweis}
        </Link>
      </p>
      {/* Ohne Skript antwortet hier niemand. Den Satz zeigt index.css nur dann. */}
      {bereit ? null : (
        <p className="ohne-skript px-4 pb-4 text-sm leading-relaxed text-paper-soft sm:px-5">
          {daten.ohneSkript}{" "}
          <a href={mailtoHref()} className="text-accent underline-offset-4 hover:underline">
            {CONTACT.email}
          </a>
          .
        </p>
      )}
    </section>
  );
};
