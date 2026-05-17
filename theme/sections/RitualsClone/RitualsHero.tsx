'use client'

import React from 'react'
import { motion } from 'framer-motion'

export default function RitualsHero() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-[#1a1919]">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1619451334792-150fd785ee74?q=80&w=2574&auto=format&fit=crop" 
          alt="Hero Background"
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-center px-6 text-white">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-[11px] lg:text-[13px] font-bold uppercase tracking-[0.4em] mb-6"
        >
          New Collection
        </motion.span>
        
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-4xl lg:text-7xl font-serif font-light tracking-[0.05em] leading-[1.1] mb-10 max-w-4xl"
        >
          The Art of Soulful Living
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <a 
            href="#" 
            className="inline-block px-12 py-4 bg-white text-[#1a1919] text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-[#c5a36c] hover:text-white transition-all duration-300"
          >
            Shop Now
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
        <div className="w-[1px] h-12 bg-white/30 relative overflow-hidden">
          <motion.div 
            animate={{ y: [0, 48, 48] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 left-0 w-full h-4 bg-white"
          />
        </div>
      </div>
    </section>
  )
}
