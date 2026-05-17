'use client'

import React from 'react'
import EditableText from '@/theme/components/editor/inline/EditableText'

interface HindorProductCarouselProps {
  id?: string
  settings?: any
}

export default function HindorProductCarousel({ id = 'featured-products', settings }: HindorProductCarouselProps) {
  const products = settings?.products || [
    { id: 1, title: 'Product Title', price: '$99.00', category: 'Category Name', image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600&h=750&fit=crop' },
    { id: 2, title: 'Product Title', price: '$99.00', category: 'Category Name', image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&h=750&fit=crop' },
    { id: 3, title: 'Product Title', price: '$99.00', category: 'Category Name', image: 'https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=600&h=750&fit=crop' },
    { id: 4, title: 'Product Title', price: '$99.00', category: 'Category Name', image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=600&h=750&fit=crop' },
  ]

  return (
    <section 
      className="bg-[#003322]/5 pt-[var(--padding-top-mobile)] md:pt-[var(--padding-top-desktop)] pb-[var(--padding-bottom-mobile)] md:pb-[var(--padding-bottom-desktop)] pl-[var(--padding-left-mobile)] md:pl-[var(--padding-left-desktop)] pr-[var(--padding-right-mobile)] md:pr-[var(--padding-right-desktop)]"
      style={{ 
        '--padding-top-desktop': `${settings?.padding_top ?? 96}px`,
        '--padding-top-mobile': `${settings?.padding_top_mobile ?? settings?.padding_top ?? 96}px`,
        '--padding-bottom-desktop': `${settings?.padding_bottom ?? 96}px`,
        '--padding-bottom-mobile': `${settings?.padding_bottom_mobile ?? settings?.padding_bottom ?? 96}px`,
        '--padding-left-desktop': `${settings?.padding_left ?? 0}px`,
        '--padding-left-mobile': `${settings?.padding_left_mobile ?? settings?.padding_left ?? 0}px`,
        '--padding-right-desktop': `${settings?.padding_right ?? 0}px`,
        '--padding-right-mobile': `${settings?.padding_right_mobile ?? settings?.padding_right ?? 0}px`,
        backgroundColor: settings?.backgroundColor
      } as React.CSSProperties}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between mb-12">
          <div style={{ transform: `translate(${settings?.title_offset_x || 0}px, ${settings?.title_offset_y || 0}px)` }}>
            <EditableText
              as="h2"
              sectionId={id}
              settingKey="title"
              initialValue={settings?.title || "Featured Products"}
              className="text-3xl font-serif text-[#003322] font-bold"
              style={{ color: settings?.titleColor || '#003322' }}
            />
          </div>
          <div style={{ transform: `translate(${settings?.buttonText_offset_x || 0}px, ${settings?.buttonText_offset_y || 0}px)` }}>
            <EditableText
              as="a"
              href="#"
              sectionId={id}
              settingKey="buttonText"
              initialValue={settings?.buttonText || "View All"}
              className="text-[11px] font-bold uppercase tracking-[0.2em] border-b border-[#003322] pb-1 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all"
              style={{ color: settings?.buttonTextColor || '#003322', borderColor: settings?.buttonTextColor || '#003322' }}
            />
          </div>
        </div>

        <div className="flex gap-8 overflow-x-auto pb-12 scrollbar-hide">
          {products.map((prod: any) => (
            <div key={prod.id} className="flex-shrink-0 w-[280px] lg:w-[320px] bg-white group cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500">
              <div className="aspect-[3/4] overflow-hidden relative">
                <img 
                  src={prod.image} 
                  alt={prod.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <button className="absolute bottom-4 right-4 bg-[#003322] text-white p-3 rounded-full opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 shadow-lg hover:bg-[#D4AF37]">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                </button>
              </div>
              <div className="p-6">
                <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400 mb-2 block">{prod.category}</span>
                <h4 className="text-lg font-serif text-[#003322] mb-4 font-bold">{prod.title}</h4>
                <p className="text-[14px] font-bold text-[#D4AF37]">{prod.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
