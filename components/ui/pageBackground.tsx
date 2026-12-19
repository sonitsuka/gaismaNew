"use client"
import React from "react"

type Page =
  | "home"
  | "about"
  | "music"
  | "compositions"
  | "videos"
  | "performance"
  | "modeling"
  | "curation"
  | "press"

type PageBackgroundProps = {
  page: Page
}

/**
 * The deck works in two accents, so pages alternate between them instead of
 * each owning a hue. Warm is the red-orange off the cover and Key Moments;
 * cool is the navy behind Creative Spectrum.
 */
const WASH: Record<Page, string> = {
  home: "#163247",
  about: "#3a1208",
  music: "#163247",
  compositions: "#3a1208",
  videos: "#163247",
  performance: "#3a1208",
  modeling: "#163247",
  curation: "#3a1208",
  press: "#163247",
}

export default function PageBackground({ page }: PageBackgroundProps) {
  const wash = WASH[page] ?? "#163247"

  return (
    <div className="fixed inset-0 -z-10">
      {/* Base dark background */}
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(circle at center, #0a0c10 0%, #000 100%)",
          filter: "contrast(1.1) saturate(1)",
        }}
      />

      {/* One cool wash, off the deck's navy. The nine-hue fog that used to sit
          here fought with the artwork; the deck gets its colour from the
          photography, not from the page behind it. */}
      <div
        className="absolute inset-0 blur-[140px] opacity-[0.22]"
        style={{
          background: `radial-gradient(circle at 50% 35%, ${wash} 0%, transparent 70%)`,
        }}
      />

      {/* SVG noise overlay */}
      <div
        className="absolute inset-0 mix-blend-overlay opacity-20"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.8\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")',
        }}
      />

      {/* Fine grain texture */}
      <div
        className="absolute inset-0 opacity-5 mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, rgba(255,255,255,0.03) 0, rgba(255,255,255,0.03) 1px, transparent 2px, transparent 5px)",
        }}
      />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 19px, rgba(255,255,255,0.02) 20px), repeating-linear-gradient(90deg, transparent, transparent 19px, rgba(255,255,255,0.02) 20px)",
        }}
      />
    </div>
  )
}
