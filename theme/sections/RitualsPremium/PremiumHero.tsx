'use client'

import React from 'react'
import { motion } from 'framer-motion'
import EditableText from '@/theme/components/editor/inline/EditableText'
import { cn } from '@/lib/utils'

interface PremiumHeroProps {
  id?: string
  settings?: any
}

export default function PremiumHero({ id = 'hero', settings }: PremiumHeroProps) {
  const padding = settings?.padding || { top: 0, right: 0, bottom: 0, left: 0 }
  
  const dType = settings?.desktopMediaType || 'image'
  const dUrl = settings?.desktopMediaUrl || "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=2048&auto=format&fit=crop"
  const mType = settings?.mobileMediaType || 'image'
  const mUrl = settings?.mobileMediaUrl || dUrl

  return (
    <section 
      className="relative h-screen w-full flex items-center justify-center overflow-hidden"
      style={{ 
        paddingTop: `${padding.top}px`,
        paddingBottom: `${padding.bottom}px`,
        paddingLeft: `${padding.left}px`,
        paddingRight: `${padding.right}px`
      }}
    >
      {/* Background Media */}
      <div className="absolute inset-0 z-0">
        {/* Desktop Background */}
        {dType === 'video' ? (
          <video src={dUrl} autoPlay loop muted playsInline className="hidden md:block w-full h-full object-cover" />
        ) : (
          <img src={dUrl} alt="Hero Desktop" className="hidden md:block w-full h-full object-cover" />
        )}
        
        {/* Mobile Background */}
        {mType === 'video' ? (
          <video src={mUrl} autoPlay loop muted playsInline className="block md:hidden w-full h-full object-cover" />
        ) : (
          <img src={mUrl} alt="Hero Mobile" className="block md:hidden w-full h-full object-cover" />
        )}

        <div 
          className="absolute inset-0 z-10" 
          style={{ 
            backgroundColor: settings?.overlayColor || '#000000', 
            opacity: (settings?.overlayOpacity ?? 30) / 100 
          }} 
        />
      </div>

      {/* Content */}
      <div 
        className="relative z-20 text-center text-white px-6 max-w-4xl w-full flex flex-col items-center"
        style={{ gap: `${settings?.gap ?? 32}px` }}
      >
        <div 
          style={{ transform: `translate(${settings?.subtitle_offset_x || 0}px, ${settings?.subtitle_offset_y || 0}px)` }}
          className="w-full"
        >
          <EditableText
            as="span"
            sectionId={id}
            settingKey="subtitle"
            initialValue={settings?.subtitle || "Discover the Art of Soulful Living"}
            className="block text-[12px] lg:text-[14px] uppercase tracking-[0.4em] font-medium"
            style={{ 
              color: settings?.subtitleColor || '#ffffff',
              fontSize: settings?.subtitle_font_size ? `${settings.subtitle_font_size}px` : undefined,
              fontWeight: settings?.subtitle_weight || 'medium',
              fontStyle: settings?.subtitle_style || 'normal',
              textDecoration: settings?.subtitle_decoration || 'none',
              textAlign: settings?.subtitle_align as any || 'center'
            }}
          />
        </div>
        
        <div 
          style={{ transform: `translate(${settings?.title_offset_x || 0}px, ${settings?.title_offset_y || 0}px)` }}
          className="w-full"
        >
          <EditableText
            as="h2"
            sectionId={id}
            settingKey="title"
            initialValue={settings?.title || "Reintroducing Ayurveda"}
            className="text-4xl md:text-6xl lg:text-7xl font-serif font-light tracking-[0.1em] leading-tight"
            style={{ 
              color: settings?.titleColor || '#ffffff',
              fontSize: settings?.title_font_size ? `${settings.title_font_size}px` : undefined,
              fontWeight: settings?.title_weight || 'light',
              fontStyle: settings?.title_style || 'normal',
              textDecoration: settings?.title_decoration || 'none',
              textAlign: settings?.title_align as any || 'center'
            }}
          />
        </div>

        <div
          style={{ transform: `translate(${settings?.buttonText_offset_x || 0}px, ${settings?.buttonText_offset_y || 0}px)` }}
        >
          <EditableText
            as="button"
            sectionId={id}
            settingKey="buttonText"
            initialValue={settings?.buttonText || "Shop the Collection"}
            className="bg-white text-[#1a1919] px-10 py-4 text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-[#c5a36c] hover:text-white transition-all duration-300"
            style={{ 
              backgroundColor: settings?.buttonColor || '#ffffff',
              color: settings?.buttonTextColor || '#1a1919',
              fontSize: settings?.buttonText_font_size ? `${settings.buttonText_font_size}px` : undefined,
              fontWeight: settings?.buttonText_weight || 'bold'
            }}
          />
        </div>

        {/* Custom Fields */}
        {(settings?.custom_fields || []).map((field: any) => (
          <div
            key={field.id}
            style={{ transform: `translate(${field.offset_x || 0}px, ${field.offset_y || 0}px)` }}
          >
            <EditableText
              sectionId={id}
              settingKey={`custom_field::${field.id}`}
              initialValue={field.value}
              style={{ 
                color: field.color || 'white',
                fontSize: field.font_size ? `${field.font_size}px` : '16px',
                fontWeight: field.weight || 'normal',
                fontStyle: field.style || 'normal',
                textAlign: field.align as any || 'center'
              }}
            />
          </div>
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-20">
        <span className="text-[10px] uppercase tracking-[0.2em] text-white/60">Scroll</span>
        <div className="w-[1px] h-12 bg-white/30 relative overflow-hidden">
          <motion.div 
            animate={{ y: [0, 48] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-4 bg-white"
          />
        </div>
      </div>
    </section>
  )
}
