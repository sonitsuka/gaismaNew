import Image from "next/image"
import Link from "next/link"
import { Download, Mail } from "lucide-react"
import type { Metadata } from "next"
import SectionHeading from "@/components/section-heading"

const DESCRIPTION =
  "Artist deck for GAISMA — Alisa Scetinina. Biography, creative practice, key moments and a downloadable press kit for promoters, bookers and press."

export const metadata: Metadata = {
  title: "Press Kit",
  description: DESCRIPTION,
  alternates: { canonical: "/press-kit" },
  openGraph: { title: "Press Kit | GAISMA", description: DESCRIPTION, url: "/press-kit" },
}

const PDF = "/gaisma-press-kit.pdf"

/** The deck's Key Moments slide, as label-value rows. */
const keyMoments: { label: string; lines: string[] }[] = [
  {
    label: "Album",
    lines: [
      "‘Motherland’ — reflecting themes of home, detachment and belonging; produced by renowned hip-hop producer Dexter.",
    ],
  },
  {
    label: "Album",
    lines: [
      "‘Mirrors of the Cosmic Cinema’ — a time-bending, genre-fluid sound world released on Treibender Teppich Records.",
    ],
  },
  {
    label: "Live",
    lines: [
      "Im Wizemann Stuttgart · Stadtpalais Stuttgart · Moderne Pinakothek · ZKM Karlsruhe · Stihl Galerie Waiblingen · Literaturmuseum der Moderne · Landesmuseum Stuttgart · Kubus · Stuttgarter Staatsoper · A.K.T. Pforzheim",
    ],
  },
  {
    label: "Composition",
    lines: [
      "Theatre piece ‘Die Seele am Faden’ with ballet star Friedemann Vogel — performed at Teatro di Roma, Hamburg State Opera, Festival dei Due Mondi Spoleto and Schauspielhaus Stuttgart.",
    ],
  },
  {
    label: "Festivals",
    lines: [
      "SXSW Austin · New Colossus Festival NYC · Waves Vienna · Feel Festival · Marienplatzfest · Spielart Festival · Kessel Festival",
    ],
  },
]

function DownloadButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={PDF}
      download
      className={`label inline-flex items-center gap-3 border border-ink/50 px-5 py-2.5 text-ink hover:bg-ink hover:text-black transition-colors ${className}`}
    >
      <Download className="h-3.5 w-3.5" />
      Download press kit (PDF)
    </a>
  )
}

