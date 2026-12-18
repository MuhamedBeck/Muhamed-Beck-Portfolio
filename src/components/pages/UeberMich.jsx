import { Link } from "react-router-dom";
import { PageShell } from "../PageShell";
import { Section } from "../Section";
import profilePicture from "../../assets/profilepicture.webp";
import { ANFRAGE_KNOPF, FESTPREIS, PERSON, RATE_MAX, RATE_MIN, SOCIAL, UST_KURZ, euro } from "../../content/site";
import { LinkArrow } from "../LinkArrow";
import { WERDEGANG, WERDEGANG_STAND } from "../../content/lebenslauf.de";
import { Werdegang } from "../Werdegang";
import { Werkzeuge } from "../Werkzeuge";
import { DOLMETSCHER_PFAD, UEBER_MICH_VERWEIS } from "../../content/dolmetscher.verweise";

// The site had no About page in German at all, which is the single biggest
// structural gap it had. This is where the Person entity lives: an assistant
// asked "who is Muhamed Beck" needs one authoritative page stating the role,
// the employer, the city and the verifiable history. Everything here must match
// LinkedIn, GitHub and the Impressum exactly, because matching those values
// across sources is how a machine confirms they describe the same person.

const STATIONS = [
  {
    period: "seit 09/2025",
    role: "AI Automation Manager",
    org: "TOPEOPLE Group GmbH, Frankfurt am Main",
    text: "Automatisierung der Recruiting-Prozesse mit n8n, Zapier und GPT, darunter eine KI-Telefonvorqualifizierung, die neue Bewerber wenige Minuten nach dem Eingang anruft und rund 1.900 Anrufe im Monat auswertet. Seit 03/2026 außerdem Lead-Entwickler der internen CRM-Plattform, die HubSpot und RecruitCRM abgelöst hat und von 54 Mitarbeitenden genutzt wird. Auslieferung über GitHub und Vercel, mit Audit-Logging und automatisierter Fehler-Triage.",
  },
  {
    period: "07/2024 bis 09/2025",
    role: "Full-Stack Developer und AI Integration Lead",
    org: "Phoenix Parkservice, freiberuflich",
    text: "Buchungs- und Verwaltungssoftware mit Spring Boot und Angular, dazu KI-gestützte SEO-Automatisierung mit n8n. Der organische Traffic stieg in drei Monaten um 35 Prozent.",
  },
  {
    period: "02/2022 bis 09/2024",
    role: "Full-Stack Developer und Masterarbeit",
    org: "INFOMOTION GmbH",
    text: "Masterarbeit über ein Maven-Plugin, das mit Large Language Models automatisch Unit-Tests für Java-Spring-Boot-Projekte erzeugt. Die Testabdeckung stieg von 9 auf 42 Prozent, der Schreibaufwand für Tests sank je Projekt von 1.440 auf 30 Minuten.",
  },
  {
    period: "10/2022 bis 02/2023",
    role: "Projektstudent Elastic-Stack",
    org: "Red Reply, Frankfurt am Main",
    text: "Log-Analytics-Dashboard mit Elasticsearch, Logstash und Kibana für über 25.000 Logeinträge pro Tag aus mehreren Anwendungen. Architektur, Infrastruktur und Projektumfang eigenständig definiert, Ergebnisse vor Mentoren und Hochschulgutachtern präsentiert.",
  },
  {
    period: "05/2021 bis 10/2021",
    role: "Praktikant Cryptography Engineering",
    org: "Deutsche Bank, Eschborn",
    text: "Proof of Concept für einen Signature Validation Service zur automatisierten Prüfung elektronischer Signaturen. Aufbau und Betrieb der VMs im Crypto-Lab, Definition von Validierungsregeln und Trust-Lists.",
  },
];

/* Werkzeuge mit ihrem Zeichen, wie im Lebenslauf; `items` nur noch für das,
   wofür es kein Zeichen gibt. Dieselben Werkzeuge wie vorher, nur sichtbar. */
const SKILLS = [
  {
    title: "Automatisierung",
    werkzeuge: ["n8n", "zapier", "make"],
    items: "Webhooks, REST, OAuth2, Rate-Limit- und Retry-Strategien",
  },
  {
    title: "KI und LLM",
    werkzeuge: [
      "openai",
      { marke: "azure", name: "Azure OpenAI" },
      { marke: "anthropic", name: "Anthropic Claude" },
      "langchain",
      "twilio",
    ],
    items: "RAG, Prompt Engineering, Voice-AI über WebRTC",
  },
  {
    title: "Systeme",
    werkzeuge: [
      "hubspot",
      "recruitcrm",
      "personio",
      "stripe",
      "slack",
      "calendly",
      "docuseal",
      "supabase",
      "elasticsearch",
    ],
  },
  {
    title: "Entwicklung",
    werkzeuge: [
      "react",
      "angular",
      "typescript",
      "java",
      "springboot",
      "python",
      "nodejs",
      "docker",
      "kubernetes",
      { marke: "gitlab", name: "GitLab CI/CD" },
    ],
  },
];

