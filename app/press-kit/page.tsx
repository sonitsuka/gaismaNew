import Image from "next/image"
import Link from "next/link"
import { Download, Mail } from "lucide-react"
import type { Metadata } from "next"

const DESCRIPTION =
  "The GAISMA artist deck — Alisa Scetinina. Biography, creative practice, key moments and contact, for promoters, bookers and press."

export const metadata: Metadata = {
  title: "Press Kit",
  description: DESCRIPTION,
  alternates: { canonical: "/press-kit" },
  openGraph: { title: "Press Kit | GAISMA", description: DESCRIPTION, url: "/press-kit" },
}

const PDF = "/gaisma-press-kit.pdf"

/**
 * The deck is shown exactly as it was designed — each slide whole, in order,
 * nothing recomposed or lifted out of it. The alt text carries what each
 * slide says, so the page still means something to a screen reader and to a
 * search engine without any of it being set as separate text on the page.
 */
const slides = [
  {
    src: "/deck-slide-1.webp",
    alt: "GAISMA artist deck, cover: GAISMA — Artist Deck — Experience. Alisa Scetinina, based in Stuttgart, Germany.",
  },
  {
    src: "/deck-slide-2.webp",
    alt:
      "Artist DNA — where instinct becomes identity. GAISMA is the main project of Latvia-born multidisciplinary artist Alisa Scetinina. Trained in ballet and briefly in art academia, she chose an independent path beyond institutional boundaries. She reframes her Eastern European roots, using cultural expectations as fuel for irony and self-empowerment. GAISMA blends rap, hip-hop and neo-soul.",
  },
  {
    src: "/deck-slide-3.webp",
    alt:
      "Creative Spectrum — blurring the borders between composition, choreography and visual art. GAISMA began producing music entirely on her own, driven by analog hardware, later collaborating with producers who helped shape her vision. She also creates films, installations and performance pieces, informed by her background in professional ballet.",
  },
  {
    src: "/deck-slide-4.webp",
    alt:
      "Key Moments — albums ‘Motherland’, produced by Dexter, and ‘Mirrors of the Cosmic Cinema’ on Treibender Teppich Records. Live at Im Wizemann and Stadtpalais Stuttgart, ZKM Karlsruhe, Stuttgarter Staatsoper and others. Composition for the theatre piece ‘Die Seele am Faden’ with Friedemann Vogel. Festivals including SXSW Austin, New Colossus NYC and Waves Vienna. Photograph by David Spaeth.",
  },
  {
    src: "/deck-slide-5.webp",
    alt:
      "Contact — GAISMA. “In times of unpredictability and chaos one thing that we can always be certain of is that the power and growth behind our personality lies in our own hands.” gaisma@posteo.de, www.gaisma.space",
  },
]

function Actions({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-4 ${className}`}>
      <a
        href={PDF}
        download
        className="label inline-flex items-center gap-3 border border-ink/50 px-5 py-2.5 text-ink hover:bg-ink hover:text-black transition-colors"
      >
        <Download className="h-3.5 w-3.5" />
        Download the deck (PDF)
      </a>
      <a
        href="mailto:gaisma@posteo.de"
        className="label inline-flex items-center gap-3 border border-ink/20 px-5 py-2.5 text-ink/70 hover:text-ink hover:border-ink/50 transition-colors"
      >
        <Mail className="h-3.5 w-3.5" />
        gaisma@posteo.de
      </a>
    </div>
  )
}

export default function PressKitPage() {
  return (
    <div className="text-ink min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 py-12 md:py-16">
        <p className="label text-ink/55">For promoters, bookers and press</p>
        <h1 className="display text-[2.75rem] sm:text-6xl md:text-7xl text-ink mt-4">
          Press Kit
        </h1>
        <Actions className="mt-8" />
      </div>

      {/* The deck, slide by slide, each one whole. */}
      <div className="container mx-auto px-4 sm:px-6 md:px-8 pb-6 space-y-5 md:space-y-8">
        {slides.map((s, i) => (
          <a
            key={s.src}
            href={PDF}
            target="_blank"
            rel="noreferrer"
            className="group block relative aspect-[16/9] overflow-hidden border border-ink/10 hover:border-ink/35 transition-colors"
          >
            <Image
              src={s.src}
              alt={s.alt}
              fill
              priority={i === 0}
              sizes="(min-width: 1280px) 1216px, 100vw"
              className="object-contain"
            />
          </a>
        ))}
      </div>

      <div className="container mx-auto px-4 sm:px-6 md:px-8 py-14 md:py-20">
        <div className="border-t border-ink/15 pt-10 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
          <div>
            <Actions />
            <Link
              href="/press"
              className="label inline-block mt-4 text-ink/55 hover:text-warm transition-colors"
            >
              Interviews &amp; press →
            </Link>
          </div>

          <dl className="label text-ink/45 space-y-2 shrink-0">
            <div className="flex gap-4">
              <dt className="w-32">Deck design</dt>
              <dd className="text-ink/70">Akira Ishino · Kiku Agency</dd>
            </div>
            <div className="flex gap-4">
              <dt className="w-32">Photography</dt>
              <dd className="text-ink/70">David Spaeth</dd>
            </div>
            <div className="flex gap-4">
              <dt className="w-32">Booking</dt>
              <dd>
                <a
                  href="mailto:gaisma@posteo.de"
                  className="text-ink/70 hover:text-warm transition-colors"
                >
                  gaisma@posteo.de
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  )
}
