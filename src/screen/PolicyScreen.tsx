import { PageHero, Section } from '../components/layout/Frame'
import PageTransition from '../components/PageTransition'
import SiteFooter from '../components/SiteFooter'
import type { PolicyContentBlock, PolicyDocument } from '../data/policies'

type PolicyScreenProps = {
  policy: PolicyDocument
}

function blockClassName(kind: PolicyContentBlock['kind']) {
  switch (kind) {
    case 'title':
      return 'text-[28px] font-bold leading-tight tracking-[-0.01em] text-[#101010] md:text-[36px]'
    case 'subtitle':
      return 'text-[15px] font-bold leading-7 text-trukkas-blue md:text-[17px]'
    case 'section':
      return 'mt-11 text-[24px] font-bold leading-tight tracking-[-0.01em] text-[#101010] md:text-[34px]'
    case 'subsection':
      return 'mt-8 text-[18px] font-bold leading-snug text-[#101010] md:text-[22px]'
    case 'listItem':
      return 'ml-5 text-[14px] font-medium leading-7 text-[#252525] md:text-[16px] md:leading-8'
    default:
      return 'text-[14px] font-medium leading-7 text-[#252525] md:text-[16px] md:leading-8'
  }
}

function PolicyBlock({ block }: { block: PolicyContentBlock }) {
  if (block.kind === 'title') {
    return <h2 className={blockClassName(block.kind)}>{block.text}</h2>
  }

  if (block.kind === 'subtitle') {
    return <p className={blockClassName(block.kind)}>{block.text}</p>
  }

  if (block.kind === 'section') {
    return <h2 className={blockClassName(block.kind)}>{block.text}</h2>
  }

  if (block.kind === 'subsection') {
    return <h3 className={blockClassName(block.kind)}>{block.text}</h3>
  }

  return <p className={blockClassName(block.kind)}>{block.text}</p>
}

function PolicyScreen({ policy }: PolicyScreenProps) {
  return (
    <PageTransition>
      <PageHero eyebrow={policy.eyebrow} title={policy.title} description={`${policy.description} ${policy.updatedLabel}.`} />
      <Section>
        <article className="max-w-[820px] px-6 py-16 md:px-12 md:py-24">
          <div className="grid gap-4">
            {policy.content.map((block, index) => (
              <PolicyBlock key={`${block.kind}-${index}-${block.text}`} block={block} />
            ))}
          </div>
        </article>
      </Section>
      <SiteFooter />
    </PageTransition>
  )
}

export default PolicyScreen
