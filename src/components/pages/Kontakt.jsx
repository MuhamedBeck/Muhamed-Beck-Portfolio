import { useEffect, useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import emailjs from "@emailjs/browser";
import { FaEnvelope, FaPhone, FaLinkedin } from "react-icons/fa";
import { PageShell } from "../PageShell";
import { Section } from "../Section";
import { CONTACT, RATE_TEXT, SOCIAL, mailtoHref } from "../../content/site";
import { TerminBuchen } from "../TerminBuchen";
import { EMAILJS, EMAILJS_IS_CONFIGURED } from "../../content/emailjs";
import { LEISTUNGEN } from "../../content/leistungen.de";
import { PILOT } from "../../content/pilot.de";
import ui from "../../i18n/dict/ui";
import { Honeypot } from "../Honeypot";
import { Bestaetigung, SendeKnopf } from "../AnfrageStatus";
import {
  anfrageArchivieren,
  hatSpamverdacht,
  mailMitVerdacht,
  oderNichtAngegeben,
} from "../../services/anfrage";

// Seite gibt es nur auf Deutsch, deshalb steht der Betreff fest. Siehe mailtoHref in site.js.
const MAIL_HREF = mailtoHref(ui.de.mailBetreff);

// The direct channels stay alongside the form rather than being replaced by it.
// Some people will always rather pick up the phone, and a page that only offers
// a form quietly loses them.
const CHANNELS = [
  {
    icon: FaEnvelope,
    label: "E-Mail",
    value: CONTACT.email,
    href: MAIL_HREF,
    note: "Antwort innerhalb von 24 Stunden, werktags meist deutlich schneller.",
  },
  {
    icon: FaPhone,
    label: "Telefon",
    value: CONTACT.phoneDisplay,
    href: `tel:${CONTACT.phone}`,
    note: "Direkt anrufen oder eine Nachricht hinterlassen, ich rufe zurück.",
  },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    value: "Muhamed Nur Beck",
    href: SOCIAL.linkedin,
    note: "Für alles, was sich schneller in einer Nachricht klären lässt.",
  },
];

// Aus den Leistungen abgeleitet statt danebengepflegt. Die frueher hier
// stehende Liste war von Hand gefuehrt und hatte sechs Eintraege fuer sieben
// Leistungen: die Webentwicklung fehlte vollstaendig, wer von dieser Seite kam,
// konnte sein eigenes Anliegen nicht auswaehlen. Abgeleitet kann das nicht mehr
// passieren — eine neue Leistung erscheint hier von selbst.
const SONSTIGES = "Etwas anderes oder noch unklar";

// Der Pilot zuerst: Er ist das Angebot mit Preis, und ?leistung=pilot belegt
// ihn vor, wenn jemand von "Pilot anfragen" kommt.
// Dolmetschen steht seit 18.12.2026 mit in der Liste: Es ist ein Angebot neben
// den anderen, hat aber keine Seite unter /leistungen und fiel deshalb heraus.
const ARTEN = [
  { slug: PILOT.slug, label: PILOT.kontaktLabel },
  ...LEISTUNGEN.map((leistung) => ({
    slug: leistung.path.split("/").pop(),
    label: leistung.hero.kurz,
  })),
  { slug: "dolmetschen", label: "Dolmetschen und Übersetzen (Arabisch)" },
];

const ANFRAGE_ARTEN = [...ARTEN.map((art) => art.label), SONSTIGES];

/** Beschriftung zu einem Slug aus dem Abfrageteil, oder leer bei Unbekanntem. */
const artZuSlug = (slug) => ARTEN.find((art) => art.slug === slug)?.label ?? "";

/* Woher die Anfrage kommt, freiwillig und vom Absender selbst angegeben.

   Die Seite setzt bewusst keine Statistik und keine Cookies ein, und genau
   deshalb wusste im Oktober 2026 niemand, woher die ersten beiden Anfragen
   kamen: Die Search Console zeigte seit dem 18.09. null Klicks aus der Suche,
   die Mails kamen trotzdem. Eine Frage im Formular beantwortet das ohne
   jedes Tracking, und eine Antwort des Absenders ist ohnehin genauer als
   jeder Referrer, weil sie auch Empfehlungen und KI-Assistenten erfasst, die
   keinen hinterlassen.

   Optional, weil eine Pflichtfrage nach dem Weg hierher die Anfrage selbst
   kosten kann. */
