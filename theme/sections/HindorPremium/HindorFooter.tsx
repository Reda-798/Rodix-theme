'use client'

import React from 'react'
import EditableText from '@/theme/components/editor/inline/EditableText'

interface HindorFooterProps {
  id?: string
  settings?: any
}

export default function HindorFooter({ id = 'footer', settings }: HindorFooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer 
      className="bg-white border-t border-gray-100 pt-[var(--padding-top-mobile)] md:pt-[var(--padding-top-desktop)] pb-[var(--padding-bottom-mobile)] md:pb-[var(--padding-bottom-desktop)] pl-[var(--padding-left-mobile)] md:pl-[var(--padding-left-desktop)] pr-[var(--padding-right-mobile)] md:pr-[var(--padding-right-desktop)]"
      style={{ 
        '--padding-top-desktop': `${settings?.padding_top ?? 96}px`,
        '--padding-top-mobile': `${settings?.padding_top_mobile ?? settings?.padding_top ?? 96}px`,
        '--padding-bottom-desktop': `${settings?.padding_bottom ?? 48}px`,
        '--padding-bottom-mobile': `${settings?.padding_bottom_mobile ?? settings?.padding_bottom ?? 48}px`,
        '--padding-left-desktop': `${settings?.padding_left ?? 0}px`,
        '--padding-left-mobile': `${settings?.padding_left_mobile ?? settings?.padding_left ?? 0}px`,
        '--padding-right-desktop': `${settings?.padding_right ?? 0}px`,
        '--padding-right-mobile': `${settings?.padding_right_mobile ?? settings?.padding_right ?? 0}px`,
        backgroundColor: settings?.backgroundColor || '#ffffff'
      } as React.CSSProperties}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          {/* Logo & About */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <div style={{ transform: `translate(${settings?.logo_text_offset_x || 0}px, ${settings?.logo_text_offset_y || 0}px)` }}>
              <EditableText
                as="h2"
                sectionId={id}
                settingKey="logo_text"
                initialValue={settings?.logo_text || "HINDOR"}
                className="text-2xl font-serif tracking-[0.2em] font-bold text-[#003322] mb-8"
                style={{ color: settings?.logoColor || '#003322' }}
              />
            </div>
            
            <div style={{ transform: `translate(${settings?.description_offset_x || 0}px, ${settings?.description_offset_y || 0}px)` }}>
              <EditableText
                as="p"
                sectionId={id}
                settingKey="description"
                initialValue={settings?.description || "This is a placeholder for your brand description. Highlight your values and unique approach to cosmetics."}
                className="text-gray-500 text-sm leading-relaxed mb-8 font-light"
                style={{ color: settings?.descriptionColor || '#6b7280' }}
              />
            </div>

            <div className="flex gap-6">
              <a href="#" className="text-[#003322] hover:text-[#D4AF37] transition-colors" aria-label="Instagram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="#" className="text-[#003322] hover:text-[#D4AF37] transition-colors" aria-label="Facebook">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a href="#" className="text-[#003322] hover:text-[#D4AF37] transition-colors" aria-label="Twitter">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#003322] mb-8">Collections</h4>
            <ul className="flex flex-col gap-4 text-[13px] text-gray-500 font-light tracking-wide">
              <li><a href="#" className="hover:text-[#003322] transition-colors">Best Sellers</a></li>
              <li><a href="#" className="hover:text-[#003322] transition-colors">New Arrivals</a></li>
              <li><a href="#" className="hover:text-[#003322] transition-colors">Gift Sets</a></li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#003322] mb-8">Customer Care</h4>
            <ul className="flex flex-col gap-4 text-[13px] text-gray-500 font-light tracking-wide">
              <li><a href="#" className="hover:text-[#003322] transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-[#003322] transition-colors">FAQs</a></li>
              <li><a href="#" className="hover:text-[#003322] transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#003322] mb-8">Company</h4>
            <ul className="flex flex-col gap-4 text-[13px] text-gray-500 font-light tracking-wide">
              <li><a href="#" className="hover:text-[#003322] transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-[#003322] transition-colors">Sustainability</a></li>
              <li><a href="#" className="hover:text-[#003322] transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Tier */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-gray-100 gap-8">
          <EditableText
            as="p"
            sectionId={id}
            settingKey="copyright"
            initialValue={settings?.copyright || "© 2026 Premium Theme Builder. All Rights Reserved."}
            className="text-[10px] uppercase tracking-[0.2em] text-gray-400"
          />
          
          <button 
            onClick={scrollToTop}
            className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#003322] font-bold hover:text-[#D4AF37] transition-colors"
          >
            Back to Top 
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6"/></svg>
          </button>
        </div>
      </div>
    </footer>
  )
}
