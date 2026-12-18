import { RevealOnScroll } from "./RevealOnScroll";

/**
 * Section shell with the house rhythm.
 *
 * Spacing is designed pairwise: each section pads 48px on mobile to 80px on
 * desktop per edge, so two adjacent sections add up to the 96 to 160px gap the
 * layout is built around. Keeping that in one place is the only way the rhythm
 * survives twenty pages. It was 64 to 112px per edge until 18.12.2026; the
 * pages ran to 12 to 16 phone screens, and a gap of 224px of black between two
 * blocks read as empty rather than generous.
 *
 * RevealOnScroll adds `is-ready` once the section enters the viewport, which is
 * what starts the workflow run, the bars and the rings inside it. Text and
 * headings no longer fade up as they scroll in (`ohne-einblenden`, index.css):
 * since 18.12.2026 only the homepage hero has an entrance.
 */
export const Section = ({ id, children, className = "" }) => (
  <RevealOnScroll>
    <section id={id} className={`ohne-einblenden px-4 py-12 md:py-20 ${className}`}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  </RevealOnScroll>
);

/**
 * Label, headline and optional intro, on the shared stagger ladder.
 *
 * The label is an optional quiet line above the headline. Leave it out where
 * it would only repeat the headline; the homepage did that five times until
 * 18.12.2026.
 *
 * `as` sets the heading level. It defaults to h2 because most uses are section
 * headings, but the page title has to pass "h1". Hardcoding h2 here left every
 * page built on PageShell without a top-level heading at all.
 */
export const SectionHeader = ({ label, headline, intro, as: Heading = "h2" }) => (
  <header>
    {label ? (
      <p className="label stagger" style={{ "--fade-delay": "0ms" }}>
        {label}
      </p>
    ) : null}
    <Heading
      className="headline reveal-line mt-6 max-w-[20ch]"
      style={{ "--fade-delay": "80ms" }}>
      {/* The inner span is what .reveal-line animates; do not remove it. */}
      <span>{headline}</span>
    </Heading>
    {intro ? (
      <p className="intro stagger mt-7 max-w-[52ch]" style={{ "--fade-delay": "200ms" }}>
        {intro}
      </p>
    ) : null}
  </header>
);
