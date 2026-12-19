"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react"
import { useState } from "react"
import { badgeLabel, badgeColor, type PressItem } from "@/lib/press-data"

export default function PressViewer({ item }: { item: PressItem }) {
  const pages = item.pages ?? []
  const [current, setCurrent] = useState(0)
  const total = pages.length
  const isMultiPage = total > 1

  return (
    <div className="bg-black text-white min-h-screen">
      {/* Back nav */}
      <div className="container mx-auto px-4 sm:px-6 md:px-8 pt-6">
        <Link
          href="/press"
          className="label inline-flex items-center gap-2 text-ink/55 hover:text-warm transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Press
        </Link>
      </div>

      {/* Header */}
      <div className="container mx-auto px-4 sm:px-6 md:px-8 pt-6 pb-8">
        <div className="flex items-center gap-2.5 mb-4">
          <span
            className={`label inline-flex items-center border px-2 py-0.5 text-[0.625rem] ${badgeColor[item.type]}`}
          >
            {badgeLabel[item.type]}
          </span>

          {item.media && (
            <span className="label text-ink/55">
              {item.media}
            </span>
          )}
        </div>

        <h1 className="display text-3xl sm:text-4xl md:text-5xl text-ink mb-3">{item.title}</h1>
        <p className="label text-ink/50 mb-5">{item.date}</p>

        {item.description && (
          <p className="text-ink/70 text-sm sm:text-base max-w-2xl leading-relaxed border-l border-warm/70 pl-5">
            {item.description}
          </p>
        )}
      </div>

      {/* Image viewer */}
      <div className="container mx-auto px-4 sm:px-6 md:px-8 pb-16">
        <div className="relative bg-black border border-ink/15 overflow-hidden select-none">
          <div className="relative w-full">
            <Image
              key={current}
              src={pages[current]}
              alt={`${item.title} – page ${current + 1}`}
              width={1200}
              height={1600}
              className="w-full h-auto object-contain"
              priority={current === 0}
              draggable={false}
            />
          </div>

          {isMultiPage && (
            <>
              <button
                onClick={() => setCurrent((p) => Math.max(0, p - 1))}
                disabled={current === 0}
                aria-label="Previous page"
                className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 hover:bg-black/80 disabled:opacity-20 transition"
              >
                <ChevronLeft className="h-6 w-6 text-white" />
              </button>

              <button
                onClick={() => setCurrent((p) => Math.min(total - 1, p + 1))}
                disabled={current === total - 1}
                aria-label="Next page"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 hover:bg-black/80 disabled:opacity-20 transition"
              >
                <ChevronRight className="h-6 w-6 text-white" />
              </button>
            </>
          )}
        </div>

        {isMultiPage && (
          <div className="flex items-center justify-center gap-3 mt-4">
            {pages.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                aria-label={`Page ${i + 1}`}
                className={`w-2 h-2 rounded-full transition-all ${
                  i === current ? "bg-warm scale-125" : "bg-ink/30 hover:bg-ink/60"
                }`}
              />
            ))}
            <span className="label text-ink/45 ml-3">
              {current + 1} / {total}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}
