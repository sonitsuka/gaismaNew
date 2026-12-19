interface AnnouncementBarProps {
  message: string;
  releaseDate: string;
  preSaveHref?: string;
  showPreSave?: boolean;
  /** Wording of the link. "Watch now" suits a video, "Listen now" a release. */
  ctaText?: string;
}

const AnnouncementBar = ({ 
  message,
  releaseDate,
  preSaveHref,
  showPreSave = true,
  ctaText = "Watch now"
}: AnnouncementBarProps) => {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b border-white/10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-2">
        <div className="relative flex items-center">
          {/* Left gradient rail */}
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-warm/40" />
          
          {/* Announcement text */}
          <p className="label mx-4 text-ink/80 whitespace-nowrap">
            {message} {releaseDate}
            {showPreSave && preSaveHref && (
              <>
                {' — '}
                <a 
                  href={preSaveHref} 
                  target="_blank"
                  rel="noreferrer"
                  className="underline underline-offset-2 hover:opacity-80 transition-opacity"
                >
                  {ctaText}
                </a>
              </>
            )}
          </p>
          
          {/* Right gradient rail */}
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-warm/40" />
        </div>
      </div>
    </div>
  );
};

export default AnnouncementBar;