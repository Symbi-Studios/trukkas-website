'use client'

import type { ReactNode } from 'react'
import SiteHeader from '../components/GeneralNav'
import SmoothScroll from '../components/motion/SmoothScroll'

function RootLayout({ children }: { children: ReactNode }) {
  return (
    <SmoothScroll>
      <SiteHeader />
      <div className="min-h-screen bg-trukkas-bg-alt">{children}</div>
    </SmoothScroll>
  )
}

export default RootLayout
