import { FaEnvelope, FaPhone, FaLinkedin, FaGithub } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useDict, useLocale } from "../i18n";
import { ROUTES, getGroupRoute, sectionsFor } from "../routes/registry.js";
import { CONTACT, PERSON, SOCIAL, mailtoHref } from "../content/site";
import nav from "../i18n/dict/nav";
import ui from "../i18n/dict/ui";

// Columns are built from the route registry rather than a hand-written list, so
// a new landing page is linked from every page on the site the moment it is
// registered. That internal link is what keeps crawl depth at one hop, and it
// is the cheapest distribution any new page gets.
const columnFor = (locale, prefix) =>
  ROUTES.filter(
    (route) => route.locale === locale && route.path.startsWith(prefix)
  ).map((route) => ({ to: route.path, label: route.navLabel ?? route.h1 }));

const FooterColumn = ({ title, links }) =>
  links.length ? (
    <div>
      <h2 className="label !text-paper-mute">{title}</h2>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={link.to}>
            <Link
              to={link.to}
              className="-my-1.5 inline-block py-1.5 text-sm leading-snug text-paper-soft transition-colors duration-300 hover:text-paper">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  ) : null;

/**
 * @param {{ ohneLeistungen?: boolean }} props `ohneLeistungen` leaves out the
 *   column of services. Set by the German homepage, whose own services section
 *   lists every one of them in groups; with the hero register and this column
 *   the page named them three times (until 18.12.2026).
 */
const Footer = ({ ohneLeistungen = false }) => {
  const t = useDict(nav).footer;
  const chrome = useDict(ui);
  const locale = useLocale();
  const dolmetscher = getGroupRoute("dolmetscher", locale);
  // Die Seite mit allen Profilen gibt es nur auf Deutsch; in en und ar ist
  // das undefined und der Link entfällt.
  const profile = getGroupRoute("links", locale);

  const abschnitte = sectionsFor(locale);
  const leistungen = columnFor(locale, `${abschnitte.services}/`);
  /* Interpreting sits in the services column, next to the other offers,
     wherever there is such a column (German). /en and /ar have no service
     subpages, so their column stays empty and the link stays in the bottom
     row. Until 18.12.2026 it was in the bottom row everywhere, between the
     legal links, although the offer is meant to stand beside the others. */
  const dolmetscherInSpalte = Boolean(dolmetscher && leistungen.length);
  const services = dolmetscherInSpalte
    ? [...leistungen, { to: dolmetscher.path, label: t.dolmetscher }]
    : leistungen;
  // Guides exist only in German today; columnFor returns [] for the others and
  // FooterColumn renders nothing, which is the intended outcome.
  const guides = columnFor(locale, "/ratgeber/");
  const projects = columnFor(locale, `${abschnitte.projects}/`);

  return (
    <footer
      className="w-full border-t border-hairline bg-ink pt-16"
      style={{ paddingBottom: "max(2rem, env(safe-area-inset-bottom, 20px))" }}>
      <div className="mx-auto max-w-6xl px-4">
        {/* The contact block is not a link list and does not want a link
            list's width. The address is 171px wide and the four equal columns
            gave it 158 at 390px and 160 at 768px, so it broke across two lines
            at every size below a wide desktop. Measured, not guessed: the
            earlier reading of "two lines on desktop too" was the icon's own box
            being counted as a second line.

            So it spans the row on phones, and from md it gets a track sized to
            what it actually holds while the three link columns share the rest.
            Link labels wrap happily; an email address does not. */}
        <div
          className={`grid grid-cols-2 gap-x-8 gap-y-10 ${
            ohneLeistungen
              ? "md:grid-cols-[1fr_1fr_minmax(11rem,auto)]"
              : "md:grid-cols-[1fr_1fr_1fr_minmax(11rem,auto)]"
          }`}>
          {ohneLeistungen ? null : <FooterColumn title={t.services} links={services} />}
          <FooterColumn title={t.guides} links={guides} />
          <FooterColumn title={t.projects} links={projects} />

          <div className="col-span-2 md:col-span-1">
            <h2 className="label !text-paper-mute">{t.contact}</h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={mailtoHref(chrome.mailBetreff)}
                  className="-my-1.5 inline-flex items-center gap-2 py-1.5 text-sm text-paper-soft transition-colors duration-300 hover:text-paper">
                  <FaEnvelope className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {/* bdi: in an Arabic run the address and the number are Latin
                      islands, and the "+" of the number jumped to its end. */}
                  <bdi>{CONTACT.email}</bdi>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${CONTACT.phone}`}
                  className="-my-1.5 inline-flex items-center gap-2 py-1.5 text-sm text-paper-soft transition-colors duration-300 hover:text-paper">
                  <FaPhone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <bdi dir="ltr">{CONTACT.phoneDisplay}</bdi>
                </a>
              </li>
            </ul>

            {/* 44 px per icon, pulled back by the padding so the first icon
                still lines up with the column. They were 16 px targets. */}
            <div className="mt-3 -ms-3.5 flex items-center">
              <a
                href={SOCIAL.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-11 items-center justify-center text-paper-soft transition-colors duration-300 hover:text-paper"
                aria-label={chrome.linkedinAria}>
                <FaLinkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={SOCIAL.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-11 items-center justify-center text-paper-soft transition-colors duration-300 hover:text-paper"
                aria-label={chrome.githubAria}>
                <FaGithub className="h-4 w-4" aria-hidden="true" />
              </a>
              {/* Zwei Symbole zeigen zwei Profile; der Textlink führt zu allen.
                  Die Beschriftung ist das navLabel der Route. */}
              {profile ? (
                <Link
                  to={profile.path}
                  className="inline-flex h-11 items-center px-2 text-sm text-paper-soft transition-colors duration-300 hover:text-paper">
                  {profile.navLabel ?? profile.h1}
                </Link>
              ) : null}
            </div>
          </div>
        </div>

        <hr className="rule mt-14" />

        <div className="flex flex-col items-center gap-3 pt-6 text-xs text-paper-mute sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {PERSON.name}. {t.rights}
          </p>
          <p className="hidden sm:block">{t.tagline}</p>
          <div className="flex flex-wrap items-center justify-center gap-x-5">
            {/* Legal pages stay German regardless of interface language: they
                are the legally binding text and a translation would only add
                exposure. */}
            <Link to="/impressum" className="-my-2 py-2 transition-colors hover:text-paper-dim">
              {t.imprint}
            </Link>
            <Link to="/datenschutz" className="-my-2 py-2 transition-colors hover:text-paper-dim">
              {t.privacy}
            </Link>
            {/* The interpreter pages, in the visitor's language, where no
                services column carries them (see dolmetscherInSpalte). */}
            {dolmetscher && !dolmetscherInSpalte ? (
              <Link to={dolmetscher.path} className="-my-2 py-2 transition-colors hover:text-paper-dim">
                {t.dolmetscher}
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
