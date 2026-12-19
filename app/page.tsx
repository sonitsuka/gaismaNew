import Image from "next/image"
import Link from "next/link"
import { Play, Download } from "lucide-react"
import VideoHero from "@/components/hero-promo-video";
// import ReleaseHeroTeaser from "@/components/ReleaseHeroTeaser";
import AnnouncementBar from "@/components/AnnouncementBar";
import PastShows from "@/components/pastShows"
import SectionHeading from "@/components/section-heading"
import DeckSlideshow from "@/components/deck-slideshow"


// ------------ Date helpers ------------
function parseEventDate(dateStr: string): Date | null {
  // Range format: "18. - 19. 12.2025" or "20. - 21.11.2025" — use start day
  const rangeMatch = dateStr.match(/^(\d{1,2})\.\s*-\s*\d{1,2}\.\s*(\d{1,2})\.(\d{4})$/)
  if (rangeMatch) {
    return new Date(parseInt(rangeMatch[3], 10), parseInt(rangeMatch[2], 10) - 1, parseInt(rangeMatch[1], 10))
  }
  // Standard format: "DD.MM.YYYY"
  const stdMatch = dateStr.match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/)
  if (stdMatch) {
    return new Date(parseInt(stdMatch[3], 10), parseInt(stdMatch[2], 10) - 1, parseInt(stdMatch[1], 10))
  }
  return null
}

