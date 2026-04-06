'use client'

import Lenis from 'lenis'
import { gsap } from 'gsap'
import { useEffect } from 'react'
import AnnouncementBar from '@/theme/components/shared/AnnouncementBar'
import Navigation from '@/theme/components/shared/Navigation'
import Footer from '@/theme/components/shared/Footer'
import CartDrawer from '@/theme/components/shared/CartDrawer'
import { Toaster } from 'react-hot-toast'
import { usePathname } from 'next/navigation'

export default function StorefrontLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isBuilderPage = ['/', '/cart', '/about'].includes(pathname || '')

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    
    gsap.ticker.add((time) => { lenis.raf(time * 1000) })
    gsap.ticker.lagSmoothing(0)
    
    return () => {
      gsap.ticker.remove((time) => { lenis.raf(time * 1000) })
      lenis.destroy()
    }
  }, [])

  return (
    <div dir="ltr">
      {!isBuilderPage && (
        <>
          <AnnouncementBar />
          <Navigation />
        </>
      )}
      <main className="min-h-screen">{children}</main>
      {!isBuilderPage && <Footer />}
      <CartDrawer />
      <Toaster 
        position="bottom-right" 
        toastOptions={{ 
          style: { 
            background: 'var(--color-surface)', 
            color: 'var(--color-text-primary)', 
            border: '1px solid var(--color-border)' 
          } 
        }} 
      />
    </div>
  )
}
