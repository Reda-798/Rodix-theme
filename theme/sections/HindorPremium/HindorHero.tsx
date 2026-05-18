'use client'

import React from 'react'
import { motion } from 'framer-motion'
import EditableText from '@/theme/components/editor/inline/EditableText'
import CustomFieldsRenderer from '@/theme/components/editor/inline/CustomFieldsRenderer'
import { useEditorStore } from '@/theme/stores/useEditorStore'
import { getResponsiveSetting } from '@/lib/utils'

interface HindorHeroProps {
  id?: string
  settings?: any
}

export default function HindorHero({ id = 'hero', settings }: HindorHeroProps) {
  const { activeDevice } = useEditorStore()
  
  const dType = settings?.desktopMediaType || 'image'
  const dUrl = settings?.desktopMediaUrl || "https://images.unsplash.com/photo-1612817288484-6f916006741a?q=80&w=2070&auto=format&fit=crop"
  const mType = settings?.mobileMediaType || 'image'
  const mUrl = settings?.mobileMediaUrl || dUrl

  return (
    <section 
      className="relative h-screen w-full flex items-center justify-center overflow-hidden pt-[var(--padding-top-mobile)] md:pt-[var(--padding-top-desktop)] pb-[var(--padding-bottom-mobile)] md:pb-[var(--padding-bottom-desktop)] pl-[var(--padding-left-mobile)] md:pl-[var(--padding-left-desktop)] pr-[var(--padding-right-mobile)] md:pr-[var(--padding-right-desktop)]"
      style={{ 
        '--padding-top-desktop': `${settings?.padding_top ?? 0}px`,
        '--padding-top-mobile': `${settings?.padding_top_mobile ?? settings?.padding_top ?? 0}px`,
        '--padding-bottom-desktop': `${settings?.padding_bottom ?? 0}px`,
        '--padding-bottom-mobile': `${settings?.padding_bottom_mobile ?? settings?.padding_bottom ?? 0}px`,
        '--padding-left-desktop': `${settings?.padding_left ?? 0}px`,
        '--padding-left-mobile': `${settings?.padding_left_mobile ?? settings?.padding_left ?? 0}px`,
        '--padding-right-desktop': `${settings?.padding_right ?? 0}px`,
        '--padding-right-mobile': `${settings?.padding_right_mobile ?? settings?.padding_right ?? 0}px`
      } as React.CSSProperties}
    >
      {/* Background Media */}
      <div className="absolute inset-0 z-0">
        {dType === 'video' ? (
          <video src={dUrl} autoPlay loop muted playsInline className="hidden md:block w-full h-full object-cover" />
        ) : (
          <img src={dUrl} alt="Hero Desktop" className="hidden md:block w-full h-full object-cover" />
        )}
        {mType === 'video' ? (
          <video src={mUrl} autoPlay loop muted playsInline className="block md:hidden w-full h-full object-cover" />
        ) : (
          <img src={mUrl} alt="Hero Mobile" className="block md:hidden w-full h-full object-cover" />
        )}
        <div 
          className="absolute inset-0 z-10" 
          style={{ 
            backgroundColor: settings?.overlayColor || '#002211', 
            opacity: (settings?.overlayOpacity ?? 60) / 100 
          }} 
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center w-full h-full max-w-4xl mx-auto">
        <div style={{ position: 'absolute', top: '45%', left: '50%', transform: `translate(calc(-50% + ${getResponsiveSetting(settings, 'title_offset_x', activeDevice) || 0}px), calc(-50% + ${getResponsiveSetting(settings, 'title_offset_y', activeDevice) || 0}px))` }} className="w-full">
          <EditableText
            as="h2"
            sectionId={id}
            settingKey="title"
            initialValue={getResponsiveSetting(settings, 'title', activeDevice) || "Premium Heading Here"}
            className="text-4xl md:text-6xl lg:text-7xl font-serif text-white tracking-[0.05em] leading-tight"
            style={{ 
              color: getResponsiveSetting(settings, 'titleColor', activeDevice) || '#ffffff',
              fontSize: getResponsiveSetting(settings, 'title_font_size', activeDevice) ? `${getResponsiveSetting(settings, 'title_font_size', activeDevice)}px` : undefined,
              fontWeight: getResponsiveSetting(settings, 'title_weight', activeDevice) || 'bold',
              fontStyle: getResponsiveSetting(settings, 'title_style', activeDevice) || 'normal',
              textDecoration: getResponsiveSetting(settings, 'title_decoration', activeDevice) || 'none',
              textAlign: getResponsiveSetting(settings, 'title_align', activeDevice) || 'center'
            }}
          />
        </div>
        <div style={{ position: 'absolute', top: '65%', left: '50%', transform: `translate(calc(-50% + ${getResponsiveSetting(settings, 'buttonText_offset_x', activeDevice) || 0}px), calc(-50% + ${getResponsiveSetting(settings, 'buttonText_offset_y', activeDevice) || 0}px))` }}>
          <EditableText
            as="button"
            sectionId={id}
            settingKey="buttonText"
            initialValue={getResponsiveSetting(settings, 'buttonText', activeDevice) || "CTA Button Label"}
            className="bg-[#D4AF37] text-[#003322] px-12 py-4 text-[12px] uppercase tracking-[0.3em] hover:bg-white transition-all duration-300"
            style={{ 
              backgroundColor: getResponsiveSetting(settings, 'buttonColor', activeDevice) || '#D4AF37',
              color: getResponsiveSetting(settings, 'buttonTextColor', activeDevice) || '#003322',
              fontSize: getResponsiveSetting(settings, 'buttonText_font_size', activeDevice) ? `${getResponsiveSetting(settings, 'buttonText_font_size', activeDevice)}px` : undefined,
              fontWeight: getResponsiveSetting(settings, 'buttonText_weight', activeDevice) || 'bold',
              fontStyle: getResponsiveSetting(settings, 'buttonText_style', activeDevice) || 'normal',
              textDecoration: getResponsiveSetting(settings, 'buttonText_decoration', activeDevice) || 'none',
              textAlign: getResponsiveSetting(settings, 'buttonText_align', activeDevice) || 'center'
            }}
          />
        </div>
      </div>

      {/* Scroll Arrow */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/60 z-20"
      >
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
      </motion.div>

      {/* Universal Custom Fields */}
      <CustomFieldsRenderer sectionId={id} fields={settings?.custom_fields} />
    </section>
  )
}
