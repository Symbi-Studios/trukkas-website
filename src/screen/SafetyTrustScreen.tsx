'use client'

import GetTheApp from '../components/GetTheApp'
import { PageHero, Section, SectionHeader } from '../components/layout/Frame'
import { Parallax, Reveal } from '../components/motion/Reveal'
import PageTransition from '../components/PageTransition'
import SiteFooter from '../components/SiteFooter'
import { imageSrc } from '../lib/assets'
import safetyDocumentsCard from '../assets/safety-documents-card.png'
import safetyEscrowCard from '../assets/safety-escrow-card.png'
import safetyProgressCard from '../assets/safety-progress-card.png'
import safetyVerificationCard from '../assets/safety-verification-card.png'

const trustSteps = [
  {
    number: '01',
    title: 'Everyone on the platform has been checked.',
    description:
      'Every trucker and driver verifies their NIN, BVN, licence and address before going live. Trucking companies are checked against their CAC, TIN and Goods-in-Transit insurance, and every truck is reviewed individually by our ops team. Company drivers can only work once their company has invited them.',
    image: safetyVerificationCard,
    imageFirst: true,
  },
  {
    number: '02',
    title: 'Your money is held until the job is actually done.',
    description:
      'You fund the job into escrow before it goes out for offers. 30% is released when the driver picks up your cargo. The remaining 70% stays locked until the container is returned and you confirm it. If there is a dispute, the payment is frozen until it is resolved.',
    image: safetyEscrowCard,
    imageFirst: false,
  },
  {
    number: '03',
    title: 'No truck moves on bad paperwork.',
    description:
      'Your TDO, Terminal Exit Note and Customs Gate Pass are reviewed before your job goes live. If a document fails review, you get a specific reason and can replace just that document. At the pickup terminal, the driver confirms the documents in the app before touching the cargo.',
    image: safetyDocumentsCard,
    imageFirst: true,
  },
  {
    number: '04',
    title: 'Visibility from the port gate to your door.',
    description:
      'Follow your cargo on a live map from pickup to delivery. Every stage is logged and timestamped. At delivery, your unlock code starts offloading, and the driver uploads proof of delivery before returning the container. Late deliveries are deducted from the trucker\'s final payment.',
    image: safetyProgressCard,
    imageFirst: false,
  },
]

function TrustSystemSection() {
  return (
    <Section>
      <SectionHeader lead="Four layers of protection." rest="The same rules apply to every job, every trucker and every forwarder." />
      <div className="border-t border-line">
        {trustSteps.map((step) => (
          <article
            key={step.number}
            className={`grid border-b border-line last:border-b-0 md:grid-cols-2 ${step.imageFirst ? '' : 'md:[&>*:first-child]:order-2'}`}
          >
            <div className="grid place-items-center bg-surface px-6 py-12 md:px-12 md:py-16">
              <Parallax distance={24} className="w-full max-w-[440px]">
                <img src={imageSrc(step.image)} alt="" className="w-full" />
              </Parallax>
            </div>
            <Reveal className={`flex flex-col justify-center px-6 py-12 md:px-14 md:py-16 ${step.imageFirst ? 'md:border-l' : 'md:border-r'} border-line`}>
              <p className="font-display text-[44px] leading-none text-trukkas-blue">{step.number}</p>
              <h3 className="mt-6 text-[28px] font-bold leading-[1.12] tracking-[-0.025em] text-ink md:text-[34px]">{step.title}</h3>
              <p className="mt-4 max-w-[520px] text-[16px] leading-7 text-muted">{step.description}</p>
            </Reveal>
          </article>
        ))}
      </div>
    </Section>
  )
}

function SafetyTrustScreen() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Safety and trust"
        title={"Trust isn't assumed.\nIt's built in."}
        description="Verified drivers. Escrowed payments. Logged movements. Accountability is not a feature on Trukkas. It is how the platform works."
      />
      <TrustSystemSection />
      <GetTheApp />
      <SiteFooter />
    </PageTransition>
  )
}

export default SafetyTrustScreen
