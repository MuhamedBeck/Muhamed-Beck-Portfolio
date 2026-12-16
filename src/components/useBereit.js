import { useSyncExternalStore } from "react";

/* Nichts zu abonnieren: Der Wert wechselt nur einmal, vom vorgerenderten HTML
   (false) zum Browser, in dem React läuft (true). */
const abonnieren = () => () => {};
const imBrowser = () => true;
const imVorrendern = () => false;

/** Ob React im Browser läuft. Bis dahin bleiben Sendeknöpfe gesperrt. */
export const useBereit = () => useSyncExternalStore(abonnieren, imBrowser, imVorrendern);
