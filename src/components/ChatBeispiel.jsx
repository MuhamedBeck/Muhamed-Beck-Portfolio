import { LuBookOpen, LuCheck, LuMessageCircle } from "react-icons/lu";

/**
 * A short sample conversation in a chat window.
 *
 * Shows the three things a buyer wants to know about a chatbot before anything
 * else: it says it is a machine, it names where an answer comes from, and it
 * hands over instead of guessing. The window shares ground and border with the
 * workflow windows, so the figures on the site read as one family.
 *
 * Real text in an ordered list, not a drawing: it reflows on a phone, and a
 * screen reader hears who is speaking before each line. The lines appear one
 * after the other with the same class the other figures use, which also covers
 * reduced motion and the case without JavaScript.
 */
const SPRECHER = { gast: "Besucher: ", bot: "Chatbot: " };

const BLASE = {
  gast: "ms-auto rounded-2xl rounded-ee-sm bg-accent text-accent-ink",
  bot: "me-auto rounded-2xl rounded-es-sm border border-hairline bg-ink text-paper",
};

export const ChatBeispiel = ({ daten, verzoegerung = 0 }) => {
  const einblenden = (schritt) => ({ "--wf-delay": `${verzoegerung + schritt * 0.55}s` });
  const letzte = daten.nachrichten.length;

  return (
    <div className="overflow-hidden rounded-[14px] border border-hairline-strong bg-surface">
      <p className="flex items-center gap-2.5 border-b border-hairline px-4 py-3 text-sm text-paper-dim sm:px-5">
        <LuMessageCircle aria-hidden="true" focusable="false" className="shrink-0 text-accent" />
        {daten.titel}
      </p>
      <div className="px-4 py-5 sm:px-5">
        <p className="text-center text-xs leading-relaxed text-paper-mute">{daten.hinweis}</p>
        <ol className="mt-5 flex flex-col gap-3">
          {daten.nachrichten.map((zeile, index) => (
            <li
              key={zeile.text}
              className={`wf-ein max-w-[85%] px-4 py-2.5 text-[0.9375rem] leading-relaxed ${BLASE[zeile.von]}`}
              style={einblenden(index)}>
              <span className="sr-only">{SPRECHER[zeile.von]}</span>
              {zeile.text}
              {zeile.quelle ? (
                <span className="mt-1.5 flex items-center gap-1.5 text-xs text-paper-mute">
                  <LuBookOpen aria-hidden="true" focusable="false" className="shrink-0" />
                  Quelle: {zeile.quelle}
                </span>
              ) : null}
            </li>
          ))}
        </ol>
        <p
          className="wf-ein mt-5 flex items-center justify-center gap-2 border-t border-hairline pt-4 text-sm text-paper-soft"
          style={einblenden(letzte)}>
          <LuCheck aria-hidden="true" focusable="false" className="shrink-0 text-success" />
          {daten.uebergabe}
        </p>
      </div>
    </div>
  );
};
