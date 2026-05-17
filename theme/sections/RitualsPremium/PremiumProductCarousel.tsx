'use client'

import React from 'react'
import { Plus } from 'lucide-react'
import EditableText from '@/theme/components/editor/inline/EditableText'

interface PremiumProductCarouselProps {
  id?: string
  settings?: any
}

export default function PremiumProductCarousel({ id = 'featured-products', settings }: PremiumProductCarouselProps) {
  const padding = settings?.padding || { top: 96, right: 0, bottom: 96, left: 0 }
  
  const products = [
    { id: 1, title: 'The Ritual of Sakura Body Cream', price: '£22.90', category: 'The Ritual of Sakura', image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600&h=750&fit=crop' },
    { id: 2, title: 'The Ritual of Ayurveda Scented Candle', price: '£27.90', category: 'The Ritual of Ayurveda', image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&h=750&fit=crop' },
    { id: 3, title: 'The Ritual of Mehr Foaming Shower Gel', price: '£9.90', category: 'The Ritual of Mehr', image: 'https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=600&h=750&fit=crop' },
    { id: 4, title: 'The Ritual of Jing Hand Mask', price: '£11.90', category: 'The Ritual of Jing', image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=600&h=750&fit=crop' },
  ]

  return (
    <section 
      className="bg-[#f8f7f5]"
      style={{ 
        paddingTop: `${padding.top}px`,
        paddingBottom: `${padding.bottom}px`,
        paddingLeft: `${padding.left}px`,
        paddingRight: `${padding.right}px`,
        backgroundColor: settings?.backgroundColor || '#f8f7f5'
      }}
    >
      <div className="px-6 lg:px-12 max-w-[1800px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div className="max-w-xl">
            <div style={{ transform: `translate(${settings?.subtitle_offset_x || 0}px, ${settings?.subtitle_offset_y || 0}px)` }}>
              <EditableText
                as="span"
                sectionId={id}
                settingKey="subtitle"
                initialValue={settings?.subtitle || "New products alert"}
                className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#c5a36c] mb-4 block"
                style={{ color: settings?.subtitleColor || '#c5a36c' }}
              />
            </div>
            <div style={{ transform: `translate(${settings?.title_offset_x || 0}px, ${settings?.title_offset_y || 0}px)` }}>
              <EditableText
                as="h2"
                sectionId={id}
                settingKey="title"
                initialValue={settings?.title || "Gift the art of soulful living with our latest arrivals"}
                className="text-3xl lg:text-4xl font-serif tracking-[0.05em] text-[#1a1919] leading-tight"
                style={{ 
                  color: settings?.titleColor || '#1a1919',
                  fontSize: settings?.title_font_size ? `${settings.title_font_size}px` : undefined,
                  fontWeight: settings?.title_weight || 'normal',
                }}
              />
            </div>
          </div>
          <div style={{ transform: `translate(${settings?.buttonText_offset_x || 0}px, ${settings?.buttonText_offset_y || 0}px)` }}>
            <EditableText
              as="a"
              href="#"
              sectionId={id}
              settingKey="buttonText"
              initialValue={settings?.buttonText || "View all products"}
              className="text-[11px] font-bold uppercase tracking-[0.2em] border-b border-[#1a1919] pb-1 hover:text-[#c5a36c] hover:border-[#c5a36c] transition-all self-start lg:self-end"
              style={{ color: settings?.buttonTextColor || '#1a1919', borderColor: settings?.buttonTextColor || '#1a1919' }}
            />
          </div>
        </div>

        <div 
          className="flex gap-8 overflow-x-auto pb-12 scrollbar-hide"
          style={{ gap: `${settings?.gap ?? 32}px` }}
        >
          {products.map((prod) => (
            <div key={prod.id} className="flex-shrink-0 w-[280px] lg:w-[350px] bg-white group cursor-pointer relative shadow-sm hover:shadow-md transition-shadow">
              <div className="aspect-[4/5] overflow-hidden">
                <img 
                  src={prod.image} 
                  alt={prod.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <p className="text-[10px] uppercase tracking-[0.15em] text-gray-500 mb-2">{prod.category}</p>
                <h4 className="text-[15px] font-serif mb-4 text-[#1a1919] line-clamp-1">{prod.title}</h4>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-[#1a1919]">{prod.price}</span>
                  <button className="bg-[#1a1919] text-white p-2 rounded-full hover:bg-[#c5a36c] transition-colors">
                    <Plus size={16} />
                  </button>
                </div>
              </div>
              {/* Hover Badge */}
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 text-[8px] font-bold uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-opacity">
                Quick Shop
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
