'use client'

import { type MotionValue, useMotionValue } from 'framer-motion'
import { type RefObject, useEffect } from 'react'

type ProgressFn = (rect: DOMRect, viewportHeight: number) => number

/** Element enters at the bottom (0) and leaves at the top (1). */
export const throughViewport: ProgressFn = (rect, vh) => (vh - rect.top) / (vh + rect.height)

/** Element top at the viewport top (0) until its bottom reaches the viewport top (1). */
export const leavingTop: ProgressFn = (rect) => -rect.top / rect.height

/** Element top reaches the bottom of the viewport (0) until its bottom reaches the bottom (1). */
export const untilBottomAligned: ProgressFn = (rect, vh) => (vh - rect.top) / rect.height

/** Element top crosses `line` of the viewport (0) until its bottom crosses it (1). */
export const acrossLine =
  (line: number): ProgressFn =>
  (rect, vh) =>
    (vh * line - rect.top) / rect.height

/**
 * Scroll progress (0 to 1) of an element through the viewport, read from its
 * bounding box once per animation frame while scrolling.
 */
export function useViewportProgress(ref: RefObject<HTMLElement | null>, progress: ProgressFn): MotionValue<number> {
  const value = useMotionValue(0)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const el = ref.current
      if (!el) return
      const next = progress(el.getBoundingClientRect(), window.innerHeight)
      value.set(Math.min(1, Math.max(0, next)))
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    const observer = new ResizeObserver(schedule)
    if (ref.current) observer.observe(ref.current)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      observer.disconnect()
    }
  }, [ref, progress, value])

  return value
}
