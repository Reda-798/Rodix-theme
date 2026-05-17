'use client'

import React from 'react'
import HindorHeader from '@/theme/sections/HindorPremium/HindorHeader'
import HindorHero from '@/theme/sections/HindorPremium/HindorHero'
import HindorBrandStory from '@/theme/sections/HindorPremium/HindorBrandStory'
import HindorCategoryGrid from '@/theme/sections/HindorPremium/HindorCategoryGrid'
import HindorBundles from '@/theme/sections/HindorPremium/HindorBundles'
import HindorProductCarousel from '@/theme/sections/HindorPremium/HindorProductCarousel'
import HindorNewsletter from '@/theme/sections/HindorPremium/HindorNewsletter'
import HindorFooter from '@/theme/sections/HindorPremium/HindorFooter'

export default function HindorPreviewPage() {
  return (
    <div className="min-h-screen bg-white">
        <HindorHeader />
        
        <main>
        {/* Hero Section */}
        <HindorHero />

        {/* Brand Story */}
        <HindorBrandStory />
        
        {/* Bundles Grid */}
        <HindorBundles />
        
        {/* Product Carousel */}
        <HindorProductCarousel />

        {/* Newsletter */}
        <HindorNewsletter />
        </main>

        <HindorFooter />
    </div>
  )
}
