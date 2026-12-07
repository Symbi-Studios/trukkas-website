'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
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
import { type ComponentType, useMemo, useRef, useState } from 'react'
import tripPhone from '../assets/app-trip-phone.png'
import GetTheApp from '../components/GetTheApp'
import { ButtonLink, PageHero, Section, SectionHeader } from '../components/layout/Frame'
import { easeOutExpo } from '../components/motion/Reveal'
import { acrossLine, useViewportProgress } from '../components/motion/useViewportProgress'
import PageTransition from '../components/PageTransition'
import SiteFooter from '../components/SiteFooter'
import { imageSrc } from '../lib/assets'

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
        "Upload the TDO, Terminal Exit Note, Customs Gate Pass and Delivery Order for each container. Our ops team reviews them before your job goes live. If one is rejected, you'll see why and can replace just that document.",
      icon: CheckSquare,
    },
    {
      title: 'Set your price',
      description:
        'Trukkas recommends a fare for your route and cargo. Keep it or adjust it and see the full price per truck, including the 10% service fee and VAT. Posting is free. We just check your wallet has enough.',
      icon: Lock,
    },
    {
      title: 'Compare offers and accept one',
      description:
        "Verified trucking companies and owner-drivers send offers showing their price, rating and completed jobs. One offer covers every truck the job needs. Accept the one you want and the price for those trucks goes from your wallet into escrow. Or raise your price if you'd like more interest.",
      icon: Search,
    },
    {
      title: 'Track every milestone in real time',
      description:
        'Follow your truck on a live map from pickup to delivery. Every stage is logged and timestamped. The trucker is paid 20% when the trip starts and 50% when your container is picked up.',
      icon: Globe2,
    },
    {
      title: 'Unlock offloading',
      description:
        'When your cargo arrives, get your unlock code in the app and share it with the driver to start offloading. A timer runs on the unlock code screen. If you are late, demurrage is charged at a fixed daily rate and paid before the code is given.',
      icon: FileText,
    },
    {
      title: 'Confirm the return. Job closed.',
      description:
        "The driver uploads proof of delivery and returns the empty container to the terminal. Confirm the return proof (the EIR, or an indemnity letter if the shipping line releases the container for an export) and the last 30% is paid to the trucker. If you don't respond in 12 hours, it's confirmed automatically.",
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
      title: 'Start the trip and pick up',
      description:
        'You get 20% when the driver starts the trip. The driver checks the documents at the terminal and confirms pickup in the app, and another 50% lands in your wallet to cover fuel and port costs.',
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
        'Once the forwarder confirms the return proof, or 12 hours pass, the last 30% is credited to your wallet. Trukkas keeps 10% of each payment, and late deliveries can reduce the last one. Withdraw to your bank account whenever you are ready.',
      icon: CircleDollarSign,
    },
  ],
}

function AudienceTabs({ audience, setAudience }: { audience: Audience; setAudience: (audience: Audience) => void }) {
  const options: Array<{ id: Audience; label: string }> = [
    { id: 'forwarders', label: 'Freight forwarders' },
    { id: 'truckers', label: 'Truckers and drivers' },
  ]
  return (
    <div className="inline-flex rounded-[10px] bg-surface p-1 ring-1 ring-inset ring-line" role="tablist">
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          role="tab"
          aria-selected={audience === option.id}
          className={`relative h-9 rounded-[8px] px-4 text-[14px] font-bold transition-colors ${
            audience === option.id ? 'text-ink' : 'text-muted hover:text-ink'
          }`}
          onClick={() => setAudience(option.id)}
        >
          {audience === option.id && (
            <motion.span
              layoutId="audience-tab"
              className="absolute inset-0 rounded-[8px] bg-white shadow-[0_1px_2px_rgb(10_15_41/0.08)] ring-1 ring-inset ring-line"
              transition={{ type: 'spring', stiffness: 420, damping: 36 }}
            />
          )}
          <span className="relative">{option.label}</span>
        </button>
      ))}
    </div>
  )
}

const lineAt60 = acrossLine(0.6)

function Timeline({ audience }: { audience: Audience }) {
  const steps = useMemo(() => timelineCopy[audience], [audience])
  const listRef = useRef<HTMLOListElement>(null)
  const progress = useViewportProgress(listRef, lineAt60)
  const still = useReducedMotion()

  return (
    <div className="relative px-6 pb-20 md:px-12 md:pb-28">
      <AnimatePresence mode="wait">
        <motion.ol
          key={audience}
          ref={listRef}
          className="relative border-t border-line"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.4, ease: easeOutExpo }}
        >
          <motion.span
            aria-hidden="true"
            style={{ scaleY: still ? 1 : progress }}
            className="absolute -left-[49px] top-0 hidden h-full w-0.5 origin-top bg-trukkas-blue md:block"
          />
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <motion.li
                key={step.title}
                className="grid gap-4 border-b border-line py-8 md:grid-cols-[120px_1fr_1.1fr] md:gap-10 md:py-10"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                transition={{ duration: 0.7, ease: easeOutExpo }}
              >
                <div className="flex items-center gap-3 md:block">
                  <span className="grid size-10 place-items-center rounded-[10px] bg-surface text-trukkas-blue ring-1 ring-inset ring-line">
                    <Icon size={18} />
                  </span>
                  <p className="text-[13px] font-bold text-muted md:mt-4">Step {String(index + 1).padStart(2, '0')}</p>
                </div>
                <h3 className="text-[22px] font-bold leading-[1.2] tracking-[-0.02em] text-ink md:text-[26px]">{step.title}</h3>
                <p className="text-[16px] leading-7 text-muted">{step.description}</p>
              </motion.li>
            )
          })}
        </motion.ol>
      </AnimatePresence>
    </div>
  )
}

function HowItWorksScreen() {
  const [audience, setAudience] = useState<Audience>('forwarders')

  return (
    <PageTransition>
      <PageHero
        eyebrow="How it works"
        title={'Every step.\nVisible. Verified.'}
        description="Trukkas is an end-to-end freight execution system, built to remove delays, disputes and payment friction from every container move."
        visual={
          <img
            src={imageSrc(tripPhone)}
            alt="Trukkas app trip details screen showing a job in transit"
            className="mx-auto w-[380px] translate-y-24"
          />
        }
      >
        <ButtonLink href="#flow">See the flow</ButtonLink>
      </PageHero>
      <Section id="flow">
        <SectionHeader
          lead="Eight steps, start to finish."
          rest="Pick your side to see how a job moves."
          action={<AudienceTabs audience={audience} setAudience={setAudience} />}
        />
        <Timeline audience={audience} />
      </Section>
      <GetTheApp />
      <SiteFooter />
    </PageTransition>
  )
}

export default HowItWorksScreen
