'use client'

import React from 'react'

export default function RitualsPromotionalGrid() {
  return (
    <section className="bg-[#f8f8f8] w-full">
      <div className="flex flex-col lg:flex-row min-h-[700px]">
        {/* Left: Lifestyle Image */}
        <div className="lg:w-1/2 relative h-[500px] lg:h-auto">
          <img 
            src="https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?q=80&w=2080&auto=format&fit=crop" 
            alt="Lifestyle"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right: Text Block */}
        <div className="lg:w-1/2 flex flex-col justify-center items-center text-center px-12 lg:px-24 py-20 bg-[#f8f8f8]">
          <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#c5a36c] mb-8">
            Private Collection
          </span>
          <h2 className="text-4xl lg:text-6xl font-serif font-light leading-[1.1] text-[#1a1919] mb-10 max-w-lg">
            Create your own sanctuary at home.
          </h2>
          <p className="text-[#1a1919]/60 leading-relaxed mb-12 max-w-md">
            Our Private Collection was developed to enhance your surroundings and promote a sense of well-being through the power of fine fragrance.
          </p>
          <div className="flex flex-col sm:flex-row gap-6">
            <a 
              href="#" 
              className="px-10 py-4 bg-[#1a1919] text-white text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-[#c5a36c] transition-all duration-300"
            >
              Shop the Collection
            </a>
            <a 
              href="#" 
              className="px-10 py-4 border border-[#1a1919] text-[#1a1919] text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-[#1a1919] hover:text-white transition-all duration-300"
            >
              Explore Scent sticks
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
