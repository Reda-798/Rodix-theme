'use client'

import React from 'react'
import EditableText from '@/theme/components/editor/inline/EditableText'

interface HindorCategoryGridProps {
  id?: string
  settings?: any
}

export default function HindorCategoryGrid({ id = 'categories', settings }: HindorCategoryGridProps) {
  // padding is read directly from settings now
  
  const categories = settings?.collections || [
    { id: '1', title: 'Category Title', image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&h=800&fit=crop' },
    { id: '2', title: 'Category Title', image: 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=600&h=800&fit=crop' },
    { id: '3', title: 'Category Title', image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&h=800&fit=crop' },
    { id: '4', title: 'Category Title', image: 'https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=600&h=800&fit=crop' },
  ]

  return (
    <section 
      className="bg-white"
      style={{ 
        paddingTop: `${settings?.padding_top ?? 96}px`,
        paddingBottom: `${settings?.padding_bottom ?? 96}px`,
        paddingLeft: `${settings?.padding_left ?? 0}px`,
        paddingRight: `${settings?.padding_right ?? 0}px`,
        backgroundColor: settings?.backgroundColor || '#ffffff'
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat: any) => (
            <div key={cat.id} className="relative aspect-[3/4] group cursor-pointer overflow-hidden bg-gray-100">
              <img 
                src={cat.image} 
                alt={cat.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <EditableText
                    as="h3"
                    sectionId={id}
                    settingKey={`collection_item::${cat.id}::title`}
                    initialValue={cat.title}
                    className="text-white text-xl font-serif tracking-[0.1em] mb-4"
                  />
                </div>
                <button className="bg-white/90 text-[#003322] px-6 py-2 text-[10px] font-bold uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                  Discover Collection
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
