'use client'

import { AnimatePresence, motion } from 'framer-motion'
import {
  CheckSquare,
  CircleDollarSign,
  FileText,
  Globe2,
  Lock,
  Search,
  Truck,
  User,
  Users,
} from 'lucide-react'
import { type ComponentType, useMemo, useState } from 'react'
import GeneralNav from '../components/GeneralNav'
import PageTransition from '../components/PageTransition'
import SiteFooter from '../components/SiteFooter'
import { companySignupUrl } from '../lib/links'
import { imageSrc, type ImageAsset } from '../lib/assets'
import appStoreButton from '../assets/app-store-button-tight.png'
import orderPhoneImage from '../assets/iphone-order-details.png'
import playStoreButton from '../assets/play-store-button-tight.png'
import truckSunset from '../assets/truck-sunset.png'

type Audience = 'forwarders' | 'truckers'

type TimelineStep = {
  title: string
  description: string
  icon: ComponentType<{ size?: number; strokeWidth?: number }>
}

const timelineCopy: Record<Audience, TimelineStep[]> = {
  forwarders: [
    {
      title: 'Create your account',
      description:
        'Sign up in the Trukkas app and verify your identity with your NIN and BVN. Your wallet comes with its own bank account number, so you fund it by bank transfer.',
      icon: User,
    },
    {
      title: 'Tell us what you are moving',
      description:
        'Choose Port-to-Destination or Port-to-Port, enter your pickup and delivery points, and add your containers or bulk cargo and how many trucks you need. Your TDO date must be at least 24 hours away.',
      icon: Truck,
    },
    {
      title: 'Upload your documents for review',
      description:
        "Upload the TDO, Terminal Exit Note and Customs Gate Pass for each container. Our ops team reviews them before your job goes live. If one is rejected, you'll see why and can replace just that document.",
      icon: CheckSquare,
    },
    {
      title: 'Set your price and fund the job',
      description:
        'Trukkas recommends a fare for your route and cargo. Keep it or adjust it, see the full breakdown including the platform fee, and fund the job from your wallet. Your money is held in escrow from that moment.',
      icon: Lock,
    },
    {
      title: 'Compare offers and accept one',
      description:
        "Verified trucking companies and owner-drivers send offers showing their price, rating and completed jobs. One offer covers every truck the job needs. Accept the one you want, or raise your price if you'd like more interest.",
      icon: Search,
    },
    {
      title: 'Track every milestone in real time',
      description:
        'Follow your truck on a live map from pickup to delivery. Every stage is logged and timestamped. When the driver collects your cargo, the trucker receives 30% of the fare to cover the trip.',
      icon: Globe2,
    },
    {
      title: 'Unlock offloading',
      description:
        'When your cargo arrives you have 48 hours of free time. Get your unlock code in the app and share it with the driver to start offloading. If free time runs out first, demurrage is charged per day until offloading starts.',
      icon: FileText,
    },
    {
      title: 'Confirm the return. Job closed.',
      description:
        "The driver uploads proof of delivery and returns the empty container to the terminal. Confirm the return in the app and the remaining 70% is released to the trucker. If you don't respond in time, it's released automatically.",
      icon: CircleDollarSign,
    },
  ],
  truckers: [
    {
      title: 'Sign up as an owner-driver or a company',
      description:
        'Owner-drivers sign up in the Trukkas app with their NIN and BVN, driver\'s licence and proof of address. Trucking companies register on the web dashboard with their CAC certificate, TIN certificate and Goods-in-Transit insurance. Our team reviews every account.',
      icon: User,
    },
    {
      title: 'Add your trucks',
      description:
        'Add each truck with its plate number, year and vehicle type. Our team reviews every truck before it can be used on a job.',
      icon: Truck,
    },
    {
      title: 'Invite your drivers',
      description:
        'Companies send invite codes from the dashboard. Drivers download the app, verify their identity and licence, and enter your code to join your company.',
      icon: Users,
    },
    {
      title: 'Bid on jobs',
      description:
        'Before you bid, see the route, cargo, number of trucks, the Trukkas recommended fare and the allowed bid range. Accept the listed fare or bid within the range. One bid covers the whole job, and jobs that need more than one truck are open to companies.',
      icon: Search,
    },
    {
      title: 'Assign your drivers',
      description:
        'When your offer is accepted, assign a driver and truck to each container, and choose a lead driver on multi-truck jobs. You can do it all from your phone.',
      icon: Users,
    },
    {
      title: 'Pick up and receive 30%',
      description:
        'The driver checks the documents at the terminal and confirms pickup in the app. 30% of the fare lands in your wallet straight away to cover fuel and port costs.',
      icon: Lock,
    },
    {
      title: 'Deliver and return the container',
      description:
        'At delivery, the forwarder shares an unlock code to start offloading. The driver uploads proof of delivery, then returns the empty container to the terminal.',
      icon: FileText,
    },
    {
      title: 'Final payment to your wallet',
      description:
        'Once the forwarder confirms the return, or the confirmation window passes, the remaining 70% is credited to your wallet. Late deliveries can reduce it. Withdraw to your bank account whenever you are ready.',
      icon: CircleDollarSign,
    },
  ],
}

