'use client'

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { ArrowRight, Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import logoBlue from '../assets/trukkas-logo-blue.png'
import { imageSrc } from '../lib/assets'
import { companyLoginUrl } from '../lib/links'
import { easeOutExpo } from './motion/Reveal'

const items = [
  { label: 'How it works', href: '/how-it-works' },
  { label: 'For truckers', href: '/for-truckers' },
  { label: 'Safety & trust', href: '/safety-and-trust' },
  { label: 'Contact', href: '/contact' },
]

/** Full-width sticky header: transparent over the hero, white with a hairline once scrolled. */
function SiteHeader() {
  const pathname = usePathname()
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [appHref, setAppHref] = useState('/#get-the-app')

  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 12))

  useEffect(() => {
    setMenuOpen(false)
    setAppHref(document.getElementById('get-the-app') ? '#get-the-app' : '/#get-the-app')
  }, [pathname])

  useEffect(() => {
    const lenis = window.__lenis
    if (menuOpen) lenis?.stop()
    else lenis?.start()
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
          scrolled || menuOpen ? 'border-line bg-white/85 backdrop-blur-xl' : 'border-transparent bg-transparent'
        }`}
      >
        <div className="container-shell grid h-16 grid-cols-[1fr_auto] items-center md:grid-cols-[1fr_auto_1fr]">
          <Link href="/" className="focus-ring w-fit rounded-[6px]" aria-label="Trukkas home">
            <img src={imageSrc(logoBlue)} alt="Trukkas" className="h-[22px] w-auto" />
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {items.map((item) => {
              const active = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`focus-ring rounded-[8px] px-3.5 py-2 text-[14px] transition-colors duration-200 ${
                    active ? 'text-ink' : 'text-ink/60 hover:text-ink'
                  }`}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center justify-end gap-2">
            <a
              href={companyLoginUrl}
              className="focus-ring hidden h-9 items-center rounded-[8px] px-3.5 text-[14px] text-ink/70 ring-1 ring-inset ring-ink/10 transition hover:text-ink hover:ring-ink/20 lg:inline-flex"
            >
              Company login
            </a>
            <a
              href={appHref}
              className="focus-ring hidden h-9 items-center gap-1.5 rounded-[8px] bg-ink px-3.5 text-[14px] font-bold text-white transition-colors hover:bg-[#1b2246] md:inline-flex"
            >
              Get the App <ArrowRight size={14} />
            </a>
            <button
              type="button"
              className="focus-ring grid size-10 place-items-center rounded-[8px] text-ink md:hidden"
              aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col bg-white px-5 pb-8 md:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: easeOutExpo }}
            data-lenis-prevent
          >
            <nav className="grid">
              {[{ label: 'Home', href: '/' }, ...items].map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + index * 0.04, duration: 0.5, ease: easeOutExpo }}
                >
                  <Link
                    href={item.href}
                    className={`flex items-center justify-between border-b border-line py-4 text-[22px] font-bold tracking-[-0.02em] ${
                      pathname === item.href ? 'text-trukkas-blue' : 'text-ink'
                    }`}
                  >
                    {item.label}
                    <ArrowRight size={18} className="text-ink/30" />
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="mt-auto grid gap-3">
              <a
                href={appHref}
                onClick={() => setMenuOpen(false)}
                className="focus-ring inline-flex h-12 items-center justify-center gap-2 rounded-[10px] bg-ink text-[15px] font-bold text-white"
              >
                Get the App <ArrowRight size={16} />
              </a>
              <a
                href={companyLoginUrl}
                className="focus-ring inline-flex h-12 items-center justify-center rounded-[10px] text-[15px] font-bold text-ink ring-1 ring-inset ring-line"
              >
                Company login
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default SiteHeader
