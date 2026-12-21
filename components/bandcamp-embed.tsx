import { ExternalLink } from "lucide-react"

export type BandcampEmbedProps = {
  /**
   * The numeric id from Bandcamp's embed code — just the digits after `album=`:
   *   https://bandcamp.com/EmbeddedPlayer/album=1234567890/size=large/...
   *                                             ^^^^^^^^^^
   * Get it from the album page on Bandcamp → "Share / Embed" → "Embed this album".
   *
   * Leave this out if there's no embed code yet (a private release doesn't get one):
   * the component then falls back to a "Listen on Bandcamp" card pointing at `url`
   * instead of a player visitors can't play.
   */
  albumId?: string | null
  /** Optional: the digits after `track=` in the embed code, to feature one piece instead of the whole album. */
  trackId?: string | null
  /** The album's page on Bandcamp. Used for the fallback card and the link under the player. */
  url: string
  /** Album name — shown on the fallback card and used as the player's accessible title. */
  title: string
  /** One line of context for the fallback card (ignored once the player is live). */
  note?: string
  /** A line of prose above the player, saying what the player holds. The iframe
   *  takes a moment to load, and an album can otherwise read as a single track. */
  label?: string
  /** Show the track list inside the player. Off gives the short artwork-only player. */
  tracklist?: boolean
  /**
   * Player height in px. Bandcamp players don't reflow, so this is fixed while the
   * width stays fluid. If you change the options in the Share / Embed dialog, copy
   * the `height` from the code it gives you.
   */
  height?: number
}

export default function BandcampEmbed({
  albumId,
  trackId,
  url,
  title,
  note,
  label,
  tracklist = true,
  height,
}: BandcampEmbedProps) {
  if (!albumId) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noreferrer"
        className="group flex items-center justify-between gap-4 border border-ink/15 hover:border-ink/40 px-5 py-4 transition-colors"
      >
        <span className="min-w-0">
          <span className="block text-sm sm:text-base font-semibold text-white truncate">{title}</span>
          <span className="block mt-1 text-xs uppercase tracking-wider text-white/50">Listen on Bandcamp</span>
          {note && <span className="block mt-2 text-sm text-white/70">{note}</span>}
        </span>
        <ExternalLink size={18} className="shrink-0 text-white/50 group-hover:text-white transition-colors" />
      </a>
    )
  }

  // Bandcamp's embed has two backgrounds and no more: it reads `bgcol` only as
  // light or dark and paints its own colour either way. Measured against the
  // live player, every dark value - 000000, 111111, 0a0a0a, 1a1a1a - comes back
  // as #303030, and every light one, ffffff and ff0000 alike, as white. So this
  // asks for the dark theme and cannot ask for black; `transparent=true` does
  // not override it either. `linkcol=ffffff` keeps the text readable on #303030.
  const src = [
    `https://bandcamp.com/EmbeddedPlayer/album=${albumId}`,
    trackId ? `track=${trackId}` : null,
    "size=large",
    "artwork=small",
    `tracklist=${tracklist ? "true" : "false"}`,
    "transparent=true",
    "bgcol=000000",
    "linkcol=ffffff",
  ]
    .filter(Boolean)
    .join("/")

  return (
    <div>
      {label && <p className="mb-3 max-w-xl text-sm text-ink/60 leading-relaxed">{label}</p>}
      {/* The loaded player covers this, so the colour here only shows while the
          iframe is still arriving: black, with `colorScheme`, so the slot does
          not flash the browser's white default on a slow connection. */}
      {/* Bandcamp will not go darker than #303030, so the panel is darkened
          here instead: brightness alone dulls the track names along with the
          background, and the contrast term puts them back. Measured on the
          live player, the background falls from #303030 to #151515.
          It costs a little legibility on Bandcamp's already-muted track rows,
          so the filter lifts the moment anyone reaches the player - on hover,
          and on focus for anyone arriving by keyboard or tapping in. */}
      <div
        style={{ height: height ?? (tracklist ? 472 : 120) }}
        className="w-full bg-black border border-ink/15 overflow-hidden transition-[filter] duration-300 [filter:brightness(0.72)_contrast(1.15)] hover:[filter:none] focus-within:[filter:none]"
      >
        <iframe
          src={`${src}/`}
          title={`${title} on Bandcamp`}
          loading="lazy"
          seamless
          style={{ colorScheme: "dark" }}
          className="w-full h-full border-0"
        />
      </div>
      <a
        href={url}
        target="_blank"
        rel="noreferrer"
        className="mt-3 inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-white/50 hover:text-white transition-colors"
      >
        All tracks on Bandcamp
        <ExternalLink size={13} />
      </a>
    </div>
  )
}
