'use client'

import { motion, useReducedMotion, useTransform } from 'framer-motion'
import {
  ArrowRight,
  BadgeCheck,
  Clock3,
  FileCheck2,
  Lock,
  MapPin,
  ShieldCheck,
  Truck,
  Wallet,
} from 'lucide-react'
import { useRef } from 'react'
import activeJobCardImage from '../assets/hero-active-job-card.png'
import paymentTimelineCardImage from '../assets/hero-payment-timeline-card.png'
import phoneImage from '../assets/app-home-phone.png'
import stepBidCard from '../assets/step-bid-card.png'
import stepDocumentsCard from '../assets/step-documents-card.png'
import stepTrackingCard from '../assets/step-tracking-card.png'
import truckField from '../assets/truck-field.png'
import truckSunset from '../assets/truck-sunset.png'
import GetTheApp from '../components/GetTheApp'
import { ButtonLink, Card, Section, SectionHeader } from '../components/layout/Frame'
import Marquee from '../components/motion/Marquee'
import { easeOutExpo, Parallax, Reveal, WordReveal } from '../components/motion/Reveal'
import SkyBackground from '../components/motion/SkyBackground'
import { leavingTop, useViewportProgress } from '../components/motion/useViewportProgress'
import PageTransition from '../components/PageTransition'
import SiteFooter from '../components/SiteFooter'
import { imageSrc } from '../lib/assets'

const tickerItems = [
  { icon: ShieldCheck, label: 'Escrow-backed on every job' },
  { icon: FileCheck2, label: 'Documents reviewed before dispatch' },
  { icon: MapPin, label: 'Live trip tracking' },
  { icon: Wallet, label: 'Truckers paid 20/50/30' },
  { icon: BadgeCheck, label: 'Verified truckers and drivers' },
  { icon: Truck, label: 'Multi-truck jobs, one bid' },
  { icon: Clock3, label: 'Fixed daily demurrage, none at pickup' },
]

const steps = [
  {
    title: 'Submit your job',
    description:
      'Add pickup, destination and cargo, then upload the TDO, Terminal Exit Note, Customs Gate Pass and Delivery Order for each container. Our ops team reviews every document before your job goes live.',
    image: stepDocumentsCard,
  },
  {
    title: 'Set your price, pick your trucker',
    description:
      'Start from the Trukkas recommended fare. Posting is free. Verified truckers send offers with their price and rating, and your money goes into escrow when you accept one.',
    image: stepBidCard,
  },
  {
    title: 'Track it, confirm it, done',
    description:
      'Follow your cargo live. The trucker is paid 20% when the trip starts and 50% at pickup. Share your unlock code at delivery, and the last 30% is paid when the container is returned.',
    image: stepTrackingCard,
  },
]

const facts = [
  { value: 'Free', label: 'to post a job. Nothing goes into escrow until you accept a bid', icon: Lock },
  { value: '4', label: 'documents checked for every container before the job goes live', icon: FileCheck2 },
  { value: '20%', label: 'paid to the trucker when the trip starts, 50% at pickup, 30% at return', icon: Wallet },
  { value: 'Fixed', label: 'daily demurrage rate, and no demurrage at pickup', icon: Clock3 },
]

const audiences = [
  {
    label: 'For freight forwarders',
    title: 'You set the job. We handle the rest.',
    body: 'Post a job for free in minutes and set your price from our recommended fare. Your money goes into escrow when you accept a bid and is paid out as the trip moves.',
    href: '/how-it-works',
    button: 'See how it works',
    image: truckSunset,
  },
  {
    label: 'For truckers',
    title: 'Earn more. Keep more.',
    body: 'Bid on jobs that fit your fleet with the fare shown upfront. Get 20% when the trip starts, 50% at pickup and 30% when the container is returned.',
    href: '/for-truckers',
    button: 'For truckers',
    image: truckField,
  },
]

