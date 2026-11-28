'use client'

import { motion, useReducedMotion, useTransform, type HTMLMotionProps } from 'framer-motion'
import { throughViewport, useViewportProgress } from './useViewportProgress'
import { type ElementType, type ReactNode, useRef } from 'react'

export const easeOutExpo = [0.16, 1, 0.3, 1] as const

type RevealProps = HTMLMotionProps<'div'> & {
  children: ReactNode
  delay?: number
  /** Distance travelled in px. */
  y?: number
  blur?: boolean
  once?: boolean
}

/** Fades, lifts and un-blurs its content as it scrolls into view. */
export function Reveal({ children, delay = 0, y = 28, blur = true, once = true, ...rest }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: blur ? 'blur(8px)' : 'blur(0px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.9, ease: easeOutExpo, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

type WordRevealProps = {
  text: string
  as?: ElementType
  className?: string
  delay?: number
  /** Animate on mount instead of when scrolled into view (for heroes). */
  immediate?: boolean
  stagger?: number
}

/**
 * Headline whose words rise out of a mask one after another. Line breaks in `text`
 * ("\n") are kept. Screen readers get the plain text.
 */
export function WordReveal({ text, as: Tag = 'h2', className = '', delay = 0, immediate = false, stagger = 0.06 }: WordRevealProps) {
  const lines = text.split('\n')
  let index = 0
  const trigger = immediate
    ? { animate: 'shown' as const }
    : { whileInView: 'shown' as const, viewport: { once: true, margin: '0px 0px -10% 0px' } }

  return (
    <Tag className={className} aria-label={text.replace(/\n/g, ' ')}>
      <motion.span className="block" initial="hidden" {...trigger} aria-hidden="true">
        {lines.map((line, lineIndex) => (
          <span key={lineIndex} className="block">
            {line.split(' ').map((word, wordIndex) => {
              const i = index++
              return (
                <span
                  key={wordIndex}
                  // Room above and below so heavy ascenders/descenders aren't clipped by the mask;
                  // the negative margins cancel it out so line spacing is unchanged.
                  className="-mb-[0.22em] -mt-[0.14em] inline-block overflow-hidden pb-[0.22em] pt-[0.14em] align-bottom"
                >
                  <motion.span
                    className="inline-block will-change-transform"
                    variants={{
                      hidden: { y: '120%', rotate: 3 },
                      shown: { y: '0%', rotate: 0, transition: { duration: 0.95, ease: easeOutExpo, delay: delay + i * stagger } },
                    }}
                  >
                    {word}
                  </motion.span>
                  {wordIndex < line.split(' ').length - 1 && ' '}
                </span>
              )
            })}
          </span>
        ))}
      </motion.span>
    </Tag>
  )
}

type ParallaxProps = {
  children: ReactNode
  className?: string
  /** Max travel in px each way while the element crosses the viewport. */
  distance?: number
  /** Scale from (entering) to 1 (centred). */
  zoom?: number
}

/** Moves (and optionally zooms) its content slower than the page as it scrolls past. */
export function Parallax({ children, className = '', distance = 40, zoom = 1 }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null)
  const progress = useViewportProgress(ref, throughViewport)
  const y = useTransform(progress, [0, 1], [distance, -distance])
  const scale = useTransform(progress, [0, 0.5, 1], [zoom, 1, 1])
  const reduceMotion = useReducedMotion()
  return (
    <div ref={ref} className={className}>
      <motion.div className="h-full w-full will-change-transform" style={reduceMotion ? undefined : { y, scale }}>
        {children}
      </motion.div>
    </div>
  )
}