const HERKUNFT = [
  "Google-Suche",
  "ChatGPT, Perplexity oder anderer KI-Assistent",
  "LinkedIn",
  "Empfehlung",
  "Verzeichnis (freelancermap, GULP …)",
  "Sonstiges",
];

/* Was schon getippt ist, übersteht einen Abstecher auf eine andere Seite,
   etwa zur Datenschutzerklärung, und das Zurück. Vorher war das Formular
   danach leer. Nur im Speicher dieser Seitenansicht, ohne Storage und ohne
   Cookie: Nach dem Neuladen oder dem Absenden ist es weg. */
let entwurf = null;

const Kontakt = () => {
  // useSearchParams statt window.location: waehrend des Prerenders gibt es kein
  // window, und ein direkter Zugriff darauf wuerde den Build abbrechen. Ohne
  // Abfrageteil liefert es einen leeren String, das Feld steht dann wie bisher
  // auf "Bitte auswaehlen".
  const [suchParameter] = useSearchParams();
  const vorbelegt = artZuSlug(suchParameter.get("leistung"));
  // Eine Frage, die der Chatbot nicht beantworten konnte. Sie reist im Verlauf
  // der Seite mit, nicht in der Adresse: Dort stünde sie im Protokoll.
  const mitgebracht = useLocation().state?.nachricht;

  const [formData, setFormData] = useState(() => ({
    name: "",
    email: "",
    company: "",
    herkunft: "",
    message: "",
    ...entwurf,
    ...(entwurf?.message || !mitgebracht ? {} : { message: mitgebracht }),
    service_type: vorbelegt || entwurf?.service_type || "",
  }));
  useEffect(() => {
    entwurf = formData;
  }, [formData]);
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Ein ausgefülltes unsichtbares Feld ist nur ein Verdacht: Autofill oder ein
    // Passwortmanager können es auch bei einem Menschen füllen. Die Anfrage geht
    // deshalb trotzdem hinaus, in Mail und Archiv als Spamverdacht gekennzeichnet.
    // Bis 14.11.2026 wurde sie hier verworfen, mit Erfolgsmeldung und ohne Spur.
    const verdacht = hatSpamverdacht(e.currentTarget);
    setLoading(true);
    setError(false);

    // Everything in one field for the original EmailJS template, which only
    // knows {{name}}, {{email}} and {{message}}. The template in
    // docs/emailjs-vorlage.html reads the separate fields below instead.
    const combinedMessage = [
      `Art der Anfrage: ${formData.service_type}`,
      formData.company ? `Unternehmen: ${formData.company}` : null,
      formData.herkunft ? `Gefunden über: ${formData.herkunft}` : null,
      `\nBeschreibung:\n${formData.message}`,
    ]
      .filter(Boolean)
      .join("\n");

    // Zweiter Weg, ohne darauf zu warten: Datei im privaten Repository.
    anfrageArchivieren({
      formular: "kontakt",
      name: formData.name,
      email: formData.email,
      unternehmen: formData.company,
      leistung: formData.service_type,
      herkunft: formData.herkunft,
      nachricht: formData.message,
      spamverdacht: verdacht,
    });

    try {
      await emailjs.send(
        EMAILJS.serviceId,
        EMAILJS.templateId,
        mailMitVerdacht(
          {
            name: formData.name,
            email: formData.email,
            message: combinedMessage,
            beschreibung: formData.message,
            leistung: oderNichtAngegeben(formData.service_type),
            unternehmen: oderNichtAngegeben(formData.company),
            herkunft: oderNichtAngegeben(formData.herkunft),
            formular: "Kontaktformular, muhamedbeck.com/kontakt",
          },
          verdacht
        ),
        EMAILJS.publicKey
      );
      setSent(true);
      setFormData({
        name: "",
        email: "",
        company: "",
        service_type: "",
        herkunft: "",
        message: "",
      });
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  // No placeholders: every field has a real label, and a placeholder that
  // disappears on typing is not a label.
  const inputClass =
    "w-full rounded-lg border border-paper-mute/70 bg-surface px-4 py-3 text-paper transition focus:border-accent";
  const labelClass = "mb-2 block text-sm text-paper-mute";

  return (
    <PageShell
      label="Kontakt"
      headline="Kostenlose Einschätzung"
      intro="Schicken Sie mir Ihre Website-Adresse oder beschreiben Sie Ihren Ablauf in ein paar Sätzen. Sie bekommen innerhalb von 24 Stunden per Mail die drei wichtigsten Punkte und einen Preisrahmen. Lieber sprechen? Dann buchen Sie direkt einen Termin.">
      <Section className="!pt-0">
        <div className="grid gap-x-14 gap-y-16 md:grid-cols-[1.25fr_1fr]">
          <div>
            <h2 className="label">Anfrage senden</h2>
            {/* Auf dem Handy stehen Telefon und Mail sonst erst unter dem
                ganzen Formular (rund 1.700 px tief). Wer lieber anruft, soll
                das sofort können; am Desktop steht beides rechts daneben. */}
            <p className="mt-4 text-sm text-paper-soft md:hidden">
              Lieber direkt?{" "}
              <a href={`tel:${CONTACT.phone}`} className="text-accent underline-offset-4 hover:underline">
                Anrufen: {CONTACT.phoneDisplay}
              </a>{" "}
              ·{" "}
              <a href={MAIL_HREF} className="text-accent underline-offset-4 hover:underline">
                E-Mail schreiben
              </a>
            </p>
            <TerminBuchen className="mt-5" />

            {!EMAILJS_IS_CONFIGURED ? (
              /* No EmailJS credentials in this build, so a form could only
                 fail. The direct channels beside this already cover it. */
              <p className="mt-6 leading-relaxed text-paper-soft">
                Das Formular ist gerade nicht verfügbar. Schreiben Sie mir bitte
                direkt an{" "}
                <a
                  href={MAIL_HREF}
                  className="text-accent hover:underline">
                  {CONTACT.email}
                </a>
                .
              </p>
            ) : sent ? (
              <Bestaetigung titel="Ihre Anfrage ist angekommen.">
                Sie hören innerhalb von 24 Stunden von mir. Keine Antwort erhalten?
                Dann direkt an{" "}
                <a
                  href={MAIL_HREF}
                  className="text-accent hover:underline">
                  {CONTACT.email}
                </a>
                .
              </Bestaetigung>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-6">
                <Honeypot />
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className={labelClass} htmlFor="kontakt-name">
                      Name *
                    </label>
                    <input
                      id="kontakt-name"
                      type="text"
                      name="name"
                      required
                      autoComplete="name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="kontakt-email">
                      E-Mail *
                    </label>
                    <input
                      id="kontakt-email"
                      type="email"
                      // type="email" alone accepted "max@firma", and such a request
                      // cannot be answered.
                      pattern={"[^@\\s]+@[^@\\s]+\\.[^@\\s]+"}
                      title="Bitte eine vollständige E-Mail-Adresse, z. B. name@firma.de"
                      name="email"
                      required
                      autoComplete="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass} htmlFor="kontakt-firma">
                    Unternehmen (optional)
                  </label>
                  <input
                    id="kontakt-firma"
                    type="text"
                    name="company"
                    autoComplete="organization"
                    value={formData.company}
                    onChange={(e) =>
                      setFormData({ ...formData, company: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass} htmlFor="kontakt-art">
                    Worum geht es? *
                  </label>
                  <select
                    id="kontakt-art"
                    name="service_type"
                    required
                    value={formData.service_type}
                    onChange={(e) =>
                      setFormData({ ...formData, service_type: e.target.value })
                    }
                    className={`${inputClass} cursor-pointer`}>
                    <option value="" disabled>
                      Bitte auswählen
                    </option>
                    {ANFRAGE_ARTEN.map((art) => (
                      <option key={art} value={art}>
                        {art}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className={labelClass} htmlFor="kontakt-herkunft">
                    Wie sind Sie auf mich aufmerksam geworden? (optional)
                  </label>
                  <select
                    id="kontakt-herkunft"
                    name="herkunft"
                    value={formData.herkunft}
                    onChange={(e) =>
                      setFormData({ ...formData, herkunft: e.target.value })
                    }
                    className={`${inputClass} cursor-pointer`}>
                    <option value="">Keine Angabe</option>
                    {HERKUNFT.map((weg) => (
                      <option key={weg} value={weg}>
                        {weg}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  {/* Neutral statt "Welcher Prozess kostet Sie am meisten
                      Zeit?": Die Frage passte nur zur Automatisierung, und wer
                      eine Website anfragen wollte, fand sich darin nicht. */}
                  <label className={labelClass} htmlFor="kontakt-nachricht">
                    Beschreiben Sie kurz Ihr Vorhaben *
                  </label>
                  <textarea
                    id="kontakt-nachricht"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className={`${inputClass} resize-none`}
                  />
                  <p className="mt-3 text-sm leading-relaxed text-paper-mute">
                    Hilfreich, aber kein Pflichtprogramm: die Adresse Ihrer jetzigen
                    Website, welche Systeme im Spiel sind (CRM, ATS, ERP, Shop, interne
                    Tools), ob es einen Zeitrahmen gibt und womit Sie heute arbeiten.
                  </p>
                </div>

                {error && (
                  <p className="text-sm text-danger" role="alert">
                    Die Anfrage konnte nicht gesendet werden. Schreiben Sie mir bitte
                    direkt an{" "}
                    <a
                      href={MAIL_HREF}
                      className="underline underline-offset-2">
                      {CONTACT.email}
                    </a>
                    .
                  </p>
                )}

                <SendeKnopf laedt={loading} ladeText="Wird gesendet">
                  Anfrage senden
                </SendeKnopf>

                <p className="text-sm text-paper-mute">
                  Kostenlos · Antwort per Mail innerhalb von 24 Stunden · Frankfurt
                  und remote
                </p>
                <p className="text-sm text-paper-mute">
                  Ihre Angaben nutze ich nur, um Ihre Anfrage zu beantworten. Mehr
                  dazu in der{" "}
                  <Link to="/datenschutz" className="underline underline-offset-2 hover:text-paper">
                    Datenschutzerklärung
                  </Link>
                  .
                </p>
              </form>
            )}
          </div>

          <div>
            <h2 className="label">Direkt erreichbar</h2>
            <ul className="mt-6">
              {CHANNELS.map((channel) => (
                <li key={channel.label} className="border-t border-hairline py-6">
                  <a href={channel.href} className="group block">
                    <span className="flex items-center gap-3">
                      <channel.icon
                        className="h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span className="text-lg text-paper underline-offset-4 group-hover:underline">
                        {channel.value}
                      </span>
                    </span>
                    <span className="mt-2 block text-sm text-paper-mute">
                      {channel.note}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm leading-relaxed text-paper-mute">
              Lieber telefonieren oder kurz schreiben? Genauso gut. Das Formular ist
              ein Angebot, keine Voraussetzung.
            </p>
          </div>
        </div>

        <hr className="rule mt-20" />

        <div className="grid gap-x-12 gap-y-10 pt-10 md:grid-cols-3">
          <div>
            <h2 className="label">Konditionen</h2>
            <p className="leading-relaxed text-paper-soft">{RATE_TEXT}</p>
            <p className="mt-3 leading-relaxed text-paper-soft">
              Einstieg: {PILOT.kurz}.
            </p>
          </div>
          <div>
            <h2 className="label">Arbeitsweise</h2>
            <p className="leading-relaxed text-paper-soft">
              Remote in ganz Deutschland, Österreich und der Schweiz. Vor Ort im
              Rhein-Main-Gebiet nach Absprache.
            </p>
          </div>
          <div>
            <h2 className="label">Einschätzung</h2>
            <p className="leading-relaxed text-paper-soft">
              Kostenlos und unverbindlich. Wenn sich das Vorhaben in Ihrem Fall nicht
              rechnet, sage ich das.
            </p>
          </div>
        </div>
      </Section>
    </PageShell>
  );
};

export default Kontakt;
