'use client'

import React, { useState, useEffect } from 'react'
import { Search, Heart, ShoppingBag, User, Menu, MapPin } from 'lucide-react'
import { cn } from '@/lib/utils'
import EditableText from '@/theme/components/editor/inline/EditableText'
import { useEditorStore } from '@/theme/stores/useEditorStore'

interface PremiumHeaderProps {
  id?: string
  settings?: any
}

export default function PremiumHeader({ id = 'header', settings }: PremiumHeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const { activeDevice } = useEditorStore()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const padding = settings?.padding || { top: 0, right: 0, bottom: 0, left: 0 }
  const headerHeight = settings?.header_height || 64

  return (
    <header className="fixed top-0 left-0 w-full z-[100] transition-all duration-500">
      {/* Top Announcement Bar */}
      {settings?.showAnnouncement !== false && (
        <div 
          className={cn(
            "w-full py-2 px-6 lg:px-12 text-center text-[10px] uppercase tracking-[0.2em] transition-colors duration-500",
            isScrolled ? "bg-[#1a1919] text-white/80" : "bg-black/20 text-white"
          )}
          style={{ backgroundColor: isScrolled ? undefined : settings?.announcementBg }}
        >
          <EditableText 
            sectionId={id} 
            settingKey="announcement_text"
            initialValue={settings?.announcement_text || "Free delivery on orders over £35"}
          />
        </div>
      )}

      {/* Main Navigation Container */}
      <div 
        className={cn(
          "w-full transition-all duration-500 px-6 lg:px-12",
          isScrolled ? "bg-[#1a1919] text-white shadow-md py-4" : "bg-transparent text-white py-6"
        )}
        style={{ 
          paddingTop: `${padding.top}px`,
          paddingBottom: `${padding.bottom}px`,
          paddingLeft: `${padding.left}px`,
          paddingRight: `${padding.right}px`,
          height: isScrolled ? undefined : `${headerHeight}px`,
          backgroundColor: isScrolled ? undefined : settings?.headerBgColor
        }}
      >
        <div className="max-w-[1800px] mx-auto">
          {/* Upper Tier: Secondary Nav & Logo */}
          <div className="flex items-center justify-between mb-4 lg:mb-6 relative">
            <div className="hidden lg:flex items-center gap-6 text-[10px] uppercase tracking-[0.15em] font-medium opacity-80">
              <a href="#" className="hover:opacity-100 transition-opacity">Magazine</a>
              <a href="#" className="hover:opacity-100 transition-opacity">Our Impact</a>
              <a href="#" className="hover:opacity-100 transition-opacity">Help</a>
              <a href="#" className="flex items-center gap-1 hover:opacity-100 transition-opacity">
                <MapPin size={12} />
                Find a boutique
              </a>
            </div>

            <div 
              className="flex-shrink-0 lg:absolute lg:left-1/2 lg:-translate-x-1/2"
              style={{
                transform: `translate(${settings?.logo_text_offset_x || 0}px, ${settings?.logo_text_offset_y || 0}px)`,
              }}
            >
              <EditableText
                as="h1"
                sectionId={id}
                settingKey="logo_text"
                className="text-2xl lg:text-3xl font-serif tracking-[0.2em] font-light"
                style={{ 
                  color: isScrolled ? undefined : settings?.logoColor,
                  fontSize: settings?.logo_size_px ? `${settings.logo_size_px}px` : undefined
                }}
                initialValue={settings?.logo_text || "RITUALS"}
              />
            </div>

            <div className="flex items-center gap-6 justify-end flex-1 lg:flex-none">
              <button className="p-1 hover:opacity-60 transition-opacity">
                <Search size={20} strokeWidth={1.2} style={{ color: isScrolled ? undefined : settings?.iconColor }} />
              </button>
              <button className="hidden lg:block p-1 hover:opacity-60 transition-opacity">
                <User size={20} strokeWidth={1.2} style={{ color: isScrolled ? undefined : settings?.iconColor }} />
              </button>
              <button className="hidden lg:block p-1 hover:opacity-60 transition-opacity">
                <Heart size={20} strokeWidth={1.2} style={{ color: isScrolled ? undefined : settings?.iconColor }} />
              </button>
              <button className="p-1 hover:opacity-60 transition-opacity relative">
                <ShoppingBag size={20} strokeWidth={1.2} style={{ color: isScrolled ? undefined : settings?.iconColor }} />
                <span className="absolute -top-1 -right-1 bg-[#c5a36c] text-white text-[8px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  0
                </span>
              </button>
              <button className="lg:hidden p-1">
                <Menu size={24} />
              </button>
            </div>
          </div>

          {/* Lower Tier: Primary Nav (Desktop Only) */}
          <nav className="hidden lg:flex items-center justify-center gap-10 text-[11px] font-bold uppercase tracking-[0.25em]">
            {(settings?.nav_links || [
              { id: '1', label: 'New' },
              { id: '2', label: 'Best Sellers' },
              { id: '3', label: 'Body' },
              { id: '4', label: 'Home' },
              { id: '5', label: 'Gift Sets' },
              { id: '6', label: 'Beauty' },
              { id: '7', label: 'Men' }
            ]).map((link: any) => (
              <div 
                key={link.id}
                style={{
                  transform: `translate(${link.offset_x || 0}px, ${link.offset_y || 0}px)`,
                }}
              >
                <EditableText
                  as="a"
                  href="#"
                  sectionId={id}
                  settingKey={`nav_link::${link.id}`}
                  className="hover:text-[#c5a36c] transition-colors"
                  initialValue={link.label}
                  style={{ 
                    color: isScrolled ? undefined : settings?.navTextColor,
                    fontSize: link.font_size ? `${link.font_size}px` : undefined,
                    fontWeight: link.weight || 'bold',
                    fontStyle: link.style || 'normal',
                    textDecoration: link.decoration || 'none',
                  }}
                />
              </div>
            ))}
          </nav>
        </div>
      </div>
    </header>
  )
}