function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-trukkas-bg-alt pb-13 pt-25 md:min-h-[760px] md:pb-20 md:pt-[150px]">
      <div className="container-shell grid items-center gap-5 md:grid-cols-[1.18fr_0.82fr] md:gap-12">
        <motion.div
          className="relative z-10 max-w-[700px] pt-8 md:pt-0"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        >
          <span className="inline-flex items-center gap-1 rounded-full bg-[#e9fff0] px-2 py-1 text-[8px] font-bold text-success md:text-[11px]">
            <span className="size-1.5 rounded-full bg-success" />
            How it works
          </span>
          <h1 className="mt-5 max-w-[720px] text-[43px] font-bold leading-[0.94] tracking-[-0.02em] text-[#101010] md:mt-8 md:text-[74px] lg:text-[82px]">
            Every step.
            <br />
            Visible. Verified.
          </h1>
          <p className="mt-5 max-w-[560px] text-[13px] font-bold leading-5 text-[#151515] md:mt-8 md:text-[17px] md:leading-7">
            Trukkas isn&apos;t just a booking platform. It&apos;s an end-to-end freight
            execution system built to eliminate delays, disputes, and payment friction.
          </p>
        </motion.div>

        <motion.div
          className="relative mx-auto h-[330px] w-full max-w-[420px] overflow-hidden md:h-[590px] md:max-w-[470px]"
          initial={{ opacity: 0, y: 35, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.12, duration: 0.65, ease: 'easeOut' }}
        >
          <img
            src={imageSrc(orderPhoneImage)}
            alt="Trukkas app order details screen showing driver arrival progress"
            className="absolute left-1/2 top-0 w-[300px] -translate-x-1/2 md:w-[470px]"
          />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(180deg,rgb(238_239_234/0),#eeefea_82%)] md:h-48" />
        </motion.div>
      </div>
    </section>
  )
}

