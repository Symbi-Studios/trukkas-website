'use client'

import { ArrowRight, ArrowUpRight, Building2, Check, CircleDollarSign, Scale, Search, Star, User, Wallet } from 'lucide-react'
import type { ComponentType } from 'react'
import GetTheApp from '../components/GetTheApp'
import { ButtonLink, Card, PageHero, Section, SectionHeader } from '../components/layout/Frame'
import { Reveal } from '../components/motion/Reveal'
import PageTransition from '../components/PageTransition'
import SiteFooter from '../components/SiteFooter'
import { companySignupUrl } from '../lib/links'

type IconType = ComponentType<{ size?: number; strokeWidth?: number; className?: string }>

const benefitCards: Array<{
  title: string
  description: string
  icon: IconType
}> = [
  {
    title: 'Paid at every stage of the trip',
    description:
      'Each truck is paid in three parts: 20% when your driver starts the trip, 50% at pickup and 30% when the container is returned. Fuel and port costs are covered from the start.',
    icon: Wallet,
  },
  {
    title: 'No chasing payments',
    description:
      'The money is held from the forwarder\'s wallet the moment they accept your bid, so it is there for every truck. Trukkas keeps 10% of each payment. Withdraw to your bank whenever you are ready.',
    icon: CircleDollarSign,
  },
  {
    title: 'Full details before you bid',
    description:
      'See the route, cargo, container sizes, number of trucks, the recommended fare and the allowed bid range before you commit. No surprises after the fact.',
    icon: Search,
  },
  {
    title: 'Disputes are handled properly',
    description:
      'Every dispute goes through a formal resolution process run by Trukkas. Payment on a disputed job is held until it is resolved, never decided by one side alone.',
    icon: Scale,
  },
  {
    title: 'Your reputation works for you',
    description:
      'Forwarders rate every completed job. A strong record and on-time deliveries mean more work and better visibility on the platform.',
    icon: Star,
  },
]

const accountTypes: Array<{
  title: string
  description: string
  icon: IconType
  link?: { label: string; href: string }
}> = [
  {
    title: 'Individual Owner-Driver',
    description:
      'You own a truck and you drive it. Sign up in the Trukkas app, get verified and start bidding on single-truck jobs. No company structure required.',
    icon: User,
  },
  {
    title: 'Trucking Company',
    description:
      'Run your fleet from the web dashboard. Bid on jobs of any size, invite drivers, assign each container and track every trip. All earnings go into one company wallet.',
    icon: Building2,
    link: { label: 'Register your company', href: companySignupUrl },
  },
]

const requirementGroups = [
  {
    title: 'Owner-drivers',
    items: [
      'NIN and BVN',
      "Driver's licence",
      'Proof of address',
      'Truck details: plate number, year and vehicle type',
    ],
  },
  {
    title: 'Trucking companies',
    items: [
      'CAC certificate',
      'TIN certificate',
      'Goods-in-Transit insurance',
      'Truck details for each vehicle',
      "Drivers verify their NIN, BVN, driver's licence and proof of address, then join with your invite code",
    ],
  },
]

function BenefitsSection() {
  return (
    <Section>
      <SectionHeader lead="Built in your favour." rest="Doing the job well is the same as doing well financially." />
      <div className="grid gap-4 px-6 pb-20 sm:grid-cols-2 md:grid-cols-6 md:px-12 md:pb-28">
        {benefitCards.map((card, index) => {
          const Icon = card.icon
          return (
            <Reveal key={card.title} delay={index * 0.05} className={index < 2 ? 'md:col-span-3' : 'md:col-span-2'}>
              <Card className="flex h-full flex-col p-7 md:p-8">
                <span className="grid size-11 place-items-center rounded-[10px] bg-white text-trukkas-blue ring-1 ring-inset ring-line">
                  <Icon size={20} />
                </span>
                <h3 className="mt-10 text-[20px] font-bold tracking-[-0.02em] text-ink md:mt-14">{card.title}</h3>
                <p className="mt-2 text-[15px] leading-6 text-muted">{card.description}</p>
              </Card>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}

function GetStartedSection() {
  return (
    <Section>
      <SectionHeader
        lead="One truck or a full fleet."
        rest="Both are welcome."
        action={
          <ButtonLink href="/how-it-works" variant="secondary">
            See the full flow <ArrowRight size={16} />
          </ButtonLink>
        }
      />
      <div className="grid gap-4 px-6 pb-20 md:grid-cols-2 md:px-12 md:pb-28">
        {accountTypes.map((card, index) => {
          const Icon = card.icon
          return (
            <Reveal key={card.title} delay={index * 0.08}>
              <Card className="flex h-full flex-col p-8 md:p-10">
                <span className="grid size-12 place-items-center rounded-[12px] bg-white text-trukkas-blue ring-1 ring-inset ring-line">
                  <Icon size={22} />
                </span>
                <h3 className="mt-14 text-[28px] font-bold tracking-[-0.025em] text-ink">{card.title}</h3>
                <p className="mt-3 max-w-[480px] text-[16px] leading-7 text-muted">{card.description}</p>
                {card.link && (
                  <div className="mt-8">
                    <ButtonLink href={card.link.href} variant="dark">
                      {card.link.label} <ArrowUpRight size={16} />
                    </ButtonLink>
                  </div>
                )}
              </Card>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}

function RequirementsSection() {
  return (
    <Section>
      <SectionHeader
        lead="Registration requirements."
        rest="Everything we ask for protects the jobs you take on."
      />
      <div className="grid border-t border-line md:grid-cols-2 md:divide-x md:divide-line">
        {requirementGroups.map((group, index) => (
          <Reveal key={group.title} delay={index * 0.08} className="px-6 py-12 md:px-12 md:py-16">
            <h3 className="text-[22px] font-bold tracking-[-0.02em] text-ink">{group.title}</h3>
            <ul className="mt-8 grid gap-4">
              {group.items.map((item) => (
                <li key={item} className="flex gap-3 text-[16px] leading-6 text-ink/80">
                  <Check className="mt-0.5 shrink-0 text-trukkas-blue" size={18} strokeWidth={2.4} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

function ForTruckersScreen() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="For truckers"
        title={'Your truck.\nYour terms.\nReal pay.'}
        description="See the job and the fare before you commit. Get 20% when the trip starts, 50% at pickup and 30% when the container is back."
      >
        <ButtonLink href={companySignupUrl}>
          Register your company <ArrowRight size={16} />
        </ButtonLink>
        <ButtonLink href="#get-the-app" variant="secondary">
          Get the App
        </ButtonLink>
      </PageHero>
      <BenefitsSection />
      <GetStartedSection />
      <RequirementsSection />
      <GetTheApp />
      <SiteFooter />
    </PageTransition>
  )
}

export default ForTruckersScreen
