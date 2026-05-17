import React from 'react'
import PremiumHeader from '@/theme/sections/RitualsPremium/PremiumHeader'
import PremiumHero from '@/theme/sections/RitualsPremium/PremiumHero'
import PremiumCategoryScroller from '@/theme/sections/RitualsPremium/PremiumCategoryScroller'
import PremiumProductCarousel from '@/theme/sections/RitualsPremium/PremiumProductCarousel'
import PremiumContentBlock from '@/theme/sections/RitualsPremium/PremiumContentBlock'
import PremiumFooter from '@/theme/sections/RitualsPremium/PremiumFooter'

export const metadata = {
  title: 'Rituals Premium Replica | RODIX',
}

export default function RitualsPreviewPage() {
  return (
    <div className="bg-white min-h-screen">
      <PremiumHeader />
      
      <main>
        <PremiumHero />
        
        {/* Categories */}
        <PremiumCategoryScroller />
        
        {/* Product Carousel 1 */}
        <PremiumProductCarousel />
        
        {/* Content Block 1 */}
        <PremiumContentBlock />
        
        {/* Value Proposition Grid (Static) */}
        <section className="py-24 px-6 lg:px-12 bg-white border-t border-[#f8f7f5]">
          <div className="max-w-[1800px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-16">
            <div className="text-center">
              <h4 className="text-[11px] font-bold uppercase tracking-[0.3em] mb-4">Certified B Corp</h4>
              <p className="text-xs text-gray-500 font-light leading-relaxed">
                We are proud to be part of a global community of businesses that meet high standards of social and environmental impact.
              </p>
            </div>
            <div className="text-center">
              <h4 className="text-[11px] font-bold uppercase tracking-[0.3em] mb-4">Cruelty Free</h4>
              <p className="text-xs text-gray-500 font-light leading-relaxed">
                None of our products or ingredients have been tested on animals. We believe in beauty without cruelty.
              </p>
            </div>
            <div className="text-center">
              <h4 className="text-[11px] font-bold uppercase tracking-[0.3em] mb-4">Refillable</h4>
              <p className="text-xs text-gray-500 font-light leading-relaxed">
                Many of our best-selling products are refillable, helping you reduce waste while continuing your rituals.
              </p>
            </div>
          </div>
        </section>

        {/* Second Content Block (Inverted) */}
        <section className="py-0 lg:py-24 bg-white overflow-hidden">
          <div className="max-w-[1800px] mx-auto px-0 lg:px-12">
            <div className="flex flex-col lg:flex-row items-stretch bg-[#f8f7f5]">
              <div className="w-full lg:w-1/2 aspect-square lg:aspect-auto overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=1000&h=1000&fit=crop" 
                  alt="Rituals Gifting"
                  className="w-full h-full object-cover transition-transform duration-[2000ms] hover:scale-105"
                />
              </div>
              <div className="w-full lg:w-1/2 flex items-center justify-center p-12 lg:p-24">
                <div className="max-w-md text-center lg:text-left">
                  <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#c5a36c] mb-6 block">Gifting art</span>
                  <h2 className="text-3xl lg:text-4xl font-serif tracking-[0.05em] text-[#1a1919] mb-8 leading-tight">
                    The perfect gift for every occasion
                  </h2>
                  <p className="text-[#1a1919]/70 text-sm leading-relaxed mb-10 font-light">
                    From luxurious gift sets to personalized presents, find something special for the ones you love (or treat yourself).
                  </p>
                  <button className="bg-transparent border border-[#1a1919] text-[#1a1919] px-10 py-4 text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-[#1a1919] hover:text-white transition-all duration-300">
                    Browse gift sets
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <PremiumFooter />
    </div>
  )
}