function AudienceTabs({
  audience,
  setAudience,
}: {
  audience: Audience
  setAudience: (audience: Audience) => void
}) {
  const options: Array<{ id: Audience; label: string }> = [
    { id: 'forwarders', label: 'For Freight Forwarders' },
    { id: 'truckers', label: 'For Truckers & Drivers' },
  ]

  return (
    <div id="for-truckers" className="flex justify-center bg-trukkas-bg-alt">
      <div className="inline-flex rounded-[5px] bg-white p-1 shadow-[0_1px_0_rgb(0_0_0/0.08)]">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            className={`h-8 rounded-[4px] px-3 text-[10px] font-bold transition md:h-9 md:px-4 md:text-[12px] ${
              audience === option.id
                ? 'bg-trukkas-blue text-white shadow-button'
                : 'text-[#111111] hover:text-trukkas-blue'
            }`}
            onClick={() => setAudience(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  )
}

function Timeline({ audience }: { audience: Audience }) {
  const steps = useMemo(() => timelineCopy[audience], [audience])

  return (
    <section className="bg-trukkas-bg-alt pb-22 pt-18 md:pb-36 md:pt-24">
      <div className="container-shell">
        <div className="relative mx-auto max-w-[1100px]">
          <span className="absolute left-7 top-5 h-[calc(100%-12px)] w-0.5 bg-trukkas-blue md:left-1/2 md:-translate-x-1/2" />

          <AnimatePresence mode="wait">
            <motion.div
              key={audience}
              className="grid gap-13 md:gap-20"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.26, ease: 'easeOut' }}
            >
              {steps.map((step, index) => {
                const Icon = step.icon
                const isLeft = index % 2 === 0

                return (
                  <motion.article
                    key={`${step.title}-${index}`}
                    className={`relative grid grid-cols-[56px_minmax(0,1fr)] gap-x-4 md:grid-cols-[1fr_72px_1fr] md:items-start md:gap-x-0 ${
                      isLeft ? '' : 'md:text-left'
                    }`}
                    initial={{ opacity: 0, y: 34 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.35, margin: '-80px 0px' }}
                    transition={{
                      duration: 0.55,
                      ease: 'easeOut',
                      delay: Math.min(index * 0.04, 0.18),
                    }}
                  >
                    <div className="relative z-10 col-start-1 row-start-1 grid size-11 place-items-center justify-self-center rounded-full border-[3px] border-trukkas-blue bg-trukkas-bg-alt text-trukkas-blue md:absolute md:left-1/2 md:top-0 md:size-[58px] md:-translate-x-1/2">
                      <Icon size={22} strokeWidth={2.25} />
                    </div>

                    <div
                      className={`col-start-2 min-w-0 ${
                        isLeft ? 'md:col-start-1 md:pr-20' : 'md:col-start-3 md:pl-20'
                      }`}
                    >
                      <p className="text-[11px] font-bold uppercase text-trukkas-blue md:text-[12px]">
                        Step {String(index + 1).padStart(2, '0')}
                      </p>
                      <h2 className="mt-3 max-w-[360px] text-[22px] font-bold leading-[1.12] tracking-[-0.01em] text-[#101010] md:text-[24px]">
                        {step.title}
                      </h2>
                      <p className="mt-4 max-w-[390px] text-[12px] font-medium leading-5 text-cool-700 md:text-[13px] md:leading-6">
                        {step.description}
                      </p>
                    </div>
                  </motion.article>
                )
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

function StoreBadge({
  href,
  image,
  label,
}: {
  href: string
  image: ImageAsset
  label: string
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className="focus-ring inline-flex h-12 w-[159px] items-center justify-center rounded-[6px] transition hover:-translate-y-0.5"
    >
      <img src={imageSrc(image)} alt={label} className="h-full w-full rounded-[6px]" />
    </a>
  )
}

function AppDownloadSection() {
  return (
    <section id="get-the-app" className="relative min-h-[470px] overflow-hidden bg-trukkas-dark-blue md:min-h-[610px]">
      <img
        src={imageSrc(truckSunset)}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(0_0_54/0.16),rgb(0_0_54/0.35))]" />
      <div className="container-shell relative z-10 flex min-h-[470px] flex-col items-center justify-center px-2 py-18 text-center text-white md:min-h-[610px]">
        <span className="rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-trukkas-blue">
          Get the app
        </span>
        <h2 className="mt-6 max-w-[620px] text-[39px] font-bold leading-[1.02] tracking-[-0.02em] md:text-[58px]">
          The freight marketplace in your pocket.
        </h2>
        <p className="mt-5 max-w-[580px] text-[13px] font-medium leading-6 text-white/90 md:text-[15px]">
          Forwarders post and track jobs, and drivers run every trip, from one
          app on iOS and Android. Trucking companies manage their fleet{' '}
          <a href={companySignupUrl} className="underline underline-offset-2 hover:opacity-80">on the web</a>.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <StoreBadge href="#contact" image={appStoreButton} label="Download on the App Store" />
          <StoreBadge href="#contact" image={playStoreButton} label="Download on the Play Store" />
        </div>
      </div>
    </section>
  )
}

function HowItWorksScreen() {
  const [audience, setAudience] = useState<Audience>('forwarders')

  return (
    <PageTransition>
      <div className="min-h-screen bg-trukkas-bg-alt">
        <GeneralNav activeHref="/how-it-works" />
        <HeroSection />
        <AudienceTabs audience={audience} setAudience={setAudience} />
        <Timeline audience={audience} />
        <AppDownloadSection />
        <SiteFooter />
      </div>
    </PageTransition>
  )
}

export default HowItWorksScreen
