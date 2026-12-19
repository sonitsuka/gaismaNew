import type { ReactNode } from "react"

type SectionHeadingProps = {
  /** The heading itself. Rendered uppercase by the .display rule. */
  children: ReactNode
  /** The line under it, as on the deck's slides ("Where instinct, becomes identity."). */
  sub?: ReactNode
  /** Anchor target, for pages whose hero links jump between sections. */
  id?: string
  /** h2 by default; pass 1 for a page title. */
  level?: 1 | 2
  className?: string
}

/**
 * The deck sets every slide title the same way: a large tight uppercase word,
 * a hairline rule, and an optional sentence under it. This replaces the
 * heading + gradient-rule markup that was copy-pasted across nine files, so
 * the scale only has to change in one place.
 */
export default function SectionHeading({
  children,
  sub,
  id,
  level = 2,
  className = "",
}: SectionHeadingProps) {
  const Tag = level === 1 ? "h1" : "h2"
  const size =
    level === 1
      ? "text-[2.75rem] sm:text-6xl md:text-7xl lg:text-8xl"
      : "text-3xl sm:text-4xl md:text-5xl"

  return (
    <div className={`mb-8 md:mb-10 ${className}`}>
      <Tag id={id} className={`display ${size} text-ink`}>
        {children}
      </Tag>
      <div className="mt-3 h-px w-full bg-ink/15" />
      {sub && (
        <p className="mt-3 max-w-xl text-sm text-ink/55 uppercase tracking-wide">
          {sub}
        </p>
      )}
    </div>
  )
}