// ------------ All events (upcoming + past combined) ------------
const ALL_EVENTS = [
  // April 2027
  {
    // Written "24. - 25." rather than "24 - 25": parseEventDate only matches a range
    // with the dot after the first day, and anything it cannot parse falls through
    // to Past Shows.
    date: "24. - 25.04.2027",
    title: "Soul Threads",
    venue: "Taipei Performing Arts Center",
    tag: "live",
  },

  // September 2026
  {
    date: "22.09.2026",
    title: "Performance for Fashion Designer NUBU",
    venue: "Liszt-Institut Stuttgart",
    tag: "performance",
  },
  { date: "19.09.2026", title: "Grab Your Street", venue: "Heidenheim", tag: "other" },

  // August 2026
  { date: "01.08.2026", title: "Marienplatz Festival - Live", venue: "Marienplatz Festival", tag: "live" },

  // July 2026
  {
    date: "10. - 12.07.2026",
    title: "We Are The Future Festival — DJ & Live",
    venue: "We Are The Future Festival",
    tag: "dj",
  },

  // February 2026
  {
    date: "28.02.2026",
    title: '"Radiant Nexus" – STJ Fashion Show',
    venue: "Wagenhallen Stuttgart",
    tag: "other",
  },
  // April 2026
  {
    date: "11.04.2026",
    title: "Live in Theaterhaus with Band and Dancers",
    venue: "Theaterhaus Stuttgart",
    tag: "live",
  },
  {
    date: "18.04.2026",
    title: "Live Lauter Festival Zurich",
    venue: "Zurich",
    tag: "live",
  },

  // January 2026
  {
    date: "30.01.2026",
    title: "Seele am Faden (SOLD OUT)",
    venue: "Schauspielhaus Stuttgart",
    tag: "theatre",
  },
  {
    date: "24.01.2026",
    title: "Seele am Faden (SOLD OUT)",
    venue: "Schauspielhaus Stuttgart",
    tag: "theatre",
  },
  {
    date: "19.01.2026",
    title: "Seele am Faden (SOLD OUT)",
    venue: "Schauspielhaus Stuttgart",
    tag: "theatre",
  },
  {
    date: "18.01.2026",
    title: "Seele am Faden (SOLD OUT)",
    venue: "Schauspielhaus Stuttgart",
    tag: "theatre",
  },
  {
    date: "13.01.2026",
    title: "Seele am Faden (SOLD OUT)",
    venue: "Schauspielhaus Stuttgart",
    tag: "theatre",
  },
  {
    date: "10.01.2026",
    title: "Seele am Faden (SOLD OUT)",
    venue: "Schauspielhaus Stuttgart",
    tag: "theatre",
  },

  // December 2025
  {
    date: "21.12.2025",
    title: "DJ GAISMA – La Fest",
    venue: "Staatsoper Stuttgart",
    tag: "dj",
  },
  {
    date: "18. - 19. 12.2025",
    title: 'Performance “When will we be …?”',
    venue: "Kulturinsel Stuttgart",
    tag: "performance",
  },
  {
    date: "13.12.2025",
    title: "Seele am Faden",
    venue: "Rome, Italy",
    tag: "theatre",
  },
  {
    date: "12.12.2025",
    title: "Seele am Faden",
    venue: "Rome, Italy",
    tag: "theatre",
  },

  // November 2025
  { date: "25.11.2025", title: "DJ GAISMA – La Fest", venue: "Staatsoper Stuttgart", tag: "dj" },
  { date: "22.11.2025", title: "DJ GAISMA – La Fest", venue: "Staatsoper Stuttgart", tag: "dj" },
  {
    date: "20. - 21.11.2025",
    title: 'Theater Performance – "Sinn des Lebens"',
    venue: "Heilbronn",
    tag: "theatre",
  },
  { date: "07.11.2025", title: "Vinyl DJ Set vor Erobique — Wizemann", tag: "dj" },

  // October 2025
  { date: "17.10.2025", title: "Tumsi DJ Vinyl Set — Sunny High Club", tag: "dj" },
  { date: "11.10.2025", title: "GAISMA Live — Das Zentrum Bayreuth", tag: "live" },
  { date: "10.10.2025", title: "GAISMA Live — Stuttpark", tag: "live" },
  { date: "03.10.2025", title: "Levin Goes Lightly — St. Maria Kirche Stuttgart", tag: "other" },

  // July 2025
  { date: "25.07.2025", title: "GAISMA Live — Feel Festival", venue: "Feel Festival", tag: "live" },
  { date: "19.07.2025", title: "Levin Goes Lightly", venue: "Kubus Museum", tag: "other" },
  { date: "18.07.2025", title: "DJ GAISMA — Marienplatz Festival", venue: "Marienplatz Festival", tag: "dj" },
  { date: "14.07.2025", title: "Seele am Faden", venue: "Hamburg", tag: "theatre" },
  { date: "11.07.2025", title: "DJ GAISMA — WeAre The Future Festival", venue: "Waiblingen", tag: "dj" },
  { date: "05.07.2025", title: "GAISMA Live", venue: "Magdeburg Beats & Butter", tag: "live" },
  { date: "04.07.2025", title: "Tumsi Kessel Festival", venue: "Tumsi Kessel Festival", tag: "other" },

  // June 2025
  { date: "22.06.2025", title: "Seele am Faden", venue: "Kleist Forum", tag: "theatre" },
  { date: "21.06.2025", title: "Seele am Faden", venue: "Kleist Forum", tag: "theatre" },
  { date: "14.06.2025", title: "Sceti at Saäxtasy Festival", venue: "Saäxtasy Festival", tag: "other" },
];

/** The band shows the three pages that say what GAISMA does - Artist DNA,
 *  Creative Spectrum, Key Moments - and rests on the last of them. The cover
 *  and the contact page are left for /press-kit: one repeats the wordmark
 *  already in the hero above, the other is the end of the document. Lighter
 *  copies than the ones on /press-kit, since the band is never more than
 *  half the width of the page. */
const deckSlides = [
  { src: "/deck-slide-2-sm.webp", alt: "Pages from the GAISMA artist deck: Artist DNA, Creative Spectrum and Key Moments" },
  { src: "/deck-slide-3-sm.webp", alt: "Creative Spectrum" },
  { src: "/deck-slide-4-sm.webp", alt: "Key Moments" },
]

