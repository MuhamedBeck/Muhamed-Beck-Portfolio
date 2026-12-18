import { Link } from "react-router-dom";
import { PageShell } from "../../PageShell";
import { Section } from "../../Section";
import { WorkflowDiagram } from "./WorkflowDiagram";
import { Grafik } from "../../Grafik";
import { FaqListe } from "../../FaqListe";
import { ANFRAGE_ZUSAGE, PREIS_TEXT, REICHWEITE_TEXT } from "../../../content/leistungen.de";
import { ANFRAGE_KNOPF, RATE_TEXT } from "../../../content/site";
import { LinkArrow } from "../../LinkArrow";
import { Stimmen } from "../../Stimmen";
import { PilotAngebot } from "../../PilotAngebot";
import { TerminBuchen } from "../../TerminBuchen";
import { ANKER_SCHLUSS, AnfrageLeiste, AnfrageStart } from "./AnfrageLeiste";

/* Ziel und Beschriftung der Anfrage, an einer Stelle abgeleitet. Sie stehen
   jetzt dreimal auf der Seite: unter der Einleitung, in der mobilen Leiste und
   im Schluss-CTA. Dreimal von Hand geschrieben liefen sie auseinander.

   Die Leistung reist im Abfrageteil mit, damit das Formular sie vorbelegen
   kann. Der Wert ist der Pfad-Slug, damit Ziel und Vorbelegung dieselbe
   Quelle haben. */
const anfrageZiel = (data) => `/kontakt?leistung=${data.path.split("/").pop()}`;

/**
 * Landing page template for a service.
 *
 * Section order follows how someone actually evaluates a supplier: what this
 * is, what it looks like in practice, what is included, how a project runs,
 * what it costs, what it produced before, and the objections they are about to
 * raise. Price sits before proof on purpose, because it is the question people
 * leave over.
 */
/* Ein Bild im Seitenkopf statt der leeren rechten Hälfte: ein echter Workflow
   oder echte Messwerte, je nach Leistung, mit Herkunft und Verweis darunter. */
const HeroBild = ({ data }) => (
  <figure className="m-0">
    <Grafik bild={data} imKopf />
    <figcaption className="mt-4 max-w-[52ch] text-sm leading-relaxed text-paper-mute">
      {data.text}
      {data.link ? (
        <>
          {" "}
          <Link
            to={data.link}
            className="text-paper-soft underline decoration-hairline-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent">
            {data.linkText}
          </Link>
        </>
      ) : null}
    </figcaption>
  </figure>
);

/* A figure in the body of the page under its own heading: a chart, a table,
   a decision tree. Most belong near the top, where the page shows what the
   service looks like. One marked `vorFragen` answers an objection instead
   (which tool, which hosting) and sits directly above the questions, so the
   way from offer to price stays as short as it was. */
const Abbildung = ({ abbildung }) => (
  <Section className="!pt-0">
    <figure className="m-0 border-t border-hairline pt-8">
      <h2 className="headline-sub max-w-[32ch]">{abbildung.titel}</h2>
      <div className="mt-8">
        <Grafik bild={abbildung.bild} />
      </div>
      {abbildung.text ? (
        <figcaption className="mt-4 max-w-[68ch] text-sm leading-relaxed text-paper-mute">
          {abbildung.text}
        </figcaption>
      ) : null}
    </figure>
  </Section>
);

