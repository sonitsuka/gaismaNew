import Image from "next/image"
import { Play } from "lucide-react"

type MusicCardProps = {
  title: string
  image: string
  /** Where the release streams. Omit it for a release with nowhere to point yet —
   *  the card then shows the cover without being a link that goes nowhere. */
  href?: string
  alt: string
}

export default function MusicCard({ title, image, href, alt }: MusicCardProps) {
  // The caption sits under the sleeve rather than on top of it. Several covers
  // carry their own title artwork, and a white label over them was competing
  // with the design and going unreadable on the pale ones.
  const card = (
    <>
      <div className="relative aspect-square bg-black overflow-hidden">
        <Image
          src={image}
          alt={alt}
          width={300}
          height={300}
          className="object-cover h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 border border-ink/0 group-hover:border-ink/70 transition-colors duration-300 pointer-events-none" />
        {href && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="w-12 h-12 rounded-full bg-black/70 border border-ink flex items-center justify-center">
              <Play className="w-6 h-6 text-ink fill-ink" />
            </div>
          </div>
        )}
      </div>
      <h3 className="label mt-3 text-ink/85 leading-snug break-normal group-hover:text-ink transition-colors">
        {title}
      </h3>
    </>
  )

  return href ? (
    <a href={href} target="_blank" className="group block" rel="noreferrer">
      {card}
    </a>
  ) : (
    <div className="group">{card}</div>
  )
}