export default function Home() {
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const upcomingShows = ALL_EVENTS
    .filter(e => { const d = parseEventDate(e.date); return d !== null && d > today })
    .sort((a, b) => parseEventDate(a.date)!.getTime() - parseEventDate(b.date)!.getTime())

  const pastShows = ALL_EVENTS
    .filter(e => { const d = parseEventDate(e.date); return d === null || d <= today })
    .sort((a, b) => {
      const da = parseEventDate(a.date)
      const db = parseEventDate(b.date)
      if (!da && !db) return 0
      if (!da) return 1
      if (!db) return -1
      return db.getTime() - da.getTime()
    })

  return (

    <div className="bg-black text-white min-h-screen">
      {/* The page had no h1 at all, and the hero is a photograph with no words
          on it, so nothing told a search engine whose site this is. Visually
          hidden rather than printed, to leave the hero design as it is. */}
      <h1 className="sr-only">
        GAISMA - Alisa Scetinina, musician, composer and performer
      </h1>
      <AnnouncementBar 
        message="New Single — Vitamin G"
        releaseDate=""
        preSaveHref="https://release.landr.com/059442085922"
        showPreSave={true}
        ctaText="Listen now"
      />
      {/* Hero. A still, not a video: VideoHero takes no video props, so the two
          that were passed here were silently ignored and TypeScript flagged them. */}
      <VideoHero
        description="In times of unpredictability and chaos one thing that we can always be certain of is that the power and growth behind our personality lies in our own hands."
        buttonText="Explore"
        buttonLink="#latestReleases"
        showTitleOverlay
      />

      {/* Content Preview */}
      {/* Press kit. The deck is Akira Ishino's design, so the cover is shown
          whole rather than cropped into a background. */}
      <section className="px-8 md:px-16 py-14 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <p className="label text-ink/55">For promoters, bookers and press</p>
            <h2 className="display text-4xl sm:text-5xl md:text-6xl text-ink mt-4">
              Artist Deck
            </h2>
            <p className="mt-5 max-w-lg text-sm sm:text-base text-ink/75 leading-relaxed">
              Biography, creative practice and key moments — read the deck here, or
              take it away as a PDF.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/press-kit"
                className="label border border-ink/50 px-5 py-2.5 text-ink hover:bg-ink hover:text-black transition-colors inline-block"
              >
                View press kit
              </Link>
              <a
                href="/gaisma-press-kit.pdf"
                download
                className="label inline-flex items-center gap-3 border border-ink/20 px-5 py-2.5 text-ink/70 hover:text-ink hover:border-ink/50 transition-colors"
              >
                <Download className="h-3.5 w-3.5" />
                Download PDF
              </a>
            </div>
          </div>

          <Link href="/press-kit" className="block group">
            <DeckSlideshow slides={deckSlides} intervalMs={1000} />
          </Link>
        </div>
      </section>

      <div id="latestReleases" className="px-8 md:px-16 py-16 bg-black">
        <div className="mb-16">
          <SectionHeading>Latest Releases</SectionHeading>
          {/* Cover art is 800x800 webp in public/; Truth's art and year come from
              the release's own ID3 tags (Feines Tier FT079). */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-5 gap-y-8">
            <a
              href="https://release.landr.com/059442085922"
              target="_blank"
              rel="noreferrer"
              className="group block"
            >
              <div className="relative aspect-square bg-black border border-ink/10 overflow-hidden">
                <Image
                  src="/vitamin-g.webp"
                  alt="Vitamin G"
                  width={400}
                  height={400}
                  className="object-cover h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 border border-ink/0 group-hover:border-ink/70 transition-colors duration-300 pointer-events-none"></div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-10 h-10 rounded-full bg-black/70 border border-ink flex items-center justify-center">
                    <Play className="w-5 h-5 text-ink fill-ink" />
                  </div>
                </div>
              </div>
              <h3 className="label mt-3 text-ink/85 group-hover:text-ink transition-colors">Vitamin G</h3>
              <p className="label mt-1 text-ink/45">2026</p>
            </a>
            <a
              href="https://lnk.to/GaismaAndHounah_Truth_EP"
              target="_blank"
              rel="noreferrer"
              className="group block"
            >
              <div className="relative aspect-square bg-black border border-ink/10 overflow-hidden">
                <Image
                  src="/hounah-gaisma-truth.webp"
                  alt="Hounah x Gaisma — Truth"
                  width={400}
                  height={400}
                  className="object-cover h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 border border-ink/0 group-hover:border-ink/70 transition-colors duration-300 pointer-events-none"></div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-10 h-10 rounded-full bg-black/70 border border-ink flex items-center justify-center">
                    <Play className="w-5 h-5 text-ink fill-ink" />
                  </div>
                </div>
              </div>
              <h3 className="label mt-3 text-ink/85 group-hover:text-ink transition-colors">Truth — Hounah x Gaisma</h3>
              <p className="label mt-1 text-ink/45">2026</p>
            </a>
            <a
              href="https://release.landr.com/991061203564"
              target="_blank"
              rel="noreferrer"
              className="group block"
            >
              <div className="relative aspect-square bg-black border border-ink/10 overflow-hidden">
                <Image
                  src="/empathy-2-0.webp"
                  alt="Empathy 2.0"
                  width={400}
                  height={400}
                  className="object-cover h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 border border-ink/0 group-hover:border-ink/70 transition-colors duration-300 pointer-events-none"></div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-10 h-10 rounded-full bg-black/70 border border-ink flex items-center justify-center">
                    <Play className="w-5 h-5 text-ink fill-ink" />
                  </div>
                </div>
              </div>
              <h3 className="label mt-3 text-ink/85 group-hover:text-ink transition-colors">Empathy 2.0</h3>
              <p className="label mt-1 text-ink/45">2026</p>
            </a>
            <a
              href="https://artists.landr.com/057829699953"
              target="_blank"
              rel="noreferrer"
              className="group block"
            >
              <div className="relative aspect-square bg-black border border-ink/10 overflow-hidden">
                <Image
                  src="/dumpedInParis.webp"
                  alt="GAISMA - Album"
                  width={400}
                  height={400}
                  className="object-cover h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 border border-ink/0 group-hover:border-ink/70 transition-colors duration-300 pointer-events-none"></div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-10 h-10 rounded-full bg-black/70 border border-ink flex items-center justify-center">
                    <Play className="w-5 h-5 text-ink fill-ink" />
                  </div>
                </div>
              </div>
              <h3 className="label mt-3 text-ink/85 group-hover:text-ink transition-colors">Dumped in Paris</h3>
              <p className="label mt-1 text-ink/45">2025</p>
            </a>
            <a
              href="https://artists.landr.com/055855682215"
              target="_blank"
              rel="noreferrer"
              className="group block"
            >
              <div className="relative aspect-square bg-black border border-ink/10 overflow-hidden">
                <Image
                  src="/gaisma_dexterEP.jpg"
                  alt="Motherland (prod. by Dexter)"
                  width={400}
                  height={400}
                  className="object-cover h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 border border-ink/0 group-hover:border-ink/70 transition-colors duration-300 pointer-events-none"></div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-10 h-10 rounded-full bg-black/70 border border-ink flex items-center justify-center">
                    <Play className="w-5 h-5 text-ink fill-ink" />
                  </div>
                </div>
              </div>
              <h3 className="label mt-3 text-ink/85 group-hover:text-ink transition-colors">Motherland</h3>
              <p className="label mt-1 text-ink/45">2024</p>
            </a>
          </div>

          <h3 className="label mt-14 mb-5 text-ink/55">Music Videos</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-8">
            <a
              href="https://www.youtube.com/watch?v=V6izyti8L5o"
              target="_blank"
              rel="noreferrer"
              className="group block"
            >
              <div className="relative aspect-video bg-black border border-ink/10 overflow-hidden">
                <Image
                  src="https://img.youtube.com/vi/V6izyti8L5o/mqdefault.jpg"
                  alt="GAISMA - Yin Yang"
                  width={640}
                  height={360}
                  className="object-cover h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 border border-ink/0 group-hover:border-ink/70 transition-colors duration-300 pointer-events-none"></div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-10 h-10 rounded-full bg-black/70 border border-ink flex items-center justify-center">
                    <Play className="w-5 h-5 text-ink fill-ink" />
                  </div>
                </div>
              </div>
              <h3 className="label mt-3 text-ink/85 group-hover:text-ink transition-colors">Yin Yang</h3>
            </a>
            <a
              href="https://www.youtube.com/watch?v=_nLaTRlHUqw"
              target="_blank"
              rel="noreferrer"
              className="group block"
            >
              <div className="relative aspect-video bg-black border border-ink/10 overflow-hidden">
                <Image
                  src="https://img.youtube.com/vi/_nLaTRlHUqw/mqdefault.jpg"
                  alt="GAISMA - Ca$hback"
                  width={640}
                  height={360}
                  className="object-cover h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 border border-ink/0 group-hover:border-ink/70 transition-colors duration-300 pointer-events-none"></div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-10 h-10 rounded-full bg-black/70 border border-ink flex items-center justify-center">
                    <Play className="w-5 h-5 text-ink fill-ink" />
                  </div>
                </div>
              </div>
              <h3 className="label mt-3 text-ink/85 group-hover:text-ink transition-colors">Ca$hback</h3>
              <p className="label mt-1 text-ink/45">2025</p>
            </a>
            <a
              href="https://www.youtube.com/watch?v=4rBHuXb8-WA"
              target="_blank"
              rel="noreferrer"
              className="group block"
            >
              <div className="relative aspect-video bg-black border border-ink/10 overflow-hidden">
                <Image
                  src="https://img.youtube.com/vi/4rBHuXb8-WA/0.jpg"
                  alt="White Shirt (prod. by Dexter)"
                  width={640}
                  height={360}
                  className="object-cover h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 border border-ink/0 group-hover:border-ink/70 transition-colors duration-300 pointer-events-none"></div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-10 h-10 rounded-full bg-black/70 border border-ink flex items-center justify-center">
                    <Play className="w-5 h-5 text-ink fill-ink" />
                  </div>
                </div>
              </div>
              <h3 className="label mt-3 text-ink/85 group-hover:text-ink transition-colors">White Shirt (prod. by Dexter)</h3>
              <p className="label mt-1 text-ink/45">2024</p>
            </a>
          </div>
        </div>

        {upcomingShows.length > 0 && (
          <div>
            <SectionHeading>Upcoming Shows</SectionHeading>
            <ul className="border-b border-ink/15">
              {upcomingShows.map((n, i) => (
                <li key={i} className="group border-t border-ink/15 py-4 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-0 transition-colors hover:border-ink/40">
                  <p className="label text-ink/50 sm:w-48 sm:shrink-0">{n.date}</p>
                  {/* Venue shown the same way PastShows does it — upcoming rows were
                      dropping it, so the where of a show never appeared until it was over. */}
                  <p className="text-ink/90 text-sm sm:text-base">
                    {n.title}
                    {n.venue ? ` — ${n.venue}` : ""}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        )}
        { /* Past Shows Section Preview */}
        <div className="mt-16">
          <PastShows shows={pastShows} />
        </div>

        {/* About Section Preview */}
        <div className="mt-16">
          <SectionHeading>About GAISMA</SectionHeading>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="relative aspect-[3/4] max-w-[320px] md:max-w-[400px] bg-black border border-white/10 overflow-hidden mx-auto md:mx-0">
              <Image
                src="/profile-studio.webp"
                alt="GAISMA profile pic"
                fill
                className="object-cover hover:grayscale-0 transition-all duration-500"
              />
            </div>

            <div className="space-y-4">
            <p className="text-white/80">
            Born in Latvia, Alisa has been immersed in music and dance since childhood. From her very first visit to the theater, she was captivated by its atmosphere and set her sights on becoming a professional ballet dancer.
After six years of dancing professionally, she made the difficult decision to leave the classical ballet world behind in pursuit of broader artistic passions. She began her studies at the Stuttgart Art Academy but ultimately chose to follow her creative path beyond institutional boundaries, guided by the richness of everyday experience.
Alisa has since traveled the world, exploring and learning diverse methods for healing the body, mind, and soul, while delving deeply into the realm of analog music production.
            </p>

              <div className="pt-4">
                <Link
                  href="/about"
                  className="label border border-ink/50 px-5 py-2.5 text-ink hover:bg-ink hover:text-black transition-colors inline-block"
                >
                  Read More
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}

