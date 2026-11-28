import type { ReactNode } from 'react'
import { Reveal, WordReveal } from '../motion/Reveal'
import SkyBackground from '../motion/SkyBackground'

/**
 * Mintlify-style page frame: every section sits in one centred column bounded by
 * hairline rails, with a full-width hairline between sections.
 */
export function Section({
  id,
  children,
  className = '',
  innerClassName = '',
  divider = true,
}: {
  id?: string
  children: ReactNode
  className?: string
  innerClassName?: string
  /** Hairline above the section. */
  divider?: boolean
}) {
  return (
    <section id={id} className={`${divider ? 'border-t border-line' : ''} ${className}`}>
      <div className={`container-shell max-md:w-full max-md:border-x-0 relative border-x border-line ${innerClassName}`}>{children}</div>
    </section>
  )
}

/** Left-aligned two-tone heading (strong lead, muted continuation) with an accent tick on the rail. */
export function SectionHeader({
  lead,
  rest,
  description,
  action,
}: {
  lead: string
  rest?: string
  description?: string
  action?: ReactNode
}) {
  return (
    <div className="grid gap-8 px-6 pb-12 pt-20 md:grid-cols-[1fr_auto] md:items-end md:px-12 md:pb-16 md:pt-28">
      <Reveal className="relative">
        <span aria-hidden="true" className="absolute -left-[49px] top-[0.3em] hidden h-[1.05em] w-0.5 bg-trukkas-blue text-[46px] md:block" />
        <h2 className="text-balance max-w-[780px] text-[34px] font-bold leading-[1.08] tracking-[-0.03em] text-ink md:text-[46px]">
          {lead}
          {rest && <span className="text-muted"> {rest}</span>}
        </h2>
        {description && <p className="mt-5 max-w-[560px] text-[16px] leading-7 text-muted md:text-[17px]">{description}</p>}
      </Reveal>
      {action && <Reveal delay={0.1}>{action}</Reveal>}
    </div>
  )
}

/** Bordered surface card used in bento grids. */
export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`overflow-hidden rounded-[18px] border border-line bg-surface ${className}`}>{children}</div>
}

export function ButtonLink({
  href,
  children,
  variant = 'primary',
  external,
}: {
  href: string
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'dark'
  external?: boolean
}) {
  const styles = {
    primary: 'bg-trukkas-blue text-white hover:bg-[#0136c4]',
    dark: 'bg-ink text-white hover:bg-[#1b2246]',
    secondary: 'bg-white text-ink ring-1 ring-inset ring-line hover:ring-[#cfd3dc]',
  }[variant]
  return (
    <a
      href={href}
      {...(external ? { rel: 'noopener' } : {})}
      className={`focus-ring group inline-flex h-11 items-center gap-2 rounded-[10px] px-5 text-[14px] font-bold transition-colors duration-300 ${styles}`}
    >
      {children}
    </a>
  )
}

/**
 * Full-bleed sky hero for inner pages: left-aligned Anton headline over the
 * cloud shader, fading into the white page.
 */
export function PageHero({
  eyebrow,
  title,
  description,
  children,
  visual,
}: {
  eyebrow: string
  title: string
  description: string
  children?: ReactNode
  visual?: ReactNode
}) {
  return (
    <section className="relative overflow-hidden">
      <SkyBackground fadeTo="#ffffff" />
      <div className="container-shell relative grid min-h-[620px] items-end gap-12 pb-20 pt-36 md:min-h-[720px] md:grid-cols-[1.15fr_0.85fr] md:pb-24 md:pt-44">
        <div className="max-w-[760px]">
          <Reveal y={12} blur={false}>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3.5 py-1.5 text-[13px] font-medium text-ink backdrop-blur-md">
              <span className="size-1.5 rounded-full bg-trukkas-blue" />
              {eyebrow}
            </span>
          </Reveal>
          <WordReveal
            as="h1"
            immediate
            delay={0.1}
            text={title}
            className="mt-6 font-display text-[56px] uppercase leading-[0.92] text-ink sm:text-[72px] md:text-[96px] lg:text-[112px]"
          />
          <Reveal delay={0.35} y={14}>
            <p className="mt-6 max-w-[540px] text-[17px] leading-7 text-ink/75 md:text-[19px] md:leading-8">{description}</p>
            {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
          </Reveal>
        </div>
        {visual && <div className="relative hidden md:block">{visual}</div>}
      </div>
    </section>
  )
}
