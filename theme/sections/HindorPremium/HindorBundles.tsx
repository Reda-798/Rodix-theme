'use client'

import React from 'react'
import EditableText from '@/theme/components/editor/inline/EditableText'

interface HindorBundlesProps {
  id?: string
  settings?: any
}

const defaultBundles = [
  { id: '1', title: 'Premium Bundle Title', image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=600&h=800&fit=crop' },
  { id: '2', title: 'Premium Bundle Title', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?w=600&h=800&fit=crop' },
  { id: '3', title: 'Premium Bundle Title', image: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=600&h=800&fit=crop' },
  { id: '4', title: 'Premium Bundle Title', image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&h=800&fit=crop' },
]

export default function HindorBundles({ id = 'bundles', settings }: HindorBundlesProps) {
  const bundles = settings?.bundles || defaultBundles

  return (
    <section 
      className="bg-white pt-[var(--padding-top-mobile)] md:pt-[var(--padding-top-desktop)] pb-[var(--padding-bottom-mobile)] md:pb-[var(--padding-bottom-desktop)] pl-[var(--padding-left-mobile)] md:pl-[var(--padding-left-desktop)] pr-[var(--padding-right-mobile)] md:pr-[var(--padding-right-desktop)]"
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
      <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
        <div style={{ transform: `translate(${settings?.title_offset_x || 0}px, ${settings?.title_offset_y || 0}px)` }}>
          <EditableText
            as="h2"
            sectionId={id}
            settingKey="title"
            initialValue={settings?.title || "Exclusive Premium Bundles"}
            className="text-3xl lg:text-4xl font-serif text-[#003322] mb-16 tracking-[0.1em] font-bold"
            style={{ color: settings?.titleColor || '#003322' }}
          />
        </div>

        <div className={`grid ${settings?.mobile_grid_cols === '2' ? 'grid-cols-2' : 'grid-cols-1'} sm:grid-cols-2 lg:grid-cols-4 gap-8`}>
          {bundles.map((bundle: any) => (
            <div key={bundle.id} className="flex flex-col group cursor-pointer">
              <div className="aspect-[3/4] overflow-hidden mb-6 bg-gray-100 shadow-sm group-hover:shadow-xl transition-shadow duration-500">
                <img 
                  src={bundle.image} 
                  alt={bundle.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col items-center">
                <EditableText
                  as="h3"
                  sectionId={id}
                  settingKey={`bundle_item::${bundle.id}::title`}
                  initialValue={bundle.title}
                  className="text-lg font-serif text-[#003322] mb-6 font-bold group-hover:text-[#D4AF37] transition-colors"
                />
                <button className="bg-[#003322] text-white px-8 py-3 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-[#D4AF37] transition-all duration-300">
                  Discover Bundle
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
