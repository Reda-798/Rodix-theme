'use client'

import React from 'react'
import EditableText from '@/theme/components/editor/inline/EditableText'

interface PremiumContentBlockProps {
  id?: string
  settings?: any
}

export default function PremiumContentBlock({ id = 'content-block', settings }: PremiumContentBlockProps) {
  const padding = settings?.padding || { top: 0, right: 0, bottom: 0, left: 0 }
  const isInverted = settings?.inverted === true

  return (
    <section 
      className="bg-white overflow-hidden"
      style={{ 
        paddingTop: `${padding.top}px`,
        paddingBottom: `${padding.bottom}px`,
        paddingLeft: `${padding.left}px`,
        paddingRight: `${padding.right}px`,
        backgroundColor: settings?.backgroundColor
      }}
    >
      <div className="max-w-[1800px] mx-auto px-0 lg:px-12">
        <div className={`flex flex-col ${isInverted ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-stretch bg-[#fcfaf7]`} style={{ backgroundColor: settings?.innerBgColor || '#fcfaf7' }}>
          {/* Text Content */}
          <div className="w-full lg:w-1/2 flex items-center justify-center p-12 lg:p-24 order-2 lg:order-1">
            <div className="max-w-md text-center lg:text-left">
              <div style={{ transform: `translate(${settings?.subtitle_offset_x || 0}px, ${settings?.subtitle_offset_y || 0}px)` }}>
                <EditableText
                  as="span"
                  sectionId={id}
                  settingKey="subtitle"
                  initialValue={settings?.subtitle || "Our philosophy"}
                  className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#c5a36c] mb-6 block"
                  style={{ color: settings?.subtitleColor || '#c5a36c' }}
                />
              </div>
              <div style={{ transform: `translate(${settings?.title_offset_x || 0}px, ${settings?.title_offset_y || 0}px)` }}>
                <EditableText
                  as="h2"
                  sectionId={id}
                  settingKey="title"
                  initialValue={settings?.title || "Transform your daily routines into meaningful rituals"}
                  className="text-3xl lg:text-4xl font-serif tracking-[0.05em] text-[#1a1919] mb-8 leading-tight"
                  style={{ 
                    color: settings?.titleColor || '#1a1919',
                    fontSize: settings?.title_font_size ? `${settings.title_font_size}px` : undefined,
                    fontWeight: settings?.title_weight || 'normal',
                  }}
                />
              </div>
              <div style={{ transform: `translate(${settings?.description_offset_x || 0}px, ${settings?.description_offset_y || 0}px)` }}>
                <EditableText
                  as="p"
                  sectionId={id}
                  settingKey="description"
                  initialValue={settings?.description || "Discover the art of soulful living. Our collections are designed to help you find happiness in the smallest of things, turning everyday moments into moments of peace and reflection."}
                  className="text-[#1a1919]/70 text-sm leading-relaxed mb-10 font-light"
                  style={{ 
                    color: settings?.descriptionColor || 'rgba(26,25,25,0.7)',
                    fontSize: settings?.description_font_size ? `${settings.description_font_size}px` : undefined,
                  }}
                />
              </div>
              <div style={{ transform: `translate(${settings?.buttonText_offset_x || 0}px, ${settings?.buttonText_offset_y || 0}px)` }}>
                <EditableText
                  as="button"
                  sectionId={id}
                  settingKey="buttonText"
                  initialValue={settings?.buttonText || "Explore our story"}
                  className="bg-[#1a1919] text-white px-10 py-4 text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-[#c5a36c] transition-all duration-300"
                  style={{ 
                    backgroundColor: settings?.buttonColor || '#1a1919',
                    color: settings?.buttonTextColor || '#ffffff'
                  }}
                />
              </div>
            </div>
          </div>
          {/* Image Content */}
          <div className="w-full lg:w-1/2 aspect-square lg:aspect-auto order-1 lg:order-2 overflow-hidden">
            <img 
              src={settings?.image || "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1000&h=1000&fit=crop"} 
              alt="Content Block"
              className="w-full h-full object-cover transition-transform duration-[2000ms] hover:scale-105"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
