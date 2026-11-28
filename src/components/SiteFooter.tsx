'use client'

import { motion, useReducedMotion, useTransform } from 'framer-motion'
import { ArrowRight, ArrowUp, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { useRef } from 'react'
import logoFooter from '../assets/trukkas-logo-footer.png'
import { imageSrc } from '../lib/assets'
import { companyLoginUrl, companySignupUrl } from '../lib/links'
import { Reveal, WordReveal } from './motion/Reveal'
import { untilBottomAligned, useViewportProgress } from './motion/useViewportProgress'

type FooterLink = { label: string; href: string; external?: boolean }

const columns: Array<{ title: string; links: FooterLink[] }> = [
  {
    title: 'Platform',
    links: [
      { label: 'How it works', href: '/how-it-works' },
      { label: 'For truckers', href: '/for-truckers' },
      { label: 'Safety & trust', href: '/safety-and-trust' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Trucking companies',
    links: [
      { label: 'Register your company', href: companySignupUrl, external: true },
      { label: 'Company login', href: companyLoginUrl, external: true },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy policy', href: '/privacy-policy' },
      { label: 'Terms of use', href: '/terms-of-use' },
      { label: 'Driver policy', href: '/driver-policy' },
      { label: 'Forwarder policy', href: '/freight-forwarder-policy' },
    ],
  },
  {
    title: 'Contact',
    links: [
      { label: 'hello@trukkas.com', href: 'mailto:hello@trukkas.com' },
      { label: 'support@trukkas.com', href: 'mailto:support@trukkas.com' },
    ],
  },
]

const linkClass =
  'focus-ring inline-flex items-center gap-1 rounded-[4px] text-[15px] text-white/80 transition-colors duration-300 hover:text-white'

function FooterAnchor({ link }: { link: FooterLink }) {
  if (link.external) {
    return (
      <a href={link.href} className={linkClass}>
        {link.label}
        <ArrowUpRight size={14} className="text-white/40" />
      </a>
    )
  }
  if (link.href.startsWith('mailto:')) {
    return (
      <a href={link.href} className={linkClass}>
        {link.label}
      </a>
    )
  }
  return (
    <Link href={link.href} className={linkClass}>
      {link.label}
    </Link>
  )
}

function SiteFooter() {
  const footerRef = useRef<HTMLElement>(null)
  const progress = useViewportProgress(footerRef, untilBottomAligned)
  const wordmarkY = useTransform(progress, [0.4, 1], ['35%', '0%'])
  const still = useReducedMotion()

  const backToTop = () => {
    if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.6 })
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer ref={footerRef} id="contact" className="overflow-hidden bg-[#000036] text-white">
      <div className="container-shell max-md:w-full max-md:border-x-0 border-x border-white/10 px-6 pt-20 md:px-12 md:pt-32">
        <div className="grid gap-10 pb-16 md:grid-cols-[1.4fr_1fr] md:items-end md:gap-16 md:pb-24">
          <WordReveal
            text={'Move your next\ncontainer with Trukkas.'}
            className="text-[40px] font-bold leading-[1.02] tracking-[-0.035em] md:text-[64px]"
          />
          <Reveal delay={0.1}>
            <p className="max-w-[400px] text-[16px] leading-7 text-white/65">
              Forwarders post and track jobs in the app. Trucking companies bid and dispatch from the web dashboard.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="/#get-the-app"
                className="focus-ring group inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[15px] font-bold text-[#000036] transition-colors duration-300 hover:bg-[#dfe7ff]"
              >
                Get the App
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" />
              </a>
              <a
                href={companySignupUrl}
                className="focus-ring inline-flex h-12 items-center gap-2 rounded-full px-6 text-[15px] font-bold text-white ring-1 ring-white/20 transition duration-300 ring-inset hover:ring-white/50"
              >
                Register your company
              </a>
            </div>
          </Reveal>
        </div>

        <div className="grid gap-12 border-t border-white/10 py-16 sm:grid-cols-2 md:grid-cols-[1.4fr_repeat(4,1fr)] md:gap-10 md:py-20">
          <div>
            <img src={imageSrc(logoFooter)} alt="Trukkas" className="h-11 w-auto" />
            <p className="mt-6 max-w-[280px] text-[15px] leading-6 text-white/55">
              The freight marketplace connecting forwarders with verified truckers across Nigeria.
            </p>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="text-[14px] text-white/45">{column.title}</h3>
              <ul className="mt-5 grid gap-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <FooterAnchor link={link} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 py-8 text-[14px] text-white/45 md:flex-row md:items-center md:gap-8">
          <p>&copy; 2026 Trukkas Global Logistics and Supply Ltd.</p>
          <p className="md:mr-auto">11B Pelewura Way, Airways Bus Stop, Apapa, Lagos</p>
          <button
            type="button"
            onClick={backToTop}
            className="focus-ring group inline-flex w-fit items-center gap-1.5 rounded-[4px] text-white/70 transition-colors hover:text-white"
          >
            Back to top
            <ArrowUp size={15} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>

      <div aria-hidden="true" className="select-none overflow-hidden px-[2vw] pb-[2.5vw] pt-[1vw]">
        <motion.div style={{ y: still ? 0 : wordmarkY }} className="relative text-center">
          {/* Glass: faint translucent fill with a fine lit edge... */}
          <p
            className="text-[24.5vw] font-black leading-[0.86] tracking-[-0.055em]"
            style={{
              color: 'rgb(255 255 255 / 0.045)',
              WebkitTextStroke: '1px rgb(255 255 255 / 0.2)',
              textShadow: '0 -1px 0 rgb(255 255 255 / 0.06)',
            }}
          >
            trukkas
          </p>
          {/* ...and a soft highlight that sweeps across it like light on glass. */}
          <p
            className="glass-sheen absolute inset-0 text-[24.5vw] font-black leading-[0.86] tracking-[-0.055em]"
            style={{
              color: 'transparent',
              backgroundImage:
                'linear-gradient(180deg, rgb(255 255 255 / 0.16) 0%, rgb(255 255 255 / 0.02) 55%), linear-gradient(105deg, transparent 38%, rgb(255 255 255 / 0.22) 50%, transparent 62%)',
              backgroundSize: '100% 100%, 260% 100%',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
            }}
          >
            trukkas
          </p>
        </motion.div>
      </div>
    </footer>
  )
}

export default SiteFooter
