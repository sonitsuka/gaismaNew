import Image from "next/image"
import Link from "next/link"
import { Play } from "lucide-react"
import VideoHero from "@/components/hero-promo-video";
// import ReleaseHeroTeaser from "@/components/ReleaseHeroTeaser";
import AnnouncementBar from "@/components/AnnouncementBar";
import PastShows from "@/components/pastShows"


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
      <div id="latestReleases" className="px-8 md:px-16 py-16 bg-black">
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-white relative inline-block">
            Latest <span className="text-white">Releases</span>
            <span className="absolute -bottom-2 left-0 w-full h-px bg-gradient-to-r from-white/50 to-transparent"></span>
          </h2>
          <div className="flex flex-wrap gap-4">
            {/* Vitamin G */}
            <a
              href="https://release.landr.com/059442085922"
              target="_blank"
              rel="noreferrer"
              className="group"
            >
              <div className="relative aspect-square w-[200px] bg-black border border-white/10 overflow-hidden">
                <Image
                  src="/vitamin-g.webp"
                  alt="Vitamin G"
                  width={200}
                  height={200}
                  className="object-cover h-full w-full transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-100 group-hover:opacity-80 transition-opacity duration-300"></div>
                <div className="absolute inset-0 border border-white/0 group-hover:border-white/100 transition-all duration-300 group-hover:shadow-[0_0_15px_rgba(255,255,255,0.3)] pointer-events-none"></div>
                <div className="absolute inset-0 flex flex-col justify-end p-3">
                  <h3 className="font-bold text-white group-hover:text-white transition-colors text-sm">
                    Vitamin G
                  </h3>
                  <p className="text-xs text-white/60">2026</p>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-10 h-10 rounded-full bg-black/70 border border-white flex items-center justify-center shadow-[0_0_10px_rgba(255,255,255,0.5)]">
                    <Play className="w-5 h-5 text-white fill-white" />
                  </div>
                </div>
              </div>
            </a>
            {/* Truth — cover art and year come from the MP3's own ID3 tags
                (photos-raw/01 Hounah x Gaisma - Truth (Original).mp3, Feines Tier FT079). */}
            <a
              href="https://lnk.to/GaismaAndHounah_Truth_EP"
              target="_blank"
              rel="noreferrer"
              className="group"
            >
              <div className="relative aspect-square w-[200px] bg-black border border-white/10 overflow-hidden">
                <Image
                  src="/hounah-gaisma-truth.webp"
                  alt="Hounah x Gaisma — Truth"
                  width={200}
                  height={200}
                  className="object-cover h-full w-full transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-100 group-hover:opacity-80 transition-opacity duration-300"></div>
                <div className="absolute inset-0 border border-white/0 group-hover:border-white/100 transition-all duration-300 group-hover:shadow-[0_0_15px_rgba(255,255,255,0.3)] pointer-events-none"></div>
                <div className="absolute inset-0 flex flex-col justify-end p-3">
                  <h3 className="font-bold text-white group-hover:text-white transition-colors text-sm">
                    Truth — Hounah x Gaisma
                  </h3>
                  <p className="text-xs text-white/60">2026</p>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-10 h-10 rounded-full bg-black/70 border border-white flex items-center justify-center shadow-[0_0_10px_rgba(255,255,255,0.5)]">
                    <Play className="w-5 h-5 text-white fill-white" />
                  </div>
                </div>
              </div>
            </a>
            <a
              href="https://release.landr.com/991061203564"
              target="_blank"
              rel="noreferrer"
              className="group"
            >
              <div className="relative aspect-square w-[200px] bg-black border border-white/10 overflow-hidden">
                <Image
                  src="/empathy-2-0.webp"
                  alt="Empathy 2.0"
                  width={200}
                  height={200}
                  className="object-cover h-full w-full transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-100 group-hover:opacity-80 transition-opacity duration-300"></div>
                <div className="absolute inset-0 border border-white/0 group-hover:border-white/100 transition-all duration-300 group-hover:shadow-[0_0_15px_rgba(255,255,255,0.3)] pointer-events-none"></div>
                <div className="absolute inset-0 flex flex-col justify-end p-3">
                  <h3 className="font-bold text-white group-hover:text-white transition-colors text-sm">
                    Empathy 2.0
                  </h3>
                  <p className="text-xs text-white/60">2026</p>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-10 h-10 rounded-full bg-black/70 border border-white flex items-center justify-center shadow-[0_0_10px_rgba(255,255,255,0.5)]">
                    <Play className="w-5 h-5 text-white fill-white" />
                  </div>
                </div>
              </div>
            </a>
          <a
              href="https://artists.landr.com/057829699953"
              target="_blank"
              rel="noreferrer"
              className="group"
            >
            <div className="relative aspect-square w-[200px] bg-black border border-white/10 overflow-hidden">
              <Image
                src="/dumpedInParis.webp"
                alt="GAISMA - Album"
                width={200}
                height={200}
                className="object-cover h-full w-full transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-100 group-hover:opacity-80 transition-opacity duration-300"></div>
              <div className="absolute inset-0 border border-white/0 group-hover:border-white/100 transition-all duration-300 group-hover:shadow-[0_0_15px_rgba(255,255,255,0.3)] pointer-events-none"></div>
              <div className="absolute inset-0 flex flex-col justify-end p-3">
                <h3 className="font-bold text-white group-hover:text-white transition-colors text-sm">
                  Dumped in Paris
                </h3>
                <p className="text-xs text-white/60">2025</p>
              </div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-10 h-10 rounded-full bg-black/70 border border-white flex items-center justify-center shadow-[0_0_10px_rgba(255,255,255,0.5)]">
                  <Play className="w-5 h-5 text-white fill-white" />
                </div>
              </div>
            </div>
          </a>
          {/* Album: Motherland */}
          <a
            href="https://artists.landr.com/055855682215"
            target="_blank"
            rel="noreferrer"
            className="group"
          >
            <div className="relative aspect-square w-[200px] bg-black border border-white/10 overflow-hidden">
              <Image
                src="/gaisma_dexterEP.jpg"
                alt="Motherland (prod. by Dexter)"
                width={200}
                height={200}
                className="object-cover h-full w-full transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-100 group-hover:opacity-80 transition-opacity duration-300"></div>
              <div className="absolute inset-0 border border-white/0 group-hover:border-white/100 transition-all duration-300 group-hover:shadow-[0_0_15px_rgba(255,255,255,0.3)] pointer-events-none"></div>
              <div className="absolute inset-0 flex flex-col justify-end p-3">
                <h3 className="font-bold text-white group-hover:text-white transition-colors text-sm">
                  Motherland
                </h3>
                <p className="text-xs text-white/60">2024</p>
              </div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-10 h-10 rounded-full bg-black/70 border border-white flex items-center justify-center shadow-[0_0_10px_rgba(255,255,255,0.5)]">
                  <Play className="w-5 h-5 text-white fill-white" />
                </div>
              </div>
            </div>
          </a>
          </div>

          <div className="flex flex-wrap gap-4 mt-4">
          {/* Music Video: Yin Yang */}
          <a
            href="https://www.youtube.com/watch?v=V6izyti8L5o"
            target="_blank"
            rel="noreferrer"
            className="group"
          >
            <div className="relative bg-black border border-white/10 overflow-hidden">
              <Image
                src="https://img.youtube.com/vi/V6izyti8L5o/mqdefault.jpg"
                alt="GAISMA - Yin Yang"
                width={320}
                height={180}
                className="object-cover h-full w-full transition-all duration-500"
              />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-100 group-hover:opacity-50 transition-opacity duration-300"></div>
      <div className="absolute inset-0 border border-white/0 group-hover:border-white/100 transition-all duration-300 group-hover:shadow-[0_0_15px_rgba(255,255,255,0.3)] pointer-events-none"></div>
      <div className="absolute inset-0 flex flex-col justify-end p-3">
        <h3 className="font-bold text-white group-hover:text-white transition-colors text-sm">
          Yin Yang
        </h3>
      </div>
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="w-10 h-10 rounded-full bg-black/70 border border-white flex items-center justify-center shadow-[0_0_10px_rgba(255,255,255,0.5)]">
          <Play className="w-5 h-5 text-white fill-white" />
        </div>
      </div>
    </div>
  </a>
          {/* Music Video: White Shirt */}
          <a
            href="https://www.youtube.com/watch?v=_nLaTRlHUqw"
            target="_blank"
            rel="noreferrer"
            className="group"
          >
            <div className="relative bg-black border border-white/10 overflow-hidden">
              <Image
                src="https://img.youtube.com/vi/_nLaTRlHUqw/mqdefault.jpg"
                alt="GAISMA - Ca$hback"
                width={320}
                height={180}
                className="object-cover h-full w-full transition-all duration-500"
              />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-100 group-hover:opacity-50 transition-opacity duration-300"></div>
      <div className="absolute inset-0 border border-white/0 group-hover:border-white/100 transition-all duration-300 group-hover:shadow-[0_0_15px_rgba(255,255,255,0.3)] pointer-events-none"></div>
      <div className="absolute inset-0 flex flex-col justify-end p-3">
        <h3 className="font-bold text-white group-hover:text-white transition-colors text-sm">
          Ca$hback
        </h3>
        <p className="text-xs text-white/60">2025</p>
      </div>
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="w-10 h-10 rounded-full bg-black/70 border border-white flex items-center justify-center shadow-[0_0_10px_rgba(255,255,255,0.5)]">
          <Play className="w-5 h-5 text-white fill-white" />
        </div>
      </div>
    </div>
  </a>
          <a
            href="https://www.youtube.com/watch?v=4rBHuXb8-WA"
            target="_blank"
            rel="noreferrer"
            className="group"
          >
            <div className="relative w-[260px] bg-black border border-white/10 overflow-hidden">
              <Image
                src="https://img.youtube.com/vi/4rBHuXb8-WA/0.jpg"
                alt="White Shirt (prod. by Dexter)"
                width={320}
                height={180}
                className="object-cover h-full w-full transition-all duration-500"
              />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-100 group-hover:opacity-50 transition-opacity duration-300"></div>
      <div className="absolute inset-0 border border-white/0 group-hover:border-white/100 transition-all duration-300 group-hover:shadow-[0_0_15px_rgba(255,255,255,0.3)] pointer-events-none"></div>
      <div className="absolute inset-0 flex flex-col justify-end p-3">
        <h3 className="font-bold text-white group-hover:text-white transition-colors text-sm">
          White Shirt (prod. by Dexter)
        </h3>
        <p className="text-xs text-white/60">2024</p>
      </div>
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="w-10 h-10 rounded-full bg-black/70 border border-white flex items-center justify-center shadow-[0_0_10px_rgba(255,255,255,0.5)]">
          <Play className="w-5 h-5 text-white fill-white" />
        </div>
      </div>
    </div>
  </a>
