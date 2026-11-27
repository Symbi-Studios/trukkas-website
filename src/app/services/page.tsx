import { notFound } from 'next/navigation'

// Hidden until the real page is designed. ServicesScreen and its SEO entry in
// lib/seo.ts are kept; to re-enable, render <ServicesScreen /> here, restore
// `export const metadata = routeMetadata('/services')`, and drop `hidden` in seo.ts.
export default function ServicesPage() {
  notFound()
}
