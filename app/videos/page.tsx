import Image from "next/image"
import { Play } from "lucide-react"
import PageBackground from "@/components/ui/pageBackground"
import type { Metadata } from "next"
import SectionHeading from "@/components/section-heading"

export const metadata: Metadata = {
  title: "Videos",
  description:
    "Music videos, live footage and interviews from GAISMA — Alisa Scetinina.",
  alternates: { canonical: "/videos" },
  openGraph: { title: "Videos | GAISMA", description: "Music videos, live footage and interviews from GAISMA — Alisa Scetinina.", url: "/videos" },
}

export default function VideosPage() {
  return (
    <div className="text-white min-h-screen relative">
      <PageBackground page="videos" />

      <div className="relative w-full h-48 sm:h-48 md:h-64 overflow-hidden">
        <div className="absolute inset-0 flex items-center z-30">
          <div className="container mx-auto px-4 md:px-8">
            <h1 className="display text-[2.75rem] sm:text-6xl md:text-7xl lg:text-8xl text-ink">
              Videos
            </h1>
            <div className="mt-6 flex flex-wrap gap-x-7 gap-y-3">
              <a href="#music-video-gaisma" className="label text-ink/55 hover:text-warm transition-colors">Music Video GAISMA</a>
              <a href="#live" className="label text-ink/55 hover:text-warm transition-colors">Live</a>
              <a href="#radio-live" className="label text-ink/55 hover:text-warm transition-colors">Radio Live</a>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 md:px-8 py-6 md:py-12">
        {/* Music Video GAISMA */}
        <div className="mb-16" id="music-video-gaisma">
          <SectionHeading>Music Video GAISMA</SectionHeading>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <a href="https://www.youtube.com/watch?v=V6izyti8L5o" target="_blank" className="group" rel="noreferrer">
              <div className="relative aspect-video bg-black border border-white/10 overflow-hidden">
                <Image
                  src="https://img.youtube.com/vi/V6izyti8L5o/0.jpg"
                  alt="Yin Yang"
                  width={640}
                  height={360}
                  className="object-cover h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent"></div>
                <div className="absolute inset-0 border border-ink/0 group-hover:border-ink/70 transition-colors duration-300 pointer-events-none"></div>
                <div className="absolute inset-0 flex flex-col justify-end p-4">
                  <h3 className="label text-ink">
                    Yin Yang
                  </h3>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-12 h-12 rounded-full bg-black/70 border border-ink flex items-center justify-center">
                    <Play className="w-6 h-6 text-ink fill-ink" />
                  </div>
                </div>
              </div>
            </a>
          <a href="https://www.youtube.com/watch?v=_nLaTRlHUqw" target="_blank" className="group" rel="noreferrer">
              <div className="relative aspect-video bg-black border border-white/10 overflow-hidden">
                <Image
                  src="https://img.youtube.com/vi/_nLaTRlHUqw/0.jpg"
                  alt="Ca$hback"
                  width={640}
                  height={360}
                  className="object-cover h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent"></div>
                <div className="absolute inset-0 border border-ink/0 group-hover:border-ink/70 transition-colors duration-300 pointer-events-none"></div>
                <div className="absolute inset-0 flex flex-col justify-end p-4">
                  <h3 className="label text-ink">
                  Ca$hback
                  </h3>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-12 h-12 rounded-full bg-black/70 border border-ink flex items-center justify-center">
                    <Play className="w-6 h-6 text-ink fill-ink" />
                  </div>
                </div>
              </div>
            </a>
            <a href="https://www.youtube.com/watch?v=4rBHuXb8-WA" target="_blank" className="group" rel="noreferrer">
              <div className="relative aspect-video bg-black border border-white/10 overflow-hidden">
                <Image
                  src="https://img.youtube.com/vi/4rBHuXb8-WA/0.jpg"
                  alt="White Shirt (prod. by Dexter)"
                  width={640}
                  height={360}
                  className="object-cover h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent"></div>
                <div className="absolute inset-0 border border-ink/0 group-hover:border-ink/70 transition-colors duration-300 pointer-events-none"></div>
                <div className="absolute inset-0 flex flex-col justify-end p-4">
                  <h3 className="label text-ink">
                    White Shirt (prod. by Dexter)
                  </h3>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-12 h-12 rounded-full bg-black/70 border border-ink flex items-center justify-center">
                    <Play className="w-6 h-6 text-ink fill-ink" />
                  </div>
                </div>
              </div>
            </a>

            <a href="https://www.youtube.com/watch?v=Sk9y7KH4ARk" target="_blank" className="group" rel="noreferrer">
              <div className="relative aspect-video bg-black border border-white/10 overflow-hidden">
                <Image
                  src="https://img.youtube.com/vi/Sk9y7KH4ARk/0.jpg"
                  alt="Sunny Side Up"
                  width={640}
                  height={360}
                  className="object-cover h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent"></div>
                <div className="absolute inset-0 border border-ink/0 group-hover:border-ink/70 transition-colors duration-300 pointer-events-none"></div>
                <div className="absolute inset-0 flex flex-col justify-end p-4">
                  <h3 className="label text-ink">Sunny Side Up</h3>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-12 h-12 rounded-full bg-black/70 border border-ink flex items-center justify-center">
                    <Play className="w-6 h-6 text-ink fill-ink" />
                  </div>
                </div>
              </div>
            </a>

            <a href="https://www.youtube.com/watch?v=OkJS3Njo17g" target="_blank" className="group" rel="noreferrer">
              <div className="relative aspect-video bg-black border border-white/10 overflow-hidden">
                <Image
                  src="https://img.youtube.com/vi/OkJS3Njo17g/0.jpg"
                  alt="Catnip"
                  width={640}
                  height={360}
                  className="object-cover h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent"></div>
                <div className="absolute inset-0 border border-ink/0 group-hover:border-ink/70 transition-colors duration-300 pointer-events-none"></div>
                <div className="absolute inset-0 flex flex-col justify-end p-4">
                  <h3 className="label text-ink">Catnip</h3>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-12 h-12 rounded-full bg-black/70 border border-ink flex items-center justify-center">
                    <Play className="w-6 h-6 text-ink fill-ink" />
                  </div>
                </div>
              </div>
            </a>

            <a href="https://www.youtube.com/watch?v=wQ8LyXDO7Y4" target="_blank" className="group" rel="noreferrer">
              <div className="relative aspect-video bg-black border border-white/10 overflow-hidden">
                <Image
                  src="https://img.youtube.com/vi/wQ8LyXDO7Y4/0.jpg"
                  alt="Monarchy"
                  width={640}
                  height={360}
                  className="object-cover h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent"></div>
                <div className="absolute inset-0 border border-ink/0 group-hover:border-ink/70 transition-colors duration-300 pointer-events-none"></div>
                <div className="absolute inset-0 flex flex-col justify-end p-4">
                  <h3 className="label text-ink">Monarchy</h3>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-12 h-12 rounded-full bg-black/70 border border-ink flex items-center justify-center">
                    <Play className="w-6 h-6 text-ink fill-ink" />
                  </div>
                </div>
              </div>
            </a>

            <a href="https://www.youtube.com/watch?v=JbxhDVcAumA" target="_blank" className="group" rel="noreferrer">
              <div className="relative aspect-video bg-black border border-white/10 overflow-hidden">
                <Image
                  src="https://img.youtube.com/vi/JbxhDVcAumA/0.jpg"
                  alt="Organic Muesli"
                  width={640}
                  height={360}
                  className="object-cover h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent"></div>
                <div className="absolute inset-0 border border-ink/0 group-hover:border-ink/70 transition-colors duration-300 pointer-events-none"></div>
                <div className="absolute inset-0 flex flex-col justify-end p-4">
                  <h3 className="label text-ink">Organic Muesli</h3>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-12 h-12 rounded-full bg-black/70 border border-ink flex items-center justify-center">
                    <Play className="w-6 h-6 text-ink fill-ink" />
                  </div>
                </div>
              </div>
            </a>

            <a href="https://www.youtube.com/watch?v=hjc1WrK-4gA" target="_blank" className="group" rel="noreferrer">
              <div className="relative aspect-video bg-black border border-white/10 overflow-hidden">
                <Image
                  src="https://img.youtube.com/vi/hjc1WrK-4gA/0.jpg"
                  alt="Apana"
                  width={640}
                  height={360}
                  className="object-cover h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent"></div>
                <div className="absolute inset-0 border border-ink/0 group-hover:border-ink/70 transition-colors duration-300 pointer-events-none"></div>
                <div className="absolute inset-0 flex flex-col justify-end p-4">
                  <h3 className="label text-ink">
                    Apana (Hive Mind)
                  </h3>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-12 h-12 rounded-full bg-black/70 border border-ink flex items-center justify-center">
                    <Play className="w-6 h-6 text-ink fill-ink" />
                  </div>
                </div>
              </div>
            </a>
          </div>
        </div>

        {/* Live */}
        <div className="mb-16" id="live">
          <SectionHeading>Live</SectionHeading>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <a href="https://www.youtube.com/watch?v=TFIPiJUq244" target="_blank" className="group" rel="noreferrer">
              <div className="relative aspect-video bg-black border border-white/10 overflow-hidden">
                <Image
                  src="https://img.youtube.com/vi/TFIPiJUq244/0.jpg"
                  alt="Gaisma Empathy 2.0 Live + Interview"
                  width={640}
                  height={360}
                  className="object-cover h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent"></div>
                <div className="absolute inset-0 border border-ink/0 group-hover:border-ink/70 transition-colors duration-300 pointer-events-none"></div>
                <div className="absolute inset-0 flex flex-col justify-end p-4">
                  <h3 className="label text-ink">
                    Gaisma Empathy 2.0 Live + Interview
                  </h3>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-12 h-12 rounded-full bg-black/70 border border-ink flex items-center justify-center">
                    <Play className="w-6 h-6 text-ink fill-ink" />
                  </div>
                </div>
              </div>
            </a>

            <a href="https://www.youtube.com/watch?v=aRcXE3MpmSI" target="_blank" className="group" rel="noreferrer">
              <div className="relative aspect-video bg-black border border-white/10 overflow-hidden">
                <Image
                  src="https://img.youtube.com/vi/aRcXE3MpmSI/0.jpg"
                  alt="Synthstrom Festival- Antidote"
                  width={640}
                  height={360}
                  className="object-cover h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent"></div>
                <div className="absolute inset-0 border border-ink/0 group-hover:border-ink/70 transition-colors duration-300 pointer-events-none"></div>
                <div className="absolute inset-0 flex flex-col justify-end p-4">
                  <h3 className="label text-ink">
                    Synthstrom Festival- Antidote
                  </h3>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-12 h-12 rounded-full bg-black/70 border border-ink flex items-center justify-center">
                    <Play className="w-6 h-6 text-ink fill-ink" />
                  </div>
                </div>
              </div>
            </a>
          </div>
        </div>

        {/* Radio Live */}
        <div className="mb-16" id="radio-live">
         <SectionHeading>Radio Live</SectionHeading>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <a href="https://youtu.be/wFM9VDz1308" target="_blank" className="group" rel="noreferrer">
              <div className="relative aspect-video bg-black border border-white/10 overflow-hidden">
                <Image
                  src="https://img.youtube.com/vi/wFM9VDz1308/0.jpg"
                  alt="Klang Parfüm N°1"
                  width={640}
                  height={360}
                  className="object-cover h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent"></div>
                <div className="absolute inset-0 border border-ink/0 group-hover:border-ink/70 transition-colors duration-300 pointer-events-none"></div>
                <div className="absolute inset-0 flex flex-col justify-end p-4">
                  <h3 className="label text-ink">
                    Klang Parfüm N°1
                  </h3>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-12 h-12 rounded-full bg-black/70 border border-ink flex items-center justify-center">
                    <Play className="w-6 h-6 text-ink fill-ink" />
                  </div>
                </div>
              </div>
            </a>

            <a href="https://youtu.be/i5lhwu1Jxv0" target="_blank" className="group" rel="noreferrer">
              <div className="relative aspect-video bg-black border border-white/10 overflow-hidden">
                <Image
                  src="https://img.youtube.com/vi/i5lhwu1Jxv0/0.jpg"
                  alt="Klang Parfüm N°2"
                  width={640}
                  height={360}
                  className="object-cover h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent"></div>
                <div className="absolute inset-0 border border-ink/0 group-hover:border-ink/70 transition-colors duration-300 pointer-events-none"></div>
                <div className="absolute inset-0 flex flex-col justify-end p-4">
                  <h3 className="label text-ink">
                    Klang Parfüm N°2
                  </h3>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-12 h-12 rounded-full bg-black/70 border border-ink flex items-center justify-center">
                    <Play className="w-6 h-6 text-ink fill-ink" />
                  </div>
                </div>
              </div>
            </a>

            <a href="https://youtu.be/wBu9EPR__Uc" target="_blank" className="group" rel="noreferrer">
              <div className="relative aspect-video bg-black border border-white/10 overflow-hidden">
                <Image
                  src="https://img.youtube.com/vi/wBu9EPR__Uc/0.jpg"
                  alt="Klang Parfüm N°8"
                  width={640}
                  height={360}
                  className="object-cover h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent"></div>
                <div className="absolute inset-0 border border-ink/0 group-hover:border-ink/70 transition-colors duration-300 pointer-events-none"></div>
                <div className="absolute inset-0 flex flex-col justify-end p-4">
                  <h3 className="label text-ink">
                    Klang Parfüm N°8
                  </h3>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-12 h-12 rounded-full bg-black/70 border border-ink flex items-center justify-center">
                    <Play className="w-6 h-6 text-ink fill-ink" />
                  </div>
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

