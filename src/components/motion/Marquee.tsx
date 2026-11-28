import type { ReactNode } from 'react'

type MarqueeProps = {
  children: ReactNode
  className?: string
  /** Seconds for one full loop. */
  duration?: number
  reverse?: boolean
}

/**
 * Seamless infinite marquee. The content is rendered twice and the track slides by
 * exactly half its width. Pauses on hover and stops for prefers-reduced-motion.
 */
function Marquee({ children, className = '', duration = 40, reverse = false }: MarqueeProps) {
  return (
    <div
      className={`marquee group relative flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] ${className}`}
    >
      <div
        className="marquee-track flex w-max shrink-0 group-hover:[animation-play-state:paused]"
        style={{ animationDuration: `${duration}s`, animationDirection: reverse ? 'reverse' : 'normal' }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  )
}

export default Marquee
