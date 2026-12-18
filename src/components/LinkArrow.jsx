import { useLocale } from "../i18n";
import { localeConfig } from "../i18n/locales.js";

/**
 * The trailing arrow on a link.
 *
 * Two kinds since 18.12.2026: → for a page of this site, ↗ (with `extern`) for
 * a link that leaves it, such as LinkedIn, a booking page or the mail app.
 * Before, every internal link carried ↗ as well, which promises the visitor
 * that the click takes them elsewhere.
 *
 * It exists as a component because the glyphs are not mirrored by the browser.
 * U+2192 and U+2197 have bidi class Other Neutral, so they keep pointing right
 * no matter the direction of the text around them. In a right-to-left page the
 * arrow sits at the visual left end of the link and would point back into the
 * words it is supposed to lead away from. The mirrored glyphs (U+2190, U+2196)
 * are different characters and have to be chosen, not derived.
 *
 * aria-hidden everywhere, because the link text already says where it goes.
 */
export const LinkArrow = ({ className = "", extern = false }) => {
  const rtl = localeConfig(useLocale()).dir === "rtl";
  const zeichen = extern ? (rtl ? "↖" : "↗") : rtl ? "←" : "→";
  return (
    <span aria-hidden="true" className={className}>
      {zeichen}
    </span>
  );
};
