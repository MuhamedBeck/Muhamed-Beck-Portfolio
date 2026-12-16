import { LegalPage } from "./LegalPage";
import { CONTACT, PERSON } from "../../content/site";

const EXT_LINK = "text-accent break-all hover:underline";

// Wording unchanged from the previous version: this is a legal document, and
// the migration here is presentational only.
const SECTIONS = [
  {
    title: "1. Verantwortlicher",
    body: (
      <>
        <p>Verantwortlicher für die Datenverarbeitung auf dieser Website ist:</p>
        <p>
          {PERSON.name}
          <br />
          Krögerstraße 4
          <br />
          60313 {PERSON.city}
          <br />
          Telefon:{" "}
          <a href={`tel:${CONTACT.phone}`} className="text-accent hover:underline">
            {CONTACT.phoneDisplay}
          </a>
          <br />
          E-Mail:{" "}
          <a href={`mailto:${CONTACT.email}`} className="text-accent hover:underline">
            {CONTACT.email}
          </a>
        </p>
      </>
    ),
  },
  {
    title: "2. Allgemeine Hinweise",
    body: (
      <>
        <p>
          Diese Datenschutzerklärung informiert Sie darüber, welche personenbezogenen
          Daten bei Ihrem Besuch dieser Website verarbeitet werden und welche Rechte
          Ihnen zustehen. Personenbezogene Daten sind alle Daten, mit denen Sie
          persönlich identifiziert werden können. Diese Website nutzt keine Cookies und
          setzt keine Tracking-Technologien von Werbenetzwerken ein.
        </p>
        <p>
          Aus technischen Gründen speichert die Website im sessionStorage Ihres Browsers
          ein einzelnes Merkmal ohne Personenbezug, das steuert, ob der Ladebildschirm
          beim wiederholten Aufruf innerhalb derselben Sitzung übersprungen wird. Dieses
          Merkmal wird beim Schließen des Browser-Tabs automatisch gelöscht (§ 25 Abs. 2
          Nr. 2 TDDDG).
        </p>
        <p>
          Wenn Sie über den Sonne-Mond-Schalter zwischen heller und dunkler Ansicht
          wechseln, wird Ihre Wahl im localStorage Ihres Browsers unter dem Schlüssel
          <code className="mx-1">theme</code>
          gespeichert, damit die Seite beim nächsten Besuch so aussieht, wie Sie sie
          verlassen haben. Der Wert lautet ausschließlich „light" oder „dark", enthält
          keinen Personenbezug und verlässt Ihr Gerät nicht. Er bleibt gespeichert, bis
          Sie ihn über die Einstellungen Ihres Browsers löschen. Da er allein Ihre
          ausdrückliche Wahl abbildet, ist auch dieser Zugriff nach § 25 Abs. 2 Nr. 2
          TDDDG einwilligungsfrei. Ohne eine solche Wahl speichert die Website nichts
          und richtet sich nach der Einstellung Ihres Betriebssystems.
        </p>
      </>
    ),
  },
  {
    title: "3. Hosting und Auslieferung (Cloudflare)",
    body: (
      <>
        <p>
          Diese Website wird über die Infrastruktur der Cloudflare, Inc., 101 Townsend
          Street, San Francisco, CA 94107, USA, ausgeliefert. Dort ist auch die Domain
          registriert. Beim Aufruf der Website verarbeitet Cloudflare automatisch
          technische Zugriffsdaten, darunter Ihre IP-Adresse, Datum und Uhrzeit des
          Zugriffs, die aufgerufene Adresse, Browsertyp und Betriebssystem. Diese
          Verarbeitung ist erforderlich, um die Seiteninhalte auszuliefern sowie
          Stabilität und Sicherheit zu gewährleisten, etwa zur Abwehr von Angriffen.
        </p>
        <p>
          Die Auslieferung an Besucher aus Deutschland erfolgt über europäische
          Standorte des Cloudflare-Netzwerks. Eine Verarbeitung in den USA lässt sich
          dabei nicht ausschließen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO
          (berechtigtes Interesse an einer sicheren und zuverlässigen Bereitstellung der
          Website). Mit Cloudflare besteht ein Vertrag zur Auftragsverarbeitung; die
          Übermittlung in die USA ist durch die EU-Standardvertragsklauseln abgesichert.
          Weitere Informationen finden Sie in der Datenschutzerklärung von Cloudflare:{" "}
          <a
            href="https://www.cloudflare.com/de-de/privacypolicy/"
            target="_blank"
            rel="noopener noreferrer"
            className={EXT_LINK}>
            cloudflare.com/de-de/privacypolicy
          </a>
        </p>
      </>
    ),
  },
  {
    /* Seit 07.11.2026, auf Entscheidung des Inhabers: Cloudflare Web
       Analytics ohne Banner. Er wurde darauf hingewiesen, dass ein Teil der
       Fachleute auch für cookielose Messung eine Einwilligung nach § 25 TDDDG
       verlangt; gerichtlich geklärt ist das für diesen Dienst nicht. */
    title: "4. Reichweitenmessung (Cloudflare Web Analytics)",
    body: (
      <>
        <p>
          Um zu verstehen, welche Seiten gelesen werden und über welche Wege Besucher
          auf diese Website kommen, nutze ich Cloudflare Web Analytics, einen Dienst
          der unter Ziffer 3 genannten Cloudflare, Inc. Beim Laden einer Seite
          übermittelt ein Skript von static.cloudflareinsights.com die aufgerufene
          Adresse, die verweisende Seite, Browser, Betriebssystem, Gerätetyp, das
          ungefähre Land und die Ladezeiten der Seite an Cloudflare.
        </p>
        <p>
          Der Dienst setzt keine Cookies, speichert nichts in Ihrem Browser und
          erstellt keine Profile; Ihre IP-Adresse wird nicht genutzt, um Sie
          wiederzuerkennen. Ich sehe nur zusammengefasste Zahlen, keine einzelnen
          Besucher. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes
          Interesse daran, die Website zu verbessern). Auftragsverarbeitung und
          Standardvertragsklauseln aus Ziffer 3 gelten auch hierfür. Wenn Sie die
          Messung verhindern möchten, blockieren Sie Skripte von
          static.cloudflareinsights.com in Ihrem Browser; die Website funktioniert
          dann ohne Einschränkung weiter.
        </p>
      </>
    ),
  },
  {
    title: "5. Kontaktformular (EmailJS und GitHub)",
    body: (
      <>
        <p>
          Wenn Sie mir über das Kontakt- oder Anfrageformular eine Nachricht senden,
          werden die von Ihnen eingegebenen Daten (Name, E-Mail-Adresse, ggf. Firma, Art
          der Anfrage, wie Sie auf mich aufmerksam wurden, und Nachrichtentext) zur
          Bearbeitung Ihrer Anfrage verarbeitet. Im Anfrageformular für Dolmetsch- und
          Übersetzungsleistungen kommen hinzu: Art der Anfrage, Sprachen, Anlass,
          Wunschtermin, Ort des Termins, die Sprache der Seite, von der Sie anfragen, und,
          wenn Sie sie angeben, Ihre Telefonnummer. Bitte tragen Sie dort keine
          Gesundheitsdaten, Aktenzeichen, Unterlagen oder Namen anderer Personen ein. Für
          den technischen Versand nutze ich
          den Dienst EmailJS (emailjs.com). Ihre Angaben werden dabei über die Server von
          EmailJS an mein E-Mail-Postfach übermittelt; dabei kann eine Datenverarbeitung
          außerhalb der EU stattfinden. Weitere Informationen:{" "}
          <a
            href="https://www.emailjs.com/legal/privacy-policy/"
            target="_blank"
            rel="noopener noreferrer"
            className={EXT_LINK}>
            emailjs.com/legal/privacy-policy
          </a>
        </p>
        <p>
          Zusätzlich speichere ich jede Anfrage als Datei in einem nicht öffentlichen
          Repository bei GitHub (GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco,
          CA 94107, USA), damit sie auch dann vollständig vorliegt, wenn eine E-Mail nicht
          ankommt, und ich Anfragen geordnet bearbeiten kann. Gespeichert werden dieselben
          Angaben wie oben, nicht aber Ihre IP-Adresse. Zum Schutz vor automatisierten
          Einsendungen enthält das Formular ein für Menschen unsichtbares Feld. War es beim
          Absenden ausgefüllt, wird die Anfrage in der E-Mail und in der Datei mit dem
          Vermerk „Spamverdacht“ gekennzeichnet; der Inhalt dieses Felds wird weder
          übertragen noch gespeichert. Die Übermittlung läuft über die
          Infrastruktur von Cloudflare (Ziffer 3); auch bei GitHub kann eine
          Datenverarbeitung außerhalb der EU stattfinden. Weitere Informationen:{" "}
          <a
            href="https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement"
            target="_blank"
            rel="noopener noreferrer"
            className={EXT_LINK}>
            docs.github.com/de/site-policy/privacy-policies
          </a>
        </p>
        <p>
          Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (Anbahnung bzw. Durchführung
          vorvertraglicher Maßnahmen) sowie Art. 6 Abs. 1 lit. f DSGVO (berechtigtes
          Interesse an der Bearbeitung von Anfragen). Ihre Daten werden an beiden Orten
          gelöscht, sobald sie für die Bearbeitung Ihrer Anfrage nicht mehr erforderlich
          sind und keine gesetzlichen Aufbewahrungspflichten entgegenstehen.
        </p>
        <p>
          Unterlagen für eine Übersetzung schicken Sie mir bitte per E-Mail. Ich verwende
          sie nur für diesen Auftrag und lösche sie nach Abschluss, soweit keine
          gesetzliche Aufbewahrungspflicht besteht. An einem Videotermin nehme ich über
          den Dienst teil, zu dem Sie oder die Praxis einladen.
        </p>
      </>
    ),
  },
  {
    /* Seit 07.11.2026: Terminbuchung über Cal.com und Ablage der Buchungen
       im privaten Archiv (worker/termin.js). */
    title: "6. Terminbuchung (Cal.com)",
    body: (
      <>
        <p>
          Für das kostenlose Erstgespräch können Sie einen Termin direkt buchen. Die
          Buchung läuft über Cal.com, einen Dienst der Cal.com, Inc. (USA). Folgen Sie dem
          Link „Termin direkt buchen“, geben Sie auf der Buchungsseite von Cal.com Ihren
          Namen, Ihre E-Mail-Adresse und auf Wunsch eine Anmerkung an; dort gelten auch
          die Datenschutzhinweise von Cal.com. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b
          DSGVO (Anbahnung eines Vertrags).
        </p>
        <p>
          Jede Buchung, Verschiebung und Absage meldet Cal.com an diese Website. Ich
          speichere dann Ihren Namen, Ihre E-Mail-Adresse, den Termin, Ihre Zeitzone und
          Ihre Anmerkungen wie eine Anfrage aus dem Formular in meinem nicht öffentlichen
          Repository bei GitHub (Ziffer 5). Zugangsdaten zum Videogespräch werden nicht
          gespeichert. Weitere Informationen:{" "}
          <a
            href="https://cal.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className={EXT_LINK}>
            cal.com/privacy
          </a>
        </p>
      </>
    ),
  },
  {
    title: "7. Kontakt über WhatsApp",
    body: (
      <p>
        Auf der Seite für Dolmetsch- und Übersetzungsleistungen können Sie mich über
        WhatsApp erreichen. Schon beim Öffnen des Verweises erhält WhatsApp technische
        Daten wie Ihre IP-Adresse. Anbieter ist die WhatsApp Ireland Limited, Merrion
        Road, Dublin 4, D04 X2K5, Irland; sie verarbeitet diese Daten in eigener
        Verantwortung, auch in den USA (EU-US Data Privacy Framework,
        Standardvertragsklauseln). Wenn Sie mir dort schreiben, erhalte ich Ihre
        Telefonnummer, Ihren Profilnamen und den Inhalt der Nachricht. Rechtsgrundlage
        ist Art. 6 Abs. 1 lit. b DSGVO, bei Anfragen für andere Personen Art. 6 Abs. 1
        lit. f DSGVO. Bitte senden Sie über WhatsApp keine Unterlagen und keine Angaben
        zur Gesundheit. Den Chatverlauf lösche ich, sobald Ihre Anfrage erledigt ist und
        keine Aufbewahrungspflicht besteht. Wenn Sie WhatsApp nicht nutzen möchten,
        erreichen Sie mich über das Formular, das Telefon oder die E-Mail-Adresse.
        Weitere Informationen:{" "}
        <a
          href="https://www.whatsapp.com/legal/privacy-policy-eea"
          target="_blank"
          rel="noopener noreferrer"
          className={EXT_LINK}>
          whatsapp.com/legal/privacy-policy-eea
        </a>
      </p>
    ),
  },
  {
    /* Seit Dezember 2026: worker/chat.js. Zwei Zusagen dieses Abschnitts stehen
       dort im Code und in den Tests: Nichts wird gespeichert, und auch im
       Protokoll des Workers steht keine Frage und keine Antwort. */
    title: "8. Chatbot (Cloudflare Workers AI)",
    body: (
      <>
        <p>
          Auf der Seite zur Chatbot-Entwicklung können Sie einem Chatbot Fragen zu meinen
          Leistungen und Preisen stellen. Die Antworten erzeugt eine künstliche
          Intelligenz aus den Inhalten dieser Website. Dafür werden Ihre Frage und die
          letzten Nachrichten des Gesprächs an Workers AI übermittelt, einen Dienst der
          unter Ziffer 3 genannten Cloudflare, Inc. Cloudflare bewahrt Fragen und
          Antworten nach eigener Angabe nicht länger auf, als es für die Antwort nötig
          ist, und nutzt sie nicht, um KI-Modelle zu trainieren. Auch ich speichere das
          Gespräch nicht. Es steht nur in Ihrem Browser und ist fort, sobald Sie die Seite
          neu laden oder verlassen.
        </p>
        <p>
          Damit niemand den Chatbot überlastet, zählt Cloudflare die Anfragen je
          IP-Adresse für kurze Zeit. Eine Verarbeitung außerhalb der EU, auch in den USA,
          ist möglich; Auftragsverarbeitung und Standardvertragsklauseln aus Ziffer 3
          gelten auch hierfür. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO
          (berechtigtes Interesse, Fragen sofort zu beantworten und den Chatbot als
          Beispiel meiner Arbeit zu zeigen). Bitte geben Sie dort keine persönlichen Daten
          ein. Sie müssen den Chatbot nicht nutzen: Über Formular, Telefon und E-Mail
          erreichen Sie mich ebenso.
        </p>
      </>
    ),
  },
  {
    title: "9. Schriftarten",
    body: (
      <p>
        Diese Website verwendet die Schriftarten Space Grotesk, IBM Plex Sans und
        IBM Plex Sans Arabic. Alle Schriftdateien sind lokal auf dem Webserver
        gespeichert. Beim Laden der Schriften wird keine Verbindung zu Servern von
        Google oder anderen Drittanbietern aufgebaut.
      </p>
    ),
  },
  {
    title: "10. Externe Links",
    body: (
      <p>
        Diese Website enthält Links zu externen Plattformen wie LinkedIn und GitHub.
        Beim Anklicken dieser Links verlassen Sie diese Website; es gelten dann die
        Datenschutzbestimmungen des jeweiligen Anbieters. Eine Einbindung von Inhalten
        dieser Plattformen (z. B. über Plugins) findet auf dieser Website nicht statt.
      </p>
    ),
  },
  {
    title: "11. SSL- bzw. TLS-Verschlüsselung",
    body: (
      <p>
        Diese Website nutzt aus Sicherheitsgründen und zum Schutz der Übertragung
        vertraulicher Inhalte eine SSL- bzw. TLS-Verschlüsselung. Eine verschlüsselte
        Verbindung erkennen Sie daran, dass die Adresszeile des Browsers mit https://
        beginnt.
      </p>
    ),
  },
  {
    title: "12. Ihre Rechte",
    body: (
      <>
        <p>Ihnen stehen folgende Rechte zu:</p>
        <ul className="list-disc space-y-1 ps-5">
          <li>Auskunft über Ihre gespeicherten Daten (Art. 15 DSGVO)</li>
          <li>Berichtigung unrichtiger Daten (Art. 16 DSGVO)</li>
          <li>Löschung Ihrer Daten (Art. 17 DSGVO)</li>
          <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
          <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
          <li>
            Widerspruch gegen die Verarbeitung auf Grundlage von Art. 6 Abs. 1 lit. f
            DSGVO (Art. 21 DSGVO)
          </li>
        </ul>
        <p>
          Zur Ausübung Ihrer Rechte genügt eine formlose E-Mail an die oben genannte
          Adresse. Außerdem haben Sie das Recht, sich bei einer
          Datenschutz-Aufsichtsbehörde zu beschweren (Art. 77 DSGVO). Zuständig ist der
          Hessische Beauftragte für Datenschutz und Informationsfreiheit.
        </p>
      </>
    ),
  },
  {
    title: "13. Aktualität dieser Datenschutzerklärung",
    body: (
      <p>
        Ich behalte mir vor, diese Datenschutzerklärung anzupassen, damit sie stets den
        aktuellen rechtlichen Anforderungen entspricht oder um Änderungen der Website
        abzubilden. Für Ihren erneuten Besuch gilt dann die jeweils aktuelle Fassung.
      </p>
    ),
  },
];

export const Datenschutz = () => (
  <LegalPage
    label="Rechtliches"
    headline="Datenschutzerklärung"
    intro="Stand: Dezember 2026"
    sections={SECTIONS}
  />
);
