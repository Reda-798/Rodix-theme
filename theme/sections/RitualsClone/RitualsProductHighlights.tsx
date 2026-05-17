'use client'

import React from 'react'
import { ShoppingBag, Plus } from 'lucide-react'

const PRODUCTS = [
  {
    id: 1,
    title: 'The Ritual of Sakura',
    category: 'Body Cream',
    price: '£21.50',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=600&h=800&fit=crop'
  },
  {
    id: 2,
    title: 'The Ritual of Jing',
    category: 'Scented Candle',
    price: '£26.90',
    image: 'https://images.unsplash.com/photo-1603007905991-65aaa8ec984d?q=80&w=600&h=800&fit=crop'
  },
  {
    id: 3,
    title: 'The Ritual of Ayurveda',
    category: 'Body Scrub',
    price: '£18.50',
    image: 'https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?q=80&w=600&h=800&fit=crop'
  }
]

export default function RitualsProductHighlights() {
  return (
    <section className="bg-white py-20 lg:py-32 px-6 lg:px-24">
      <div className="max-w-[1800px] mx-auto flex flex-col lg:flex-row gap-16">
        
        {/* Left: Text Block */}
        <div className="lg:w-1/3 flex flex-col justify-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#c5a36c] mb-6">
            Bestsellers
          </span>
          <h2 className="text-3xl lg:text-5xl font-serif font-light leading-[1.2] text-[#1a1919] mb-8">
            Enrich your daily routines with our iconic collections.
          </h2>
          <p className="text-[#1a1919]/60 leading-relaxed mb-10 max-w-sm">
            Discover a wide range of luxury body and home products, inspired by ancient Eastern traditions.
          </p>
          <a href="#" className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] border-b-2 border-[#1a1919] pb-2 w-max hover:border-[#c5a36c] transition-colors">
            Discover all bestsellers
          </a>
        </div>

        {/* Right: Product Grid */}
        <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRODUCTS.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="relative aspect-[3/4] overflow-hidden mb-6 bg-[#f8f8f8]">
                <img 
                  src={product.image} 
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <button className="absolute bottom-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-[#1a1919] hover:text-white">
                  <Plus size={20} strokeWidth={1.5} />
                </button>
              </div>
              <div className="text-center lg:text-left">
                <span className="text-[10px] uppercase tracking-[0.1em] text-[#1a1919]/50 block mb-1">
                  {product.category}
                </span>
                <h3 className="text-sm font-bold uppercase tracking-[0.05em] text-[#1a1919] mb-2">
                  {product.title}
                </h3>
                <span className="text-sm text-[#1a1919]/80">{product.price}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
