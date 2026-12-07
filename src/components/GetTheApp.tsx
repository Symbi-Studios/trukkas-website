import { ArrowRight, ArrowUpRight } from 'lucide-react'
import appStoreButton from '../assets/app-store-button-tight.png'
import tripPhone from '../assets/app-trip-phone.png'
import playStoreButton from '../assets/play-store-button-tight.png'
import dashboardCard from '../assets/safety-verification-card.png'
import { imageSrc } from '../lib/assets'
import { companyLoginUrl, companySignupUrl } from '../lib/links'
import { ButtonLink, Card, Section, SectionHeader } from './layout/Frame'
import { Reveal } from './motion/Reveal'

/** Shared closing section: the mobile app for forwarders and drivers, the web dashboard for companies. */
function GetTheApp() {
  return (
    <Section id="get-the-app">
      <SectionHeader
        lead="The freight marketplace in your pocket."
        rest="Forwarders and drivers on mobile, trucking companies on the web."
      />
      <div className="grid gap-4 px-6 pb-20 md:grid-cols-2 md:px-12 md:pb-28">
        <Reveal>
          <Card className="flex h-full flex-col">
            <div className="p-8 md:p-10">
              <p className="text-[14px] text-muted">Forwarders and drivers</p>
              <h3 className="mt-2 text-[26px] font-bold tracking-[-0.02em] text-ink">Trukkas for iOS and Android</h3>
              <p className="mt-3 max-w-[420px] text-[15px] leading-6 text-muted">
                Post jobs, compare offers, pay from your wallet and follow every trip. Drivers run pickups, proof of
                delivery and container returns from the same app.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#get-the-app" aria-label="Download on the App Store" className="focus-ring rounded-[8px]">
                  <img src={imageSrc(appStoreButton)} alt="" className="h-11 w-auto" />
                </a>
                <a href="#get-the-app" aria-label="Get it on Google Play" className="focus-ring rounded-[8px]">
                  <img src={imageSrc(playStoreButton)} alt="" className="h-11 w-auto" />
                </a>
              </div>
            </div>
            <div className="mt-auto flex justify-center px-8">
              <img
                src={imageSrc(tripPhone)}
                alt="Trukkas app trip details screen"
                className="h-[300px] w-auto object-contain object-top md:h-[340px]"
              />
            </div>
          </Card>
        </Reveal>
        <Reveal delay={0.08}>
          <Card className="flex h-full flex-col">
            <div className="p-8 md:p-10">
              <p className="text-[14px] text-muted">Trucking companies</p>
              <h3 className="mt-2 text-[26px] font-bold tracking-[-0.02em] text-ink">The company dashboard</h3>
              <p className="mt-3 max-w-[420px] text-[15px] leading-6 text-muted">
                Get verified, bid on jobs of any size, invite drivers, assign every container and get paid into one
                company wallet.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <ButtonLink href={companySignupUrl} variant="dark">
                  Register your company
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" />
                </ButtonLink>
                <ButtonLink href={companyLoginUrl} variant="secondary">
                  Company login <ArrowUpRight size={16} />
                </ButtonLink>
              </div>
            </div>
            <div className="mt-auto px-6 pb-2 md:px-8">
              <img
                src={imageSrc(dashboardCard)}
                alt="Company dashboard showing verified CAC, TIN and Goods-in-Transit insurance documents"
                className="w-full"
              />
            </div>
          </Card>
        </Reveal>
      </div>
    </Section>
  )
}

export default GetTheApp
