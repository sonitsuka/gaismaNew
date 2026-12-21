"use client"
import { useState, useRef } from "react"
import Image from "next/image"
import { Play, ExternalLink } from "lucide-react"

interface VideoPreviewCardProps {
  title: string
  thumbnail: string
  url: string
  credits: string
  videoId?: string
  /** Send clicks to YouTube/Vimeo instead of the in-page overlay. */
  external?: boolean
}

export default function VideoPreviewCard({
  title,
  thumbnail,
  url,
  credits,
  videoId,
  external,
}: VideoPreviewCardProps) {
  // Only a video meant to be watched on its own channel leaves the site, and
  // only that one gets a new tab: without target the overlay takes the click,
  // and on the rare occasion it cannot - a tap before the page has finished
  // loading - the visitor goes to YouTube in the tab they already had.
  const externalAttr = external
    ? { "data-external-video": "", target: "_blank", rel: "noopener noreferrer" }
    : {}
  const [isHovering, setIsHovering] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  // Determine if this is a YouTube video and extract the ID
  const isYouTube = url.includes("youtube.com") || url.includes("youtu.be")
  const youtubeId = videoId || extractYoutubeId(url)

  // Determine if this is a Vimeo video
  const isVimeo = url.includes("vimeo.com")
  const vimeoId = videoId || (isVimeo ? url.split("/").pop() : null)

  const handleMouseEnter = () => {
    setIsHovering(true)

    // Clear any existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    // Add a small delay before playing to avoid flickering on quick mouse movements
    timeoutRef.current = setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.play().catch((err) => {
          // Handle any autoplay restrictions
          console.log("Autoplay prevented:", err)
        })
      }
    }, 300)
  }

  const handleMouseLeave = () => {
    setIsHovering(false)

    // Clear any existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }

    if (videoRef.current) {
      videoRef.current.pause()
      videoRef.current.currentTime = 0
    }
  }

  return (
    <div
      className="group/card overflow-hidden border border-ink/15 hover:border-ink/40 transition-colors max-w-md w-full mx-auto"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <a href={url} className="block group" {...externalAttr}>
        <div className="relative aspect-video">
          {/* Thumbnail image (shown when not hovering) */}
          {!isHovering && (
            <Image
              src={thumbnail || "/placeholder.svg"}
              alt={title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          )}

          {/* Video preview (shown when hovering) */}
          {isHovering && isYouTube && youtubeId && (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&mute=1&controls=0&modestbranding=1&loop=1&playlist=${youtubeId}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              className="absolute inset-0 w-full h-full border-0"
              title={title}
            />
          )}

          {isHovering && isVimeo && vimeoId && (
            <iframe
              src={`https://player.vimeo.com/video/${vimeoId}?autoplay=1&muted=1&controls=0&loop=1&background=1`}
              allow="autoplay; fullscreen; picture-in-picture"
              className="absolute inset-0 w-full h-full border-0"
              title={title}
            />
          )}

          {/* For other video sources or fallback */}
          {isHovering && !isYouTube && !isVimeo && (
            <div className="absolute inset-0 flex items-center justify-center bg-black">
              <p className="label text-ink/60">Preview not available</p>
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

          {/* Play button overlay */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-black/70 border border-ink flex items-center justify-center">
              <Play className="w-6 h-6 sm:w-8 sm:h-8 text-ink fill-ink" />
            </div>
          </div>
        </div>
      </a>

      <div className="p-4 pt-3">
        <a href={url} className="group/title" {...externalAttr}>
          <h3 className="label text-ink/85 mb-2 group-hover/title:text-ink transition-colors flex items-center">
            {title}
            {external ? (
              <ExternalLink className="ml-2 h-3 w-3 text-ink/50 shrink-0" />
            ) : (
              <Play className="ml-2 h-3 w-3 text-ink/50 fill-ink/50 shrink-0" />
            )}
          </h3>
        </a>
        <div className="text-xs sm:text-sm text-ink/50 whitespace-pre-line leading-relaxed">{credits}</div>
      </div>
    </div>
  )
}

// Helper function to extract YouTube video ID from URL
function extractYoutubeId(url: string): string | null {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/
  const match = url.match(regExp)
  return match && match[2].length === 11 ? match[2] : null
}
