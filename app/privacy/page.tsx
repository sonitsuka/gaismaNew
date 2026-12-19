import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How gaisma.space handles your data.",
  alternates: { canonical: "/privacy" },
}

export default function PrivacyPage() {
    return (
      <main className="min-h-screen bg-black text-white pt-24 pb-16">
        <div className="container mx-auto px-4 space-y-10">
          {/* English section */}
          <section>
            <h1 className="display text-4xl sm:text-5xl md:text-6xl text-ink mb-8">Privacy Policy</h1>
  
            <h2 className="label text-ink/70 mt-7 mb-2">1. Controller</h2>
            <p>Alisa Scetinina </p>
            <p>Eisenbahnstrasse 22 70372 Stuttgart Germany</p>
            <p className="mt-2">E-mail: Alisascetinina@gmail.com</p>
  
            <h2 className="label text-ink/70 mt-7 mb-2">2. Server log files</h2>
            <p className="text-sm leading-relaxed">
              When you visit this website, your browser automatically sends information to the server.
              The following data may be stored in server log files.
            </p>
            <ul className="text-sm list-disc list-inside mt-2 space-y-1">
              <li>IP address</li>
              <li>Date and time of access</li>
              <li>Accessed pages or files</li>
              <li>Referrer URL</li>
              <li>Browser type and version</li>
              <li>Operating system</li>
            </ul>
            <p className="text-sm leading-relaxed mt-2">
              This data is processed to ensure the technical operation, security and stability of the
              website. The legal basis is Article 6(1)(f) GDPR legitimate interest. Log data is stored
              only as long as necessary for these purposes and is then deleted or anonymised.
            </p>
  
            <h2 className="label text-ink/70 mt-7 mb-2">3. Contact by e mail</h2>
            <p className="text-sm leading-relaxed">
              If you contact me by e mail, I process the data you provide for example your name, e mail
              address and message in order to handle your request and any follow up questions.
            </p>
            <p className="text-sm leading-relaxed mt-2">
              The legal basis is Article 6(1)(b) GDPR pre contractual measures if your request is
              related to a potential cooperation and Article 6(1)(f) GDPR legitimate interest in
              answering enquiries. I store this data only as long as necessary and in accordance with
              legal retention periods.
            </p>
  
            <h2 className="label text-ink/70 mt-7 mb-2">4. Cookies, analytics and tracking</h2>
            <p className="text-sm leading-relaxed">
              This website does not use cookies for analytics, marketing or tracking. No web analytics
              tools such as Google Analytics or Matomo are used. No profiling or automated
              decision making takes place.
            </p>
  
            <h2 className="label text-ink/70 mt-7 mb-2">5. External links</h2>
            <p className="text-sm leading-relaxed">
              This website contains links to external websites and services for example music and
              video platforms. When you click such a link, you leave this website. The data processing
              on those external sites is the responsibility of the respective providers and is
              governed by their own privacy policies.
            </p>
  
            <h2 className="label text-ink/70 mt-7 mb-2">6. Your rights</h2>
            <p className="text-sm leading-relaxed">
              You have the rights granted by the GDPR, in particular the right of access, rectification,
              erasure, restriction of processing, data portability and the right to object to
              processing based on Article 6(1)(f) GDPR. To exercise these rights you can contact me
              using the contact details above. You also have the right to lodge a complaint with a data
              protection supervisory authority.
            </p>
  
            <h2 className="label text-ink/70 mt-7 mb-2">
              7. Changes to this Privacy Policy
            </h2>
            <p className="text-sm leading-relaxed">
              I may update this Privacy Policy from time to time. The current version is always
              available on this page.
            </p>
          </section>
  
          {/* German section */}
          <section>
            <h2 className="display text-2xl sm:text-3xl text-ink/90 mt-14 mb-5">Datenschutzerklaerung Deutsch</h2>
  
            <h3 className="text-lg font-semibold mt-2 mb-2">1. Verantwortliche Person</h3>
            <p>Alisa Scetinina </p>
            <p>Eisenbahnstrasse 22 70372 Stuttgart Germany</p>
            <p className="mt-2">E Mail: Alisascetinina@gmail.com</p>
  
            <h3 className="text-lg font-semibold mt-6 mb-2">2. Server Log Dateien</h3>
            <p className="text-sm leading-relaxed">
              Beim Aufruf dieser Website uebermittelt dein Browser automatisch Informationen an den
              Server. Die folgenden Daten koennen in Server Log Dateien gespeichert werden.
            </p>
            <ul className="text-sm list-disc list-inside mt-2 space-y-1">
              <li>IP Adresse</li>
              <li>Datum und Uhrzeit des Zugriffs</li>
              <li>Aufgerufene Seiten oder Dateien</li>
              <li>Referrer URL also die Seite von der du kommst</li>
              <li>Browsertyp und Browserversion</li>
              <li>Verwendetes Betriebssystem</li>
            </ul>
            <p className="text-sm leading-relaxed mt-2">
              Diese Daten werden verarbeitet um den technischen Betrieb, die Sicherheit und die
              Stabilitaet der Website zu gewaehrleisten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO
              berechtigtes Interesse. Logdaten werden nur so lange gespeichert wie es fuer diese Zwecke
              erforderlich ist und anschliessend geloescht oder anonymisiert.
            </p>
  
            <h3 className="text-lg font-semibold mt-6 mb-2">3. Kontakt per E Mail</h3>
            <p className="text-sm leading-relaxed">
              Wenn du mich per E Mail kontaktierst, verarbeite ich die von dir mitgeteilten Daten zum
              Beispiel Name, E Mail Adresse und Nachricht um deine Anfrage zu bearbeiten und
              Rueckfragen zu beantworten.
            </p>
            <p className="text-sm leading-relaxed mt-2">
              Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO bei anbahnenden Vertraegen sowie Art. 6
              Abs. 1 lit. f DSGVO berechtigtes Interesse an der Beantwortung von Anfragen. Die Daten
              werden nur so lange gespeichert wie dies fuer die Bearbeitung erforderlich ist und im
              Rahmen gesetzlicher Aufbewahrungsfristen.
            </p>
  
            <h3 className="text-lg font-semibold mt-6 mb-2">
              4. Cookies, Analyse und Tracking
            </h3>
            <p className="text-sm leading-relaxed">
              Diese Website verwendet keine Cookies fuer Analyse, Marketing oder Tracking. Es kommen
              keine Webanalyse Werkzeuge wie Google Analytics oder Matomo zum Einsatz. Es findet keine
              Profilbildung und keine automatisierte Entscheidungsfindung statt.
            </p>
  
            <h3 className="text-lg font-semibold mt-6 mb-2">5. Externe Links</h3>
            <p className="text-sm leading-relaxed">
              Diese Website enthaelt Links zu externen Websites und Diensten zum Beispiel Musik und
              Video Plattformen. Wenn du auf einen solchen Link klickst, verlaesst du diese Website.
              Die Datenverarbeitung auf diesen externen Seiten liegt ausschliesslich in der
              Verantwortung der jeweiligen Anbieter und richtet sich nach deren eigenen
              Datenschutzerklaerungen.
            </p>
  
            <h3 className="text-lg font-semibold mt-6 mb-2">6. Deine Rechte</h3>
            <p className="text-sm leading-relaxed">
              Du hast die Rechte nach der DSGVO, insbesondere das Recht auf Auskunft, Berichtigung,
              Loeschung, Einschraenkung der Verarbeitung, Datentransportabilitaet sowie das Recht auf
              Widerspruch gegen Verarbeitungen auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Zur
              Ausuebung dieser Rechte kannst du dich an die oben genannten Kontaktdaten wenden. Du hast
              ausserdem das Recht, dich bei einer Datenschutz Aufsichtsbehoerde zu beschweren.
            </p>
  
            <h3 className="text-lg font-semibold mt-6 mb-2">
              7. Aenderungen dieser Datenschutzerklaerung
            </h3>
            <p className="text-sm leading-relaxed">
              Diese Datenschutzerklaerung kann gelegentlich angepasst werden. Die jeweils aktuelle
              Version findest du immer auf dieser Seite.
            </p>
          </section>
        </div>
      </main>
    )
  }
  