'use client'

import React, { useState, useEffect } from 'react'
import { Search, Heart, ShoppingBag, User, Menu } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function RitualsHeader() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 w-full z-[100] transition-all duration-500 px-6 lg:px-12 py-6",
        isScrolled ? "bg-white text-[#1a1919] shadow-sm py-4" : "bg-transparent text-white"
      )}
    >
      <div className="max-w-[1800px] mx-auto flex items-center justify-between">
        {/* Left: Mobile Menu & Desktop Nav */}
        <div className="flex items-center gap-8 flex-1">
          <button className="lg:hidden p-1">
            <Menu size={24} />
          </button>
          
          <nav className="hidden lg:flex items-center gap-8 text-[11px] font-bold uppercase tracking-[0.2em]">
            <a href="#" className="hover:opacity-60 transition-opacity">Gift Sets</a>
            <a href="#" className="hover:opacity-60 transition-opacity">Body</a>
            <a href="#" className="hover:opacity-60 transition-opacity">Home</a>
            <a href="#" className="hover:opacity-60 transition-opacity">Fragrance</a>
          </nav>
        </div>

        {/* Center: Logo */}
        <div className="flex-shrink-0">
          <h1 className="text-2xl lg:text-3xl font-serif tracking-[0.15em] font-light">RITUALS</h1>
        </div>

        {/* Right: Icons */}
        <div className="flex items-center justify-end gap-6 flex-1">
          <button className="hidden lg:block p-1 hover:opacity-60 transition-opacity">
            <Search size={20} strokeWidth={1.5} />
          </button>
          <button className="hidden lg:block p-1 hover:opacity-60 transition-opacity">
            <User size={20} strokeWidth={1.5} />
          </button>
          <button className="p-1 hover:opacity-60 transition-opacity">
            <Heart size={20} strokeWidth={1.5} />
          </button>
          <button className="p-1 hover:opacity-60 transition-opacity relative">
            <ShoppingBag size={20} strokeWidth={1.5} />
            <span className="absolute -top-1 -right-1 bg-[#c5a36c] text-white text-[8px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
              0
            </span>
          </button>
        </div>
      </div>
    </header>
  )
}