function HeroSection() {
  const heroRef = useRef<HTMLElement>(null)
  const progress = useViewportProgress(heroRef, leavingTop)
  const phoneY = useTransform(progress, [0, 1], [0, -90])
  const leftCardY = useTransform(progress, [0, 1], [0, -180])
  const rightCardY = useTransform(progress, [0, 1], [0, -120])
  const still = useReducedMotion()

  return (
    <section ref={heroRef} className="relative overflow-hidden">
      <SkyBackground cloudiness={0.6} />

      <div className="container-shell relative grid min-h-[840px] gap-10 pt-32 md:h-[100svh] md:max-h-[1000px] md:min-h-[820px] md:grid-cols-[1.2fr_0.8fr] md:pt-0">
        <div className="relative z-20 flex flex-col justify-center md:pb-10 md:pt-16">
          <Reveal y={12} blur={false}>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3.5 py-1.5 text-[13px] font-medium text-ink backdrop-blur-md">
              <span className="size-1.5 rounded-full bg-success" />
              Now operating in Lagos
            </span>
          </Reveal>
          <WordReveal
            as="h1"
            immediate
            delay={0.1}
            stagger={0.08}
            text={'Move goods.\nFaster. Smarter.'}
            className="mt-6 font-display text-[60px] uppercase leading-[0.92] text-ink sm:text-[80px] md:text-[84px] lg:text-[104px] xl:text-[116px]"
          />
          <Reveal delay={0.4} y={14}>
            <p className="mt-6 max-w-[480px] text-[17px] leading-7 text-ink/75 md:text-[19px] md:leading-8">
              Post a job in minutes, get offers from verified truckers, and follow every step from document approval
              to delivery.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="#get-the-app">
                Get the App
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" />
              </ButtonLink>
              <ButtonLink href="#how-it-works" variant="secondary">
                How it works
              </ButtonLink>
            </div>
          </Reveal>
        </div>

        <div className="relative z-10 h-[460px] md:h-auto">
          <div className="absolute bottom-[-150px] left-1/2 w-[300px] -translate-x-1/2 sm:w-[340px] md:bottom-[-120px] md:w-[320px] lg:w-[400px] xl:w-[440px]">
            <motion.div style={still ? undefined : { y: phoneY }}>
              <motion.img
                src={imageSrc(phoneImage)}
                alt="Trukkas forwarder app home screen with wallet balance and an active job in transit"
                className="w-full"
                initial={{ opacity: 0, y: 120 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 1.3, ease: easeOutExpo }}
              />
            </motion.div>
          </div>
          <motion.div
            style={still ? undefined : { y: leftCardY }}
            className="absolute bottom-[60px] left-[-12px] w-[200px] sm:w-[240px] md:bottom-[150px] md:left-[-30px] md:w-[230px] lg:left-[-50px] lg:w-[300px]"
          >
            <motion.img
              src={imageSrc(activeJobCardImage)}
              alt=""
              className="animate-float w-full drop-shadow-xl"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7, duration: 1.2, ease: easeOutExpo }}
            />
          </motion.div>
          <motion.div
            style={still ? undefined : { y: rightCardY }}
            className="absolute right-[-12px] top-[30px] w-[210px] sm:w-[250px] md:right-[-20px] md:top-[200px] md:w-[250px] lg:right-[-40px] lg:w-[320px]"
          >
            <motion.img
              src={imageSrc(paymentTimelineCardImage)}
              alt=""
              className="animate-float w-full drop-shadow-xl [animation-delay:-3s]"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.85, duration: 1.2, ease: easeOutExpo }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function Ticker() {
  return (
    <div className="relative z-20 border-b border-line bg-white">
      <div className="container-shell max-md:w-full max-md:border-x-0 flex items-center border-x border-line">
        <p className="hidden shrink-0 border-r border-line px-6 py-5 text-[14px] font-bold text-ink md:block md:px-8">
          Built for Lagos freight
        </p>
        <Marquee duration={50} className="py-5">
          {tickerItems.map(({ icon: Icon, label }) => (
            <span key={label} className="flex items-center gap-2 px-6 text-[14px] text-muted md:px-8">
              <Icon size={16} className="text-trukkas-blue" />
              {label}
            </span>
          ))}
        </Marquee>
      </div>
    </div>
  )
}

