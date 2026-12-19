import Link from 'next/link';
import Image from 'next/image';

export default function VideoHero({
  description = "In times of unpredictability and chaos one thing that we can always be certain of is that the power and growth behind our personality lies in our own hands.",
  buttonText = "Explore",
  buttonLink = "#latestReleases",
  showTitleOverlay = true,
}) {
  return (
    <div className="relative w-full h-[90vh] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-10">
        <Image
          src="/hero-tree.webp"
          alt="GAISMA"
          fill
          priority
          className="object-cover"
        />
        {/* Scrim: the wordmark sits over a bright sky, so it needs more than
            the flat 20% wash that was here before to stay legible. */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/45 md:via-black/35" />
        {/* A second wash from the left keeps the copy legible where the
            photograph is brightest. */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-transparent" />
      </div>

      {/* Title Overlay. Was hidden below md, which left phone visitors with a
          photograph and no words at all; it now stacks instead. */}
      {showTitleOverlay && (
        <div className="absolute inset-x-0 bottom-0 z-30 px-6 pb-10 md:px-16 md:pb-16">
          <div className="flex items-end justify-between gap-8 border-t border-ink/20 pt-6 md:pt-8">
            <div className="max-w-3xl">
              <p className="label text-ink/60 mb-3 md:mb-4">Alisa Scetinina</p>
              <p className="display text-[3.25rem] leading-[0.88] sm:text-7xl md:text-8xl lg:text-9xl text-ink">
                Gaisma
              </p>
              <p className="mt-5 md:mt-6 max-w-md text-sm md:text-base text-ink/75 leading-relaxed">
                {description}
              </p>

              {/* Two routes out of the hero: one for listeners, one for the
                  promoters and bookers who should not have to go hunting. */}
              <div className="mt-7 md:mt-8 flex flex-wrap gap-4">
                <Link
                  href={buttonLink}
                  className="label inline-block border border-ink/70 px-7 py-3 text-ink hover:bg-ink hover:text-black transition-colors"
                >
                  {buttonText}
                </Link>
                <Link
                  href="/press-kit"
                  className="label inline-block border border-ink/30 px-7 py-3 text-ink/75 hover:text-ink hover:border-ink/70 transition-colors"
                >
                  Press Kit
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
