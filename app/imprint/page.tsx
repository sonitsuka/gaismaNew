import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Impressum",
  description: "Legal notice for gaisma.space.",
  alternates: { canonical: "/imprint" },
}

export default function ImprintPage() {
    return (
      <main className="min-h-screen bg-black text-white pt-24 pb-16">
        <div className="container mx-auto px-4 space-y-10">
          {/* English section */}
          <section>
            <h1 className="display text-4xl sm:text-5xl md:text-6xl text-ink mb-8">Imprint</h1>
  
            <h2 className="label text-ink/70 mt-7 mb-2">Responsible for this website</h2>
            <p>Alisa Scetinina </p>
            <p>Eisenbahnstrasse 22 70372 Stuttgart Germany</p>

            <p className="mt-2">E-mail: Alisascetinina@gmail.com</p>
            <p>VAT ID: DE327013395</p>
  
            <h2 className="label text-ink/70 mt-7 mb-2">
              Responsible for content under German media law
            </h2>
            <p>Alisa Scetinina </p>
            <p>Eisenbahnstrasse 22 70372 Stuttgart Germany</p>

            <h2 className="label text-ink/70 mt-7 mb-2">Nature of this website</h2>
            <p className="text-sm leading-relaxed">
              This website presents the artistic work and projects of [Artist name]. It is intended
              solely as an online portfolio and for contact purposes. No online shop and no direct
              online contracts are concluded via this website.
            </p>
  
            <h2 className="label text-ink/70 mt-7 mb-2">Liability for content</h2>
            <p className="text-sm leading-relaxed">
              The contents of this website have been created with the utmost care. However, I cannot
              guarantee the accuracy, completeness or timeliness of the content. As a service provider
              I am responsible for my own content on these pages under the general laws. However, I am
              not obliged to monitor transmitted or stored third party information or to investigate
              circumstances indicating illegal activity.
            </p>
            <p className="text-sm leading-relaxed mt-2">
              Obligations to remove or block the use of information under general laws remain
              unaffected. However, liability in this respect is only possible from the time of
              knowledge of a specific infringement. If I become aware of any such legal violations, I
              will remove the relevant content immediately.
            </p>
  
            <h2 className="label text-ink/70 mt-7 mb-2">Liability for links</h2>
            <p className="text-sm leading-relaxed">
              This website contains links to external websites of third parties. I have no influence
              on the contents of these external sites. Therefore I cannot accept any liability for
              such external content. The respective provider or operator of the pages is always
              responsible for the content of the linked pages.
            </p>
            <p className="text-sm leading-relaxed mt-2">
              The linked pages were checked for possible legal violations at the time of linking.
              Illegal contents were not recognisable at the time of linking. However, permanent
              monitoring of the content of the linked pages is not reasonable without concrete
              evidence of a violation of the law. If I become aware of any legal infringements, I will
              remove such links immediately.
            </p>
  
            <h2 className="label text-ink/70 mt-7 mb-2">Copyright</h2>
            <p className="text-sm leading-relaxed">
              The content and works created by the site operator on these pages are subject to
              copyright law. Duplication, processing, distribution or any form of commercialisation of
              such material beyond the scope of copyright law requires the prior written consent of
              the respective author or creator.
            </p>
            <p className="text-sm leading-relaxed mt-2">
              Downloads and copies of this site are permitted only for private, non commercial use. In
              so far as the content on this site was not created by the operator, the copyrights of
              third parties are respected. Should you nevertheless become aware of a copyright
              infringement, please inform me. If I become aware of any infringements, I will remove
              such content immediately.
            </p>
          </section>
  
          {/* German section */}
          <section>
            <h2 className="display text-2xl sm:text-3xl text-ink/90 mt-14 mb-5">Impressum (Deutsch)</h2>
  
            <h3 className="text-lg font-semibold mt-2 mb-2">Verantwortlich fuer diese Website</h3>
            <p>Alisa Scetinina </p>
            <p>Eisenbahnstrasse 22 70372 Stuttgart Germany</p>
            <p className="mt-2">E Mail: Alisascetinina@gmail.com</p>
            <p>USt IdNr: DE327013395</p>
  
            <h3 className="text-lg font-semibold mt-6 mb-2">
              Verantwortlich fuer den Inhalt nach deutschem Medienrecht
            </h3>
            <p>Alisa Scetinina </p>
            <p>Eisenbahnstrasse 22 70372 Stuttgart Germany</p>
  
            <h3 className="text-lg font-semibold mt-6 mb-2">Art dieser Website</h3>
            <p className="text-sm leading-relaxed">
              Diese Website praesentiert die kuenstlerische Arbeit und Projekte von [Kuenstlername].
              Die Seite dient als Online Portfolio und zur Kontaktaufnahme. Es werden ueber diese
              Website keine Online Shops und keine direkten Online Vertraege abgewickelt.
            </p>
  
            <h3 className="text-lg font-semibold mt-6 mb-2">Haftung fuer Inhalte</h3>
            <p className="text-sm leading-relaxed">
              Die Inhalte dieser Website wurden mit groesster Sorgfalt erstellt. Fuer die Richtigkeit,
              Vollstaendigkeit und Aktualitaet der Inhalte kann ich jedoch keine Gewaehr uebernehmen.
              Als Diensteanbieter bin ich fuer eigene Inhalte auf diesen Seiten nach den allgemeinen
              Gesetzen verantwortlich. Ich bin jedoch nicht verpflichtet, uebermittelte oder
              gespeicherte fremde Informationen zu ueberwachen oder nach Umstaenden zu forschen, die
              auf eine rechtswidrige Taetigkeit hinweisen.
            </p>
            <p className="text-sm leading-relaxed mt-2">
              Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den
              allgemeinen Gesetzen bleiben hiervon unberuehrt. Eine diesbezuegliche Haftung ist jedoch
              erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung moeglich. Bei
              Bekanntwerden von entsprechenden Rechtsverletzungen werde ich diese Inhalte umgehend
              entfernen.
            </p>
  
            <h3 className="text-lg font-semibold mt-6 mb-2">Haftung fuer Links</h3>
            <p className="text-sm leading-relaxed">
              Diese Website enthaelt Links zu externen Websites Dritter. Auf deren Inhalte habe ich
              keinen Einfluss. Deshalb kann ich fuer diese fremden Inhalte auch keine Gewaehr
              uebernehmen. Fuer die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter
              oder Betreiber der Seiten verantwortlich.
            </p>
            <p className="text-sm leading-relaxed mt-2">
              Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf moegliche
              Rechtsverstoesse ueberprueft. Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung
              nicht erkennbar. Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist ohne
              konkrete Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von
              Rechtsverletzungen werde ich derartige Links umgehend entfernen.
            </p>
  
            <h3 className="text-lg font-semibold mt-6 mb-2">Urheberrecht</h3>
            <p className="text-sm leading-relaxed">
              Die durch die Seitenbetreiberin erstellten Inhalte und Werke auf diesen Seiten
              unterliegen dem Urheberrecht. Die Vervielfaeltigung, Bearbeitung, Verbreitung und jede
              Art der Verwertung ausserhalb der Grenzen des Urheberrechts beduerfen der vorherigen
              schriftlichen Zustimmung der jeweiligen Urheberin.
            </p>
            <p className="text-sm leading-relaxed mt-2">
              Downloads und Kopien dieser Seite sind nur fuer den privaten, nicht kommerziellen
              Gebrauch gestattet. Soweit die Inhalte auf dieser Seite nicht von der Betreiberin
              erstellt wurden, werden die Urheberrechte Dritter beachtet. Sollten dir trotzdem eine
              Urheberrechtsverletzung auffallen, bitte ich um einen Hinweis. Bei Bekanntwerden von
              Rechtsverletzungen werde ich derartige Inhalte umgehend entfernen.
            </p>
          </section>
        </div>
      </main>
    )
  }
  