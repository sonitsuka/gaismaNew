"use client"

import { useState } from "react"
import SectionHeading from "@/components/section-heading"

type Show = {
  date: string
  title: string
  venue?: string
  tag?: string
}

interface PastShowsProps {
  shows: Show[]
}

export default function PastShows({ shows }: PastShowsProps) {
  const [showAll, setShowAll] = useState(false)

  const visibleShows = showAll ? shows : shows.slice(0, 3)

  return (
    <div>
      <SectionHeading>Shows</SectionHeading>

      <ul className="border-b border-ink/15">
        {visibleShows.map((n, i) => (
          <li
            key={i}
            className="group border-t border-ink/15 py-4 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-0 transition-colors hover:border-ink/40"
          >
            <p className="label text-ink/50 sm:w-48 sm:shrink-0">{n.date}</p>
            <p className="text-ink/90 text-sm sm:text-base">
              {n.title}
              {n.venue ? ` — ${n.venue}` : ""}
            </p>
          </li>
        ))}
      </ul>

      {shows.length > 3 && (
        <div className="mt-4">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="label border border-ink/50 px-5 py-2.5 text-ink hover:bg-ink hover:text-black transition-colors"
          >
            {showAll ? "Show less" : "Read more"}
          </button>
        </div>
      )}
    </div>
  )
}
