'use client'

import React from 'react'
import EditableText from '@/theme/components/editor/inline/EditableText'

interface HindorNewsletterProps {
  id?: string
  settings?: any
}

export default function HindorNewsletter({ id = 'newsletter', settings }: HindorNewsletterProps) {
    <section 
      className="bg-[#003322] text-white pt-[var(--padding-top-mobile)] md:pt-[var(--padding-top-desktop)] pb-[var(--padding-bottom-mobile)] md:pb-[var(--padding-bottom-desktop)] pl-[var(--padding-left-mobile)] md:pl-[var(--padding-left-desktop)] pr-[var(--padding-right-mobile)] md:pr-[var(--padding-right-desktop)]"
      style={{ 
        '--padding-top-desktop': `${settings?.padding_top ?? 96}px`,
        '--padding-top-mobile': `${settings?.padding_top_mobile ?? settings?.padding_top ?? 96}px`,
        '--padding-bottom-desktop': `${settings?.padding_bottom ?? 96}px`,
        '--padding-bottom-mobile': `${settings?.padding_bottom_mobile ?? settings?.padding_bottom ?? 96}px`,
        '--padding-left-desktop': `${settings?.padding_left ?? 0}px`,
        '--padding-left-mobile': `${settings?.padding_left_mobile ?? settings?.padding_left ?? 0}px`,
        '--padding-right-desktop': `${settings?.padding_right ?? 0}px`,
        '--padding-right-mobile': `${settings?.padding_right_mobile ?? settings?.padding_right ?? 0}px`,
        backgroundColor: settings?.backgroundColor || '#003322'
      } as React.CSSProperties}
    >
      <div className="max-w-4xl mx-auto px-6 text-center flex flex-col items-center">
        <div style={{ transform: `translate(${settings?.title_offset_x || 0}px, ${settings?.title_offset_y || 0}px)` }}>
          <EditableText
            as="h2"
            sectionId={id}
            settingKey="title"
            initialValue={settings?.title || "Join Our Premium Community"}
            className="text-3xl lg:text-4xl font-serif mb-6 tracking-[0.1em] font-bold"
            style={{ color: settings?.titleColor || '#ffffff' }}
          />
        </div>
        
        <div style={{ transform: `translate(${settings?.description_offset_x || 0}px, ${settings?.description_offset_y || 0}px)` }}>
          <EditableText
            as="p"
            sectionId={id}
            settingKey="description"
            initialValue={settings?.description || "Sign up to receive updates on new collections, exclusive previews, and soulful stories."}
            className="text-white/60 text-[15px] mb-10 font-light tracking-wide max-w-xl mx-auto leading-relaxed"
            style={{ color: settings?.descriptionColor || 'rgba(255,255,255,0.6)' }}
          />
        </div>

        <form className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto w-full">
          <input 
            type="email" 
            placeholder="Your email address" 
            className="flex-1 bg-white/10 border border-white/20 px-6 py-4 outline-none focus:border-[#D4AF37] transition-colors text-sm text-white"
          />
          <div style={{ transform: `translate(${settings?.buttonText_offset_x || 0}px, ${settings?.buttonText_offset_y || 0}px)` }}>
            <button className="bg-[#D4AF37] text-[#003322] px-10 py-4 text-[11px] font-bold uppercase tracking-[0.3em] hover:bg-white transition-all duration-300 w-full md:w-auto">
              <EditableText
                sectionId={id}
                settingKey="buttonText"
                initialValue={settings?.buttonText || "Subscribe"}
              />
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}
