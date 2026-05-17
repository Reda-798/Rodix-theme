'use client'

import React from 'react'
import EditableText from '@/theme/components/editor/inline/EditableText'

interface PremiumCategoryScrollerProps {
  id?: string
  settings?: any
}

export default function PremiumCategoryScroller({ id = 'categories', settings }: PremiumCategoryScrollerProps) {
  const padding = settings?.padding || { top: 96, right: 0, bottom: 96, left: 0 }
  
  const categories = settings?.collections || [
    { id: '1', title: 'Body', image: 'https://images.unsplash.com/photo-1590439472301-3943a744f9cb?w=400&h=400&fit=crop' },
    { id: '2', title: 'Home', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&h=400&fit=crop' },
    { id: '3', title: 'Beauty', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?w=400&h=400&fit=crop' },
    { id: '4', title: 'Gift Sets', image: 'https://images.unsplash.com/photo-1549465220-1d8c9d9c67cf?w=400&h=400&fit=crop' },
    { id: '5', title: 'Men', image: 'https://images.unsplash.com/photo-1614859130004-8fe09017bc4d?w=400&h=400&fit=crop' },
    { id: '6', title: 'New In', image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop' },
  ]

  return (
    <section 
      className="bg-white"
      style={{ 
        paddingTop: `${padding.top}px`,
        paddingBottom: `${padding.bottom}px`,
        paddingLeft: `${padding.left}px`,
        paddingRight: `${padding.right}px`,
        backgroundColor: settings?.backgroundColor
      }}
    >
      <div className="px-6 lg:px-12 max-w-[1800px] mx-auto">
        <div style={{ transform: `translate(${settings?.title_offset_x || 0}px, ${settings?.title_offset_y || 0}px)` }}>
          <EditableText
            as="h3"
            sectionId={id}
            settingKey="title"
            initialValue={settings?.title || "Explore Rituals"}
            className="text-2xl font-serif tracking-[0.1em] mb-12 text-[#1a1919]"
            style={{ 
              color: settings?.titleColor || '#1a1919',
              fontSize: settings?.title_font_size ? `${settings.title_font_size}px` : undefined,
              fontWeight: settings?.title_weight || 'normal',
              textAlign: settings?.title_align as any || 'left'
            }}
          />
        </div>
        
        <div 
          className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide"
          style={{ gap: `${settings?.gap ?? 24}px` }}
        >
          {categories.map((cat: any) => (
            <div key={cat.id} className="flex-shrink-0 group cursor-pointer text-center w-[160px] lg:w-[220px]">
              <div className="relative aspect-square overflow-hidden mb-6">
                <img 
                  src={cat.image} 
                  alt={cat.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <EditableText
                as="span"
                sectionId={id}
                settingKey={`collection_item::${cat.id}::title`}
                initialValue={cat.title}
                className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#1a1919] group-hover:text-[#c5a36c] transition-colors"
                style={{ 
                  color: settings?.itemTextColor || '#1a1919',
                  fontSize: settings?.item_font_size ? `${settings.item_font_size}px` : undefined,
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