</div>


          
        </div>

        {upcomingShows.length > 0 && (
          <div>
            <h2 className="text-3xl font-bold mb-8 text-white relative inline-block">
              Upcoming <span className="text-white">Shows</span>
              <span className="absolute -bottom-2 left-0 w-full h-px bg-gradient-to-r from-white/50 to-transparent"></span>
            </h2>
            <ul className="grid gap-3">
              {upcomingShows.map((n, i) => (
                <li key={i} className="bg-black border border-white/10 hover:border-white/50 transition-all duration-300 flex flex-col sm:flex-row sm:items-start">
                  <p className="text-white text-sm mb-2 sm:mb-0">{n.date}</p>
                  {/* Venue shown the same way PastShows does it — upcoming rows were
                      dropping it, so the where of a show never appeared until it was over. */}
                  <p className="text-white/90 sm:ml-6">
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
          <h2 className="text-3xl font-bold mb-8 text-white relative inline-block">
            About <span className="text-white">GAISMA</span>
            <span className="absolute -bottom-2 left-0 w-full h-px bg-gradient-to-r from-white/50 to-transparent"></span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="relative aspect-[3/4] max-w-[320px] md:max-w-[400px] bg-black border border-white/10 overflow-hidden mx-auto md:mx-0">
              <Image
                src="/profile-studio.webp"
                alt="GAISMA profile pic"
                fill
                className="object-cover  hover:grayscale-0 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>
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
                  className="bg-transparent border border-white text-white hover:bg-white/10 px-4 py-2 text-sm uppercase tracking-wider transition-colors shadow-[0_0_10px_rgba(255,255,255,0.2)] inline-block"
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

