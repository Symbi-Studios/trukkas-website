'use client'

import { MotionConfig } from 'framer-motion'
import Lenis from 'lenis'
import { usePathname } from 'next/navigation'
import { type ReactNode, useEffect } from 'react'

declare global {
  interface Window {
    __lenis?: Lenis
  }
}

/**
 * Inertial smooth scrolling (Lenis) for the whole site, including in-page anchor
 * links. Skipped entirely for prefers-reduced-motion, and framer-motion is told to
 * honour the same setting.
 */
function SmoothScroll({ children }: { children: ReactNode }) {
  const pathname = usePathname()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      anchors: { offset: -88 },
      autoRaf: true,
    })
    window.__lenis = lenis
    return () => {
      lenis.destroy()
      window.__lenis = undefined
    }
  }, [])

  // New page: start at the top (or at the hash target) without smoothing.
  useEffect(() => {
    const lenis = window.__lenis
    if (!lenis) return
    const target = window.location.hash ? document.querySelector(window.location.hash) : null
    if (target instanceof HTMLElement) lenis.scrollTo(target, { offset: -88, immediate: true })
    else lenis.scrollTo(0, { immediate: true })
  }, [pathname])

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}

export default SmoothScroll
