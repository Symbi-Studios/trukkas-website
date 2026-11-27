import { notFound } from 'next/navigation'

// Hidden until the real page is designed. AboutScreen and its SEO entry in
// lib/seo.ts are kept; to re-enable, render <AboutScreen /> here, restore
// `export const metadata = routeMetadata('/about')`, and drop `hidden` in seo.ts.
export default function AboutPage() {
  notFound()
}
