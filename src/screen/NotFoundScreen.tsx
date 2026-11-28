import { ButtonLink, PageHero } from '../components/layout/Frame'
import PageTransition from '../components/PageTransition'
import SiteFooter from '../components/SiteFooter'

function NotFoundScreen() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="404"
        title="Page not found."
        description="This page isn't part of the Trukkas site. Head back home to keep going."
      >
        <ButtonLink href="/">Back home</ButtonLink>
      </PageHero>
      <SiteFooter />
    </PageTransition>
  )
}

export default NotFoundScreen