const UeberMich = () => (
  <PageShell
    label="Über mich"
    headline="Muhamed Nur Beck"
    intro="AI Automation Manager und Full-Stack-Entwickler in Frankfurt am Main. Ich automatisiere Geschäftsprozesse mit n8n und KI, hauptberuflich bei der TOPEOPLE Group GmbH und freiberuflich für Unternehmen, die dasselbe brauchen.">
    <Section className="!pt-0">
      <div className="grid gap-x-12 gap-y-10 md:grid-cols-[auto_1fr] md:items-start">
        <img
          src={profilePicture}
          alt={`${PERSON.name}, ${PERSON.jobTitles[0]} aus ${PERSON.city}`}
          width="661"
          height="850"
          loading="lazy"
          decoding="async"
          className="h-44 w-44 rounded-full border border-hairline-strong object-cover"
          style={{ objectPosition: "center 18%" }}
        />
        <div className="max-w-[58ch] space-y-5 leading-relaxed text-paper-soft">
          <p>
            Ich habe an der Frankfurt University of Applied Sciences Wirtschaftsinformatik
            studiert, den Bachelor 2022 und den Master 2024. Seitdem arbeite ich an der
            Stelle, an der Software und Prozesse aufeinandertreffen: nicht an Modellen,
            sondern daran, dass ein Modell im richtigen Moment das Richtige tut und die
            Daten danach im richtigen System landen.
          </p>
          <p>
            Der Grund, warum ich vor allem über Automatisierung schreibe, ist banal: Ich
            mache das jeden Tag. Die Zahlen auf dieser Seite stammen aus Systemen, die
            produktiv laufen, nicht aus Demos. Was ich nicht selbst gebaut habe, verkaufe
            ich auch nicht.
          </p>
          <p>
            Ich spreche Deutsch, Englisch und Arabisch.
            {UEBER_MICH_VERWEIS.vor}
            <Link
              to={DOLMETSCHER_PFAD}
              className="text-paper-soft underline decoration-hairline-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent">
              {UEBER_MICH_VERWEIS.link}
            </Link>
            {UEBER_MICH_VERWEIS.nach} Anfragen beantworte ich innerhalb
            von 24 Stunden, und wenn sich Ihr Vorhaben nicht rechnet,
            sage ich das im Erstgespräch statt hinterher.
          </p>
          {/* What can be booked, right after the introduction. This page gets
              most of the clicks from search (11 of 24 from August to November
              2026, nearly all for his name), and until 07.11.2026 its only
              request button sat at the very end, below CV and skills. */}
          <p className="text-paper">
            Freiberuflich buchbar für n8n-Automatisierung, KI-Agenten und Websites:{" "}
            {RATE_MIN} bis {RATE_MAX}&nbsp;€ pro Stunde, ein erster Workflow als Pilot zum Festpreis von{" "}
            {euro(FESTPREIS.pilot)}, Websites ab {euro(FESTPREIS.website)}, Überarbeitungen ab{" "}
            {euro(FESTPREIS.update)}. {UST_KURZ}.
          </p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link to="/kontakt" className="btn-ghost btn-accent">
              {ANFRAGE_KNOPF}
            </Link>
            <Link to="/leistungen" className="link-arrow">
              Alle Leistungen <LinkArrow />
            </Link>
          </div>
          <p className="flex flex-wrap gap-x-6 gap-y-2 pt-2">
            <Link to="/lebenslauf" className="link-arrow">
              Vollständiger Lebenslauf <LinkArrow />
            </Link>
            <a
              href={SOCIAL.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="link-arrow">
              LinkedIn <LinkArrow extern />
            </a>
            <a
              href={SOCIAL.github}
              target="_blank"
              rel="noopener noreferrer"
              className="link-arrow">
              GitHub <LinkArrow extern />
            </a>
          </p>
        </div>
      </div>
    </Section>

    <Section className="!pt-0">
      <h2 className="label">Stationen</h2>
      {/* The path at a glance before the five stations in words. */}
      <div className="mt-8 mb-14">
        <Werdegang eintraege={WERDEGANG} stand={WERDEGANG_STAND} />
      </div>
      <ol className="mt-8">
        {STATIONS.map((station) => (
          <li
            key={station.period}
            className="border-t border-hairline py-8 md:grid md:grid-cols-[14rem_1fr] md:gap-x-12">
            <div>
              <p className="text-sm font-medium text-paper-mute tabular-nums">
                {station.period}
              </p>
              <h3 className="mt-3 text-lg font-normal text-paper">{station.role}</h3>
              <p className="mt-1 text-sm text-paper-mute">{station.org}</p>
            </div>
            <p className="mt-4 max-w-[62ch] leading-relaxed text-paper-soft md:mt-0">
              {station.text}
            </p>
          </li>
        ))}
      </ol>
    </Section>

    <Section className="!pt-0">
      <h2 className="label">Womit ich arbeite</h2>
      <dl className="mt-8 grid gap-x-12 gap-y-8 md:grid-cols-2">
        {SKILLS.map((skill) => (
          <div key={skill.title} className="border-t border-hairline pt-5">
            <dt className="text-lg font-normal text-paper">{skill.title}</dt>
            <dd className="mt-4">
              <Werkzeuge werkzeuge={skill.werkzeuge} gross />
              {skill.items ? (
                <p className="mt-4 leading-relaxed text-paper-mute">{skill.items}</p>
              ) : null}
            </dd>
          </div>
        ))}
      </dl>

      <hr className="rule mt-16" />

      <div className="max-w-2xl pt-12">
        <h2 className="headline-sub">Klingt passend?</h2>
        <p className="intro mt-5">
          Schreiben Sie mir, welcher Prozess Sie am meisten Zeit kostet. Sie bekommen
          innerhalb von 24 Stunden eine Einschätzung per Mail.
        </p>
        <Link to="/kontakt" className="btn-ghost btn-accent mt-8">
          {ANFRAGE_KNOPF}
        </Link>
      </div>
    </Section>
  </PageShell>
);

export default UeberMich;
