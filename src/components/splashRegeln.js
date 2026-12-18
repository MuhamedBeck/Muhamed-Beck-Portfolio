/**
 * When the first-visit splash may run. Kept free of React so the rules can be
 * tested on their own (tests/splash-regeln.test.js).
 *
 * The splash is a React component, so it can only appear once the bundle has
 * run. The page itself is prerendered HTML and paints long before that on a
 * slow connection: measured on 18.12.2026 on a throttled phone, the finished
 * homepage was on screen for 0.7 s, then the splash covered it and the hero
 * animated in a second time, readable again only after about 5.5 s. On /en and
 * /ar it happened on every connection, because those routes are lazy and the
 * prerendered page always paints first. So the splash now runs only while
 * nothing has been painted yet; once the visitor has seen the page, it stays.
 *
 * Nor does it run for anyone who has asked the system for less motion. The
 * typing, the bar, the gliding chips and the dots are the whole point of the
 * screen, and two seconds of a still splash would only be a wait.
 */

/* Without Paint Timing there is no way to ask whether something is on screen.
   By this point after navigation the prerendered page has painted in practice,
   so a later start counts as "already painted". */
export const SPAETESTENS_MS = 800;

/**
 * @param {Pick<Performance, "getEntriesByType" | "now">} [perf]
 * @param {readonly string[] | undefined} [typen] PerformanceObserver.supportedEntryTypes
 * @returns {boolean} true when the browser has already painted the page
 */
export function seiteSchonGemalt(
  perf = globalThis.performance,
  typen = globalThis.PerformanceObserver?.supportedEntryTypes
) {
  try {
    if (Array.isArray(typen) && typen.includes("paint")) {
      return perf.getEntriesByType("paint").length > 0;
    }
    return perf.now() > SPAETESTENS_MS;
  } catch {
    // Unknown, so behave as before and let the splash run.
    return false;
  }
}

/**
 * @param {Pick<Window, "matchMedia"> | undefined} [fenster]
 * @returns {boolean} true when the visitor asked the system for reduced motion
 */
export function wenigerBewegung(fenster = globalThis.window) {
  try {
    return fenster?.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches === true;
  } catch {
    return false;
  }
}

/**
 * @param {{ gesehen: boolean, amEinstieg: boolean, gemalt: boolean, ruhig: boolean }} lage
 * @returns {boolean}
 */
export function splashDarfLaufen({ gesehen, amEinstieg, gemalt, ruhig }) {
  return !gesehen && amEinstieg && !gemalt && !ruhig;
}