export const LeistungPage = ({ data }) => (
  <PageShell
    label={data.badge}
    headline={data.h1}
    intro={data.intro}
    aside={data.heroBild ? <HeroBild data={data.heroBild} /> : undefined}
    aktion={<AnfrageStart to={anfrageZiel(data)} label={ANFRAGE_KNOPF} preis={data.preisKurz} />}>

    <Section className="!pt-0">
      <div className="grid gap-x-10 gap-y-10 md:grid-cols-3">
        {data.szenarien.map((szenario, index) => (
          <div
            key={szenario.title}
            className="stagger border-t border-hairline pt-6"
            style={{ "--fade-delay": `${index * 80}ms` }}>
            <h2 className="text-lg font-normal text-paper">{szenario.title}</h2>
            <p className="mt-3 leading-relaxed text-paper-soft">{szenario.text}</p>
          </div>
        ))}
      </div>
    </Section>

    {data.flow ? (
      <Section className="!pt-0">
        <WorkflowDiagram data={data.flow} />
      </Section>
    ) : null}

    {/* Figures in the body of the page, each under its own heading. Until
        07.11.2026 a service page could carry a single picture in its header,
        and everything else was prose. */}
    {(data.abbildungen ?? [])
      .filter((abbildung) => !abbildung.vorFragen)
      .map((abbildung) => (
        <Abbildung key={abbildung.titel} abbildung={abbildung} />
      ))}

    <Section className="!pt-0">
      <h2 className="label">Leistungen im Überblick</h2>
      <ul className="mt-8 grid gap-x-12 md:grid-cols-2">
        {data.leistungen.map((item) => (
          <li
            key={item}
            className="flex items-start gap-3 border-t border-hairline py-4 text-paper-dim">
            <span aria-hidden="true" className="mt-1 text-xs text-accent">
              ✓
            </span>
            <span className="leading-relaxed">{item}</span>
          </li>
        ))}
      </ul>
    </Section>

    {/* Not on the pages with the pilot offer: its workflow drawing below
        already shows how a project runs, so the steps told it a second time.
        Left out there since 18.12.2026 to make those pages shorter on a
        phone; every other service keeps its own steps. */}
    {data.pilot ? null : (
      <Section className="!pt-0">
        <h2 className="label">So läuft ein Projekt ab</h2>
        <ol className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {data.ablauf.map((step, index) => (
            <li
              key={step.title}
              className="stagger border-t border-hairline pt-6"
              style={{ "--fade-delay": `${index * 70}ms` }}>
              {/* The <ol> numbers the steps for screen readers already. */}
              <span aria-hidden="true" className="text-sm font-medium text-paper-mute tabular-nums">
                {index + 1}
              </span>
              <h3 className="mt-4 text-lg font-normal text-paper">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-paper-soft">{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>
    )}

    {data.pilot ? (
      <Section className="!pt-0">
        <PilotAngebot />
      </Section>
    ) : null}

    <Section className="!pt-0">
      <div className="grid gap-x-12 gap-y-6 border-t border-hairline pt-8 md:grid-cols-[1fr_1.4fr]">
        <div>
          {/* The rate itself is one source, so this page, the FAQ, llms.txt and
              the ProfessionalService priceRange cannot drift apart. What the
              rate means differs per service though: a voice agent carries a
              per-minute cost the hourly rate says nothing about. So the
              explanation beside it is overridable and the number is not.

              The one exception is a service sold at a fixed price. Someone
              buying a website compares totals, so that page leads with
              preisKurz, built from FESTPREIS in site.js, and names the hourly
              rate in its preisText for whatever goes beyond the base scope. */}
          <h2 className="label">{data.preisKurz ? "Festpreise" : "Stundensatz"}</h2>
          <p className="headline-sub mt-4">{data.preisKurz ?? RATE_TEXT}</p>
        </div>
        <div>
          <p className="leading-relaxed text-paper-soft">{data.preisText ?? PREIS_TEXT}</p>
          {/* Die Reichweite steht unter dem Satz, nicht daneben: Wer aus Wien
              liest, hat gerade den Preis gesehen und fragt als Nächstes, ob er
              für ihn überhaupt gilt. */}
          <p className="mt-4 text-sm leading-relaxed text-paper-mute">
            {data.reichweiteText ?? REICHWEITE_TEXT}
          </p>
        </div>
      </div>
    </Section>

    <Section className="!pt-0">
      <div className="grid gap-x-12 gap-y-8 border-t border-hairline pt-8 md:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className="label">Ergebnis aus der Praxis</h2>
          {/* stat is optional on purpose. This slot renders at text-5xl and
              reads as a measurement, so it may only hold one. Where there is no
              measured figure the label carries the result on its own, which is
              what this site argues for elsewhere: "Ohne diese Ausgangsmessung
              ist jede Prozentzahl hinterher wertlos." */}
          {data.caseStudy.stat ? (
            <p className="mt-5 text-5xl font-light tabular-nums text-paper">
              {data.caseStudy.stat}
            </p>
          ) : null}
          <p
            className={`max-w-[26ch] text-sm text-paper-mute ${
              data.caseStudy.stat ? "mt-3" : "mt-5"
            }`}>
            {data.caseStudy.statLabel}
          </p>
        </div>
        <div>
          <p className="leading-relaxed text-paper-soft">{data.caseStudy.text}</p>
          <Link to={data.caseStudy.link} className="link-arrow mt-4">
            {data.caseStudy.linkText}
            <LinkArrow />
          </Link>
        </div>
      </div>
    </Section>

    {/* Die Stimme des Auftraggebers zum Projekt, das diese Leistung belegt,
        direkt unter dem Ergebnis. Bis Oktober 2026 stand das einzige
        freigegebene Zitat, das über eine Website, auf der Startseite und in
        der Fallstudie, aber nicht auf der Seite, die Websites verkauft. Ohne
        freigegebene Stimme zum Projekt rendert die Komponente nichts. */}
    <Stimmen projekt={data.caseStudy.link} />

    {(data.abbildungen ?? [])
      .filter((abbildung) => abbildung.vorFragen)
      .map((abbildung) => (
        <Abbildung key={abbildung.titel} abbildung={abbildung} />
      ))}

    {/* Visible text and the FAQPage JSON-LD read from this same array, so the
        two can never disagree.

        Collapsed since the draft of 29.10.2026: eight fully open answers were
        about a screen of uninterrupted text on every service page. The answers
        stay in the HTML, so search engines and in-page search still find them;
        only the reader decides what to open. */}
    <Section className="!pt-0">
      <h2 className="label">Häufige Fragen</h2>
      <FaqListe fragen={data.faq} />
    </Section>

    {/* The guides linked out to the service pages; nothing linked back. Six
        money pages pointing at zero articles left the whole Ratgeber cluster
        without internal authority from the strongest pages on the site. */}
    {data.weiterlesen ? (
      <Section className="!pt-0">
        <div className="border-t border-hairline pt-8">
          <h2 className="label">Weiterlesen</h2>
          <ul className="mt-5 flex flex-col gap-3">
            {data.weiterlesen.map((item) => (
              <li key={item.path}>
                <Link to={item.path} className="link-arrow">
                  {item.label}
                  <LinkArrow />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    ) : null}

    <Section className="!pt-0">
      {/* Asked the same question on every page: "Passt das zu Ihrem Prozess?",
          followed by an offer to say whether it can be automated. On the
          webentwicklung page that is the wrong question twice over, because
          nobody wants to know whether their website can be automated.

          A visitor who has just read a page about telephone agents should be
          asked about missed calls, not about processes. So the wording comes
          from the service, and the generic version stays as the fallback for
          any page that has not been given its own. */}
      <div id={ANKER_SCHLUSS} className="max-w-2xl border-t border-hairline pt-12">
        <h2 className="headline-sub">
          {data.cta?.headline ?? "Passt das zu Ihrem Prozess?"}
        </h2>
        <p className="intro mt-5">
          {data.cta?.intro ??
            "Schreiben Sie mir kurz, worum es geht. Sie bekommen innerhalb von 24 Stunden eine echte Einschätzung, ob und wie sich das automatisieren lässt."}
        </p>
        {/* Wer neunhundert Woerter ueber n8n gelesen hat, sollte die Leistung
            nicht im Auswahlfeld erneut suchen muessen — das war der einzige
            Bruch in einem sonst kurzen Weg, und er sass genau dort, wo die
            Kaufabsicht am hoechsten ist. */}
        <Link to={anfrageZiel(data)} className="btn-ghost btn-accent mt-8">
          {ANFRAGE_KNOPF}
        </Link>
        <p className="mt-5 text-sm text-paper-mute">
          {ANFRAGE_ZUSAGE} · Frankfurt und remote in Deutschland, Österreich und der
          Schweiz
        </p>
        <TerminBuchen className="mt-6" />
      </div>
    </Section>

    <AnfrageLeiste to={anfrageZiel(data)} label={ANFRAGE_KNOPF} />
  </PageShell>
);