function HowItWorksSection() {
  return (
    <Section id="how-it-works" divider={false}>
      <SectionHeader
        lead="From request to delivery."
        rest="Every step is reviewed, escrowed and tracked."
        action={
          <ButtonLink href="/how-it-works" variant="secondary">
            See the full flow <ArrowRight size={16} />
          </ButtonLink>
        }
      />
      <div className="grid gap-4 px-6 pb-20 md:grid-cols-3 md:px-12 md:pb-28">
        {steps.map((step, index) => (
          <Reveal key={step.title} delay={index * 0.08}>
            <Card className="flex h-full flex-col">
              <div className="grid aspect-[4/3] place-items-center p-5">
                <img src={imageSrc(step.image)} alt="" className="max-h-full w-full object-contain" />
              </div>
              <div className="border-t border-line bg-white p-6 md:p-7">
                <p className="text-[13px] font-bold text-trukkas-blue">Step {index + 1}</p>
                <h3 className="mt-2 text-[20px] font-bold tracking-[-0.02em] text-ink">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-6 text-muted">{step.description}</p>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

function FactsSection() {
  return (
    <Section>
      <div className="grid grid-cols-2 md:grid-cols-4 md:divide-x md:divide-line">
        {facts.map(({ value, label, icon: Icon }, index) => (
          <Reveal
            key={value}
            delay={index * 0.06}
            className={`px-6 py-9 md:px-10 md:py-14 ${index % 2 === 1 ? 'border-l border-line md:border-l-0' : ''} ${
              index > 1 ? 'border-t border-line md:border-t-0' : ''
            }`}
          >
            <Icon size={20} className="text-trukkas-blue" />
            <p className="mt-6 font-display text-[44px] uppercase leading-none text-ink md:mt-8 md:text-[64px]">{value}</p>
            <p className="mt-3 max-w-[220px] text-[14px] leading-5 text-muted md:text-[15px] md:leading-6">{label}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

function AudienceSection() {
  return (
    <Section id="for-truckers">
      <SectionHeader lead="Built for both sides of the load." rest="Forwarders set the job. Truckers move it." />
      <div className="grid gap-4 px-6 pb-20 md:grid-cols-2 md:px-12 md:pb-28">
        {audiences.map((panel, index) => (
          <Reveal key={panel.title} delay={index * 0.08}>
            <article className="relative flex min-h-[520px] overflow-hidden rounded-[18px] md:min-h-[560px]">
              <Parallax className="absolute inset-0" distance={30} zoom={1.1}>
                <img src={imageSrc(panel.image)} alt="" className="h-full w-full object-cover" />
              </Parallax>
              <div className="absolute inset-x-0 bottom-0 h-3/4 bg-[linear-gradient(180deg,rgb(10_15_41/0),rgb(10_15_41/0.82))]" />
              <div className="relative mt-auto p-7 text-white md:p-10">
                <p className="text-[14px] text-white/75">{panel.label}</p>
                <h3 className="mt-2 max-w-[420px] text-[30px] font-bold leading-[1.1] tracking-[-0.025em] md:text-[36px]">
                  {panel.title}
                </h3>
                <p className="mt-3 max-w-[440px] text-[15px] leading-6 text-white/80">{panel.body}</p>
                <a
                  href={panel.href}
                  className="focus-ring group mt-6 inline-flex h-11 items-center gap-2 rounded-[10px] bg-white px-5 text-[14px] font-bold text-ink transition-colors hover:bg-[#e8ecff]"
                >
                  {panel.button}
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" />
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

function HomeScreen() {
  return (
    <PageTransition>
      <HeroSection />
      <Ticker />
      <HowItWorksSection />
      <FactsSection />
      <AudienceSection />
      <GetTheApp />
      <SiteFooter />
    </PageTransition>
  )
}

export default HomeScreen
