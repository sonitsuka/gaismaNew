import Link from "next/link"
import { ExternalLink, ChevronRight } from "lucide-react"
import { pressItems, badgeLabel, badgeColor } from "@/lib/press-data"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Interviews and Press",
  description:
    "Interviews, features and press coverage of GAISMA — Alisa Scetinina — in Stuttgarter Zeitung, LIFT Stuttgartmagazin, STUGGI.TV and more.",
  alternates: { canonical: "/press" },
  openGraph: { title: "Interviews and Press | GAISMA", description: "Interviews, features and press coverage of GAISMA — Alisa Scetinina — in Stuttgarter Zeitung, LIFT Stuttgartmagazin, STUGGI.TV and more.", url: "/press" },
}

export default function PressPage() {
  return (
    <div className="relative bg-[url('/bg-press.webp')] bg-cover bg-center bg-no-repeat text-ink min-h-screen">
      {/* The marbled texture is a bright, busy image and the rows that sit on
          it are hairline-thin, so it runs under a scrim that is lightest at
          the top - where only the title sits, and the colour is the point -
          and deepest behind the list, where the words have to be read. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/80 to-black"
      />

      <div className="relative z-10 w-full h-32 sm:h-48 md:h-64 overflow-hidden">
        <div className="absolute inset-0 flex items-center z-30">
          <div className="container mx-auto px-4 md:px-8">
            <h1 className="display text-[2.75rem] sm:text-6xl md:text-7xl lg:text-8xl text-ink">
              Interviews & Press
            </h1>
          </div>
        </div>
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 md:px-8 py-6 md:py-12">
        <div className="border-b border-ink/15">
          {pressItems.map((item, index) => {
            const badge = (
              <span
                className={`label inline-flex items-center border px-2 py-0.5 text-[0.625rem] ${badgeColor[item.type]}`}
              >
                {badgeLabel[item.type]}
              </span>
            )

            const inner = (
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6">
                <div className="flex-1">
                  {/* badge + media name row */}
                  <div className="flex items-center gap-2.5 mb-1.5">
                    {badge}
                    {item.media && (
                      <span className="label text-ink/55">
                        {item.media}
                      </span>
                    )}
                  </div>
                  {/* title row */}
                  <h3 className="text-base sm:text-lg text-ink/90 group-hover:text-ink transition-colors flex items-center gap-2">
                    {item.title}
                    {item.url ? (
                      <ExternalLink className="h-3.5 w-3.5 text-ink/40 shrink-0" />
                    ) : (
                      <ChevronRight className="h-3.5 w-3.5 text-ink/40 shrink-0" />
                    )}
                  </h3>
                </div>
                <div className="label text-ink/50 sm:w-44 sm:shrink-0 order-first">{item.date}</div>
              </div>
            )

            if (item.slug) {
              return (
                <Link
                  key={index}
                  href={`/press/${item.slug}`}
                  className="group block border-t border-ink/15 py-5 transition-colors hover:border-ink/40"
                >
                  {inner}
                </Link>
              )
            }

            return (
              <a
                key={index}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block border-t border-ink/15 py-5 transition-colors hover:border-ink/40"
              >
                {inner}
              </a>
            )
          })}
        </div>
      </div>
    </div>
  )
}
