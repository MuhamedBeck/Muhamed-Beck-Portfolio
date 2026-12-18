// Shared chrome strings: things that appear on more than one page.
//
// German is the reference object. scripts/check-i18n.js fails the build when
// the two key sets diverge, so a new German key without an English one is a
// build error rather than an `undefined` in the markup.
//
// Both locales live in one file on purpose: with two languages, seeing them
// side by side makes a missing or drifting translation obvious in review.

import { ANFRAGE_KNOPF, FESTPREIS, euro } from "../../content/site.js";

const de = {
  languageSwitcher: "Sprache wählen",
  skipToContent: "Zum Inhalt springen",
  backToHome: "Zurück zur Startseite",
  openMenu: "Menü öffnen",
  closeMenu: "Menü schließen",
  menu: "Menü",
  requestProject: ANFRAGE_KNOPF,
  /* Seit 07.11.2026 mit dem Pilot: ChatGPT ruft die Startseite am häufigsten
     ab (Cloudflare, Oktober 2026), und dort stand der Einstieg mit Preis erst
     weit unten. Nur auf Deutsch, die anderen Sprachen bieten ihn nicht an. */
  replyPromise: `Einstieg: Pilot zum Festpreis von ${euro(FESTPREIS.pilot)} · Antwort in 24 Stunden · Frankfurt und remote`,
  techStack: "Werkzeuge, mit denen ich arbeite",
  linkedinAria: "LinkedIn-Profil",
  githubAria: "GitHub-Profil",
  themeToLight: "Zur hellen Ansicht wechseln",
  themeToDark: "Zur dunklen Ansicht wechseln",
  mailBetreff: "Anfrage über muhamedbeck.com",
  terminBuchen: "Termin direkt buchen",
  /* Der Splash spricht seit 18.12.2026 die Sprache der Seite; die Wortmarke
     „<Hello World/>“ bleibt in allen gleich (components/LoadingScreen.jsx). */
  splashWillkommen: "Willkommen bei Muhamed Nur Beck",
  splashLaden: "Wird geladen",
  /* Die zwei direkten Wege unter dem Handy-Menü (components/MobileMenu.jsx). */
  anrufen: "Anrufen",
  mailSchreiben: "E-Mail schreiben",
  /* Steht nur im vorgerenderten HTML vor dem gesperrten Sendeknopf und wird
     nur sichtbar, wenn kein Skript läuft (components/AnfrageStatus.jsx). */
  formularOhneSkript: "Das Formular braucht JavaScript. Sie erreichen mich direkt:",
};

const en = {
  languageSwitcher: "Choose language",
  skipToContent: "Skip to content",
  backToHome: "Back to home",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  menu: "Menu",
  requestProject: "Start a project",
  replyPromise: "Reply within 24 hours · Frankfurt and remote",
  techStack: "Tech stack and tools",
  linkedinAria: "LinkedIn profile",
  githubAria: "GitHub profile",
  themeToLight: "Switch to the light theme",
  themeToDark: "Switch to the dark theme",
  mailBetreff: "Enquiry via muhamedbeck.com",
  terminBuchen: "Book a call directly",
  splashWillkommen: "Welcome to Muhamed Nur Beck's Portfolio",
  splashLaden: "Loading Portfolio",
  anrufen: "Call",
  mailSchreiben: "Send an email",
  formularOhneSkript: "This form needs JavaScript. You can reach me directly:",
};

/* Arabisch, Hocharabisch (فصحى).
 *
 * Rückübersetzung, damit ohne Arabischkenntnisse prüfbar bleibt, was hier steht:
 *
 *   languageSwitcher  Sprache wählen
 *   skipToContent     Zum Inhalt springen
 *   backToHome        Zurück zur Startseite
 *   openMenu          Menü öffnen
 *   closeMenu         Menü schließen
 *   menu              Menü
 *   requestProject    Ein Projekt starten
 *   replyPromise      Antwort innerhalb von 24 Stunden · Frankfurt und remote
 *   techStack         Werkzeuge, mit denen ich arbeite
 *   linkedinAria      Profil auf LinkedIn
 *   githubAria        Profil auf GitHub
 *   themeToLight      Zur hellen Ansicht wechseln
 *   themeToDark       Zur dunklen Ansicht wechseln
 *   mailBetreff       Anfrage über muhamedbeck.com
 *   terminBuchen      Link zur Terminbuchung bei Cal.com
 *   formularOhneSkript  Dieses Formular braucht JavaScript. Sie können mich
 *                       direkt erreichen:
 *
 * Der Mitteltrenner in replyPromise steht zwischen einem lateinischen und einem
 * arabischen Lauf. Er ist ein neutrales Zeichen, und der Bidi-Algorithmus
 * ordnet solche Stellen je nach Umgebung um. */
const ar = {
  languageSwitcher: "اختر اللغة",
  skipToContent: "الانتقال إلى المحتوى",
  backToHome: "العودة إلى الصفحة الرئيسية",
  openMenu: "فتح القائمة",
  closeMenu: "إغلاق القائمة",
  menu: "القائمة",
  requestProject: "ابدأ مشروعًا",
  replyPromise: "رد خلال 24 ساعة · فرانكفورت وعن بُعد",
  techStack: "التقنيات والأدوات",
  linkedinAria: "الملف الشخصي على لينكد إن",
  githubAria: "الملف الشخصي على غيت هب",
  themeToLight: "التبديل إلى المظهر الفاتح",
  themeToDark: "التبديل إلى المظهر الداكن",
  mailBetreff: "استفسار عبر muhamedbeck.com",
  terminBuchen: "احجز موعدًا مباشرة",
  splashWillkommen: "أهلاً بك في موقع محمد نور بيك",
  splashLaden: "جارٍ التحميل",
  anrufen: "اتصال",
  mailSchreiben: "إرسال بريد إلكتروني",
  formularOhneSkript: "يحتاج هذا النموذج إلى JavaScript. يمكنك التواصل معي مباشرة:",
};

export default { de, en, ar };
