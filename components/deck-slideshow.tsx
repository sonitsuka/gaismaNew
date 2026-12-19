"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

type Slide = { src: string; alt: string }

type DeckSlideshowProps = {
  slides: Slide[]
  /** How long each slide holds before the next one fades in. */
  intervalMs?: number
  className?: string
}

/**
 * Plays the deck through once and stops on the last slide.
 *
 * It does not loop: a band that cycles forever pulls the eye away from
 * everything else on the page, and the deck's own last slide is the contact
 * details, which is the right thing to be left looking at.
 *
 * It waits until it is actually on screen before starting, so someone who
 * lands further down the page does not arrive to find it already finished.
 * Anyone who has asked their system for reduced motion gets the cover and
 * no movement at all.
 */
export default function DeckSlideshow({
  slides,
  intervalMs = 1000,
  className = "",
}: DeckSlideshowProps) {
  const [index, setIndex] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true)
          io.disconnect()
        }
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const last = slides.length - 1
  useEffect(() => {
    if (!started || index >= last) return
    const t = setTimeout(() => setIndex((n) => n + 1), intervalMs)
    return () => clearTimeout(t)
  }, [started, index, last, intervalMs])

  return (
    <div className={className}>
      <div
        ref={ref}
        role="img"
        aria-label={slides[0]?.alt ?? "The GAISMA artist deck"}
        className="relative aspect-[16/9] overflow-hidden border border-ink/10 bg-black"
      >
        {slides.map((s, n) => (
          <Image
            key={s.src}
            src={s.src}
            alt=""
            aria-hidden
            fill
            priority={n === 0}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className={`object-contain transition-opacity duration-300 ${
              n === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>

      {/* Which page of the deck this is. Without it, anyone arriving after it
          has finished sees the last slide and no sign there were others. */}
      <div className="mt-3 flex gap-1.5" aria-hidden>
        {slides.map((s, n) => (
          <span
            key={s.src}
            className={`h-px flex-1 transition-colors duration-500 ${
              n <= index ? "bg-ink/60" : "bg-ink/15"
            }`}
          />
        ))}
      </div>
    </div>
  )
}