export default function PressKitPage() {
  return (
    <div className="text-ink min-h-screen">
      {/* Cover. The deck's cover photograph is a 3:4 portrait: cropping it into a
          wide band loses the composition and needs a scrim heavy enough to kill
          the colour, so it keeps its own proportions beside the title instead. */}
      <section className="container mx-auto px-4 sm:px-6 md:px-8 pt-12 md:pt-20 pb-16 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_minmax(0,26rem)] gap-10 lg:gap-16 items-end">
          <div>
            <p className="label text-ink/55">Alisa Scetinina · Based in Stuttgart, Germany</p>
            <h1 className="display text-[3rem] sm:text-7xl md:text-8xl text-ink mt-4">
              Artist Deck
            </h1>
            <p className="mt-6 max-w-lg text-ink/75 text-sm sm:text-base leading-relaxed">
              Biography, practice and key moments — the same material promoters and press
              receive, as a page you can read here or a PDF you can take away.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <DownloadButton />
              <a
                href="mailto:gaisma@posteo.de"
                className="label inline-flex items-center gap-3 border border-ink/20 px-5 py-2.5 text-ink/70 hover:text-ink hover:border-ink/50 transition-colors"
              >
                <Mail className="h-3.5 w-3.5" />
                gaisma@posteo.de
              </a>
            </div>
          </div>

          <div className="relative aspect-[3/4] w-full overflow-hidden border border-ink/10 lg:order-last">
            <Image
              src="/deck-portrait.webp"
              alt="GAISMA — Alisa Scetinina, photographed by David Spaeth"
              fill
              priority
              sizes="(min-width: 1024px) 26rem, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 md:px-8 pb-20 md:pb-28 space-y-24 md:space-y-32">
        {/* Artist DNA */}
        <section>
          <SectionHeading sub="Where instinct becomes identity.">Artist DNA</SectionHeading>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-start">
            <div className="space-y-6 text-sm sm:text-base text-ink/80 leading-relaxed max-w-xl">
              <p>
                GAISMA is the main project of Latvia-born multidisciplinary artist
                Alisa Scetinina.
              </p>
              <p>
                Trained in ballet and briefly in art academia, she ultimately chose an
                independent path beyond institutional boundaries.
              </p>
              <p>
                She reframes her Eastern European roots, using cultural expectations as
                fuel for irony and self-empowerment.
              </p>
              <p>
                GAISMA blends rap, hip-hop and neo-soul, continually evolving her sound.
              </p>
            </div>
            <div className="relative aspect-[16/9] overflow-hidden border border-ink/10">
              <Image
                src="/deck-motion.webp"
                alt="GAISMA in motion — long-exposure performance photograph"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* Creative Spectrum */}
        <section>
          <SectionHeading sub="Blurring the borders between composition, choreography and visual art.">
            Creative Spectrum
          </SectionHeading>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-start">
            <div className="relative aspect-[16/9] overflow-hidden border border-ink/10 md:order-last">
              <Image
                src="/deck-spectrum.webp"
                alt="Hands at work, from the GAISMA artist deck"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="space-y-6 text-sm sm:text-base text-ink/80 leading-relaxed max-w-xl">
              <p>
                GAISMA began producing music entirely on her own, driven by analog hardware.
              </p>
              <p>
                Over time she began collaborating with diverse producers who helped shape
                her vision, giving her the freedom to focus more deeply on lyricism and
                vocal performance.
              </p>
              <p>Beyond that, she creates films, installations and performance pieces.</p>
              <p>
                Her background in professional ballet gives her a physical vocabulary that
                shapes everything she does.
              </p>
            </div>
          </div>
        </section>

        {/* Key Moments */}
        <section>
          <SectionHeading sub="Defining steps in an ever-growing career.">Key Moments</SectionHeading>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_minmax(0,22rem)] gap-10 lg:gap-14 items-start">
            <dl className="border-b border-ink/15">
              {keyMoments.map((m, i) => (
                <div
                  key={i}
                  className="border-t border-ink/15 py-5 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6"
                >
                  <dt className="label text-ink/50 sm:w-36 sm:shrink-0">{m.label}</dt>
                  <dd className="text-sm sm:text-base text-ink/85 leading-relaxed">
                    {m.lines.map((l) => (
                      <p key={l}>{l}</p>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="relative aspect-[3/4] overflow-hidden border border-ink/10">
              <Image
                src="/deck-moments.webp"
                alt="GAISMA, from the artist deck"
                fill
                sizes="(min-width: 1024px) 22rem, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* Take it away */}
        <section className="border-t border-ink/15 pt-14">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
            <div className="max-w-xl">
              <blockquote className="text-lg sm:text-xl md:text-2xl text-ink/90 leading-snug border-l border-warm/70 pl-6">
                “In times of unpredictability and chaos one thing that we can always be
                certain of is that the power and growth behind our personality lies in our
                own hands.”
              </blockquote>
              <div className="mt-8 flex flex-wrap gap-4">
                <DownloadButton />
                <Link
                  href="/press"
                  className="label inline-flex items-center border border-ink/20 px-5 py-2.5 text-ink/70 hover:text-ink hover:border-ink/50 transition-colors"
                >
                  Interviews &amp; press
                </Link>
              </div>
            </div>

            <dl className="label text-ink/45 space-y-2 shrink-0">
              <div className="flex gap-4">
                <dt className="w-28">Photography</dt>
                <dd className="text-ink/70">David Spaeth</dd>
              </div>
              <div className="flex gap-4">
                <dt className="w-28">Deck design</dt>
                <dd className="text-ink/70">Kiku Agency</dd>
              </div>
              <div className="flex gap-4">
                <dt className="w-28">Booking</dt>
                <dd>
                  <a href="mailto:gaisma@posteo.de" className="text-ink/70 hover:text-warm transition-colors">
                    gaisma@posteo.de
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </section>
      </div>
    </div>
  )
}
