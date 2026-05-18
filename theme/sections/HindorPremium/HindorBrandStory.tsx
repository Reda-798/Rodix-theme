'use client'

import React from 'react'
import EditableText from '@/theme/components/editor/inline/EditableText'
import CustomFieldsRenderer from '@/theme/components/editor/inline/CustomFieldsRenderer'
import { useEditorStore } from '@/theme/stores/useEditorStore'
import { getResponsiveSetting } from '@/lib/utils'

interface HindorBrandStoryProps {
  id?: string
  settings?: any
}

export default function HindorBrandStory({ id = 'brand-story', settings }: HindorBrandStoryProps) {
  const { activeDevice } = useEditorStore()
  
  return (
    <section 
      className="relative bg-[#fcfaf7] pt-[var(--padding-top-mobile)] md:pt-[var(--padding-top-desktop)] pb-[var(--padding-bottom-mobile)] md:pb-[var(--padding-bottom-desktop)] pl-[var(--padding-left-mobile)] md:pl-[var(--padding-left-desktop)] pr-[var(--padding-right-mobile)] md:pr-[var(--padding-right-desktop)]"
      style={{ 
        '--padding-top-desktop': `${settings?.padding_top ?? 96}px`,
        '--padding-top-mobile': `${settings?.padding_top_mobile ?? settings?.padding_top ?? 96}px`,
        '--padding-bottom-desktop': `${settings?.padding_bottom ?? 96}px`,
        '--padding-bottom-mobile': `${settings?.padding_bottom_mobile ?? settings?.padding_bottom ?? 96}px`,
        '--padding-left-desktop': `${settings?.padding_left ?? 0}px`,
        '--padding-left-mobile': `${settings?.padding_left_mobile ?? settings?.padding_left ?? 0}px`,
        '--padding-right-desktop': `${settings?.padding_right ?? 0}px`,
        '--padding-right-mobile': `${settings?.padding_right_mobile ?? settings?.padding_right ?? 0}px`,
        backgroundColor: settings?.backgroundColor || '#fcfaf7'
      } as React.CSSProperties}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className={`flex flex-col ${settings?.inverted ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-16 md:gap-24`}>
          <div className="w-full md:w-1/2 aspect-[4/5] bg-gray-200 overflow-hidden shadow-2xl">
            <img 
              src={settings?.image?.trim() ? settings.image : "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&h=750&fit=crop"} 
              alt="Brand Story"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-full md:w-1/2">
            <div style={{ transform: `translate(${getResponsiveSetting(settings, 'subtitle_offset_x', activeDevice) || 0}px, ${getResponsiveSetting(settings, 'subtitle_offset_y', activeDevice) || 0}px)` }}>
              <EditableText
                as="span"
                sectionId={id}
                settingKey="subtitle"
                initialValue={getResponsiveSetting(settings, 'subtitle', activeDevice) || "Premium Subtitle"}
                className="text-[#D4AF37] text-[11px] font-bold uppercase tracking-[0.4em] mb-6 block"
                style={{ color: getResponsiveSetting(settings, 'subtitleColor', activeDevice) || '#D4AF37' }}
              />
            </div>
            <div style={{ transform: `translate(${getResponsiveSetting(settings, 'title_offset_x', activeDevice) || 0}px, ${getResponsiveSetting(settings, 'title_offset_y', activeDevice) || 0}px)` }}>
              <EditableText
                as="h2"
                sectionId={id}
                settingKey="title"
                initialValue={getResponsiveSetting(settings, 'title', activeDevice) || "Main Brand Heading Goes Here"}
                className="text-3xl lg:text-5xl font-serif text-[#003322] mb-8 leading-tight font-bold"
                style={{ 
                  color: getResponsiveSetting(settings, 'titleColor', activeDevice) || '#003322',
                  fontSize: getResponsiveSetting(settings, 'title_font_size', activeDevice) ? `${getResponsiveSetting(settings, 'title_font_size', activeDevice)}px` : undefined,
                }}
              />
            </div>
            <div style={{ transform: `translate(${getResponsiveSetting(settings, 'description_offset_x', activeDevice) || 0}px, ${getResponsiveSetting(settings, 'description_offset_y', activeDevice) || 0}px)` }}>
              <EditableText
                as="p"
                sectionId={id}
                settingKey="description"
                initialValue={getResponsiveSetting(settings, 'description', activeDevice) || "This is a placeholder for your brand story description. It highlights the premium nature of your products and the philosophy behind your ingredients."}
                className="text-[#003322]/70 text-[15px] leading-relaxed mb-12 font-light max-w-lg"
                style={{ color: getResponsiveSetting(settings, 'descriptionColor', activeDevice) || 'rgba(0,51,34,0.7)' }}
              />
            </div>
            <div className="grid grid-cols-3 gap-8 mb-12 border-t border-[#003322]/10 pt-12">
              <div className="text-center md:text-left">
                <span className="block text-2xl font-serif text-[#003322] mb-2">{getResponsiveSetting(settings, 'stat1_val', activeDevice) || "100%"}</span>
                <span className="text-[10px] uppercase tracking-[0.1em] text-gray-500">{getResponsiveSetting(settings, 'stat1_label', activeDevice) || "Natural"}</span>
              </div>
              <div className="text-center md:text-left">
                <span className="block text-2xl font-serif text-[#003322] mb-2">{getResponsiveSetting(settings, 'stat2_val', activeDevice) || "Bio"}</span>
                <span className="text-[10px] uppercase tracking-[0.1em] text-gray-500">{getResponsiveSetting(settings, 'stat2_label', activeDevice) || "Certified"}</span>
              </div>
              <div className="text-center md:text-left">
                <span className="block text-2xl font-serif text-[#003322] mb-2">{getResponsiveSetting(settings, 'stat3_val', activeDevice) || "0%"}</span>
                <span className="text-[10px] uppercase tracking-[0.1em] text-gray-500">{getResponsiveSetting(settings, 'stat3_label', activeDevice) || "Chemicals"}</span>
              </div>
            </div>
            <div style={{ transform: `translate(${getResponsiveSetting(settings, 'buttonText_offset_x', activeDevice) || 0}px, ${getResponsiveSetting(settings, 'buttonText_offset_y', activeDevice) || 0}px)` }}>
              <button className="flex items-center gap-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[#003322] group">
                <span className="bg-[#D4AF37] w-12 h-12 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  →
                </span>
                <EditableText
                  sectionId={id}
                  settingKey="buttonText"
                  initialValue={getResponsiveSetting(settings, 'buttonText', activeDevice) || "Learn More"}
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Universal Custom Fields */}
      <CustomFieldsRenderer sectionId={id} fields={settings?.custom_fields} />
    </section>
  )
}
