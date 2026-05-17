'use client'

import React from 'react'
import { ArrowRight } from 'lucide-react'
import EditableText from '@/theme/components/editor/inline/EditableText'

interface PremiumFooterProps {
  id?: string
  settings?: any
}

export default function PremiumFooter({ id = 'footer', settings }: PremiumFooterProps) {
  const padding = settings?.padding || { top: 96, right: 0, bottom: 48, left: 0 }

  return (
    <footer 
      className="bg-[#1a1919] text-white"
      style={{ 
        paddingTop: `${padding.top}px`,
        paddingBottom: `${padding.bottom}px`,
        paddingLeft: `${padding.left}px`,
        paddingRight: `${padding.right}px`,
        backgroundColor: settings?.backgroundColor || '#1a1919'
      }}
    >
      <div className="px-6 lg:px-12 max-w-[1800px] mx-auto">
        {/* Newsletter & Socials */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24 items-start">
          <div>
            <div style={{ transform: `translate(${settings?.newsletter_title_offset_x || 0}px, ${settings?.newsletter_title_offset_y || 0}px)` }}>
              <EditableText
                as="h3"
                sectionId={id}
                settingKey="newsletter_title"
                initialValue={settings?.newsletter_title || "Join our community"}
                className="text-2xl font-serif tracking-[0.1em] mb-6"
                style={{ color: settings?.newsletterTitleColor || '#ffffff' }}
              />
            </div>
            <div style={{ transform: `translate(${settings?.newsletter_desc_offset_x || 0}px, ${settings?.newsletter_desc_offset_y || 0}px)` }}>
              <EditableText
                as="p"
                sectionId={id}
                settingKey="newsletter_description"
                initialValue={settings?.newsletter_description || "Sign up for our newsletter to receive updates on new arrivals, exclusive offers, and soulful living tips."}
                className="text-white/60 text-sm mb-8 font-light max-w-sm"
                style={{ color: settings?.newsletterDescColor || 'rgba(255,255,255,0.6)' }}
              />
            </div>
            <form className="flex border-b border-white/20 pb-4 max-w-md group focus-within:border-white transition-colors">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="bg-transparent border-none outline-none flex-1 text-sm placeholder:text-white/40 placeholder:uppercase placeholder:tracking-[0.1em]"
              />
              <button type="submit" className="text-white/60 group-hover:text-white transition-colors">
                <ArrowRight size={20} />
              </button>
            </form>
          </div>
          
          <div className="flex flex-col lg:items-end">
            <h3 className="text-xl font-serif tracking-[0.1em] mb-8">Follow us</h3>
            <div className="flex gap-8">
              <a href="#" className="hover:text-[#c5a36c] transition-colors" aria-label="Instagram">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="#" className="hover:text-[#c5a36c] transition-colors" aria-label="Facebook">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a href="#" className="hover:text-[#c5a36c] transition-colors" aria-label="Twitter">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
              </a>
              <a href="#" className="hover:text-[#c5a36c] transition-colors" aria-label="Youtube">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.42a2.78 2.78 0 0 0-1.94 2C1 8.11 1 12 1 12s0 3.89.46 5.58a2.78 2.78 0 0 0 1.94 2c1.72.42 8.6.42 8.6.42s6.88 0 8.6-.42a2.78 2.78 0 0 0 1.94-2C23 15.89 23 12 23 12s0-3.89-.46-5.58z"></path><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"></polygon></svg>
              </a>
            </div>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-12 mb-24">
          <div className="col-span-2 lg:col-span-1">
            <EditableText
              as="h1"
              sectionId={id}
              settingKey="logo_text"
              initialValue={settings?.logo_text || "RITUALS"}
              className="text-2xl font-serif tracking-[0.2em] font-light mb-8"
              style={{ color: settings?.logoColor || '#ffffff' }}
            />
          </div>
          
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.25em] font-bold mb-8 text-[#c5a36c]">Customer Service</h4>
            <ul className="flex flex-col gap-4 text-[11px] font-medium tracking-[0.1em] text-white/70">
              <li><a href="#" className="hover:text-white transition-colors">Help</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Delivery</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Returns</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Store Locator</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-[0.25em] font-bold mb-8 text-[#c5a36c]">Our Brand</h4>
            <ul className="flex flex-col gap-4 text-[11px] font-medium tracking-[0.1em] text-white/70">
              <li><a href="#" className="hover:text-white transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sustainability</a></li>
              <li><a href="#" className="hover:text-white transition-colors">B Corp</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Magazine</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-[0.25em] font-bold mb-8 text-[#c5a36c]">Quick Links</h4>
            <ul className="flex flex-col gap-4 text-[11px] font-medium tracking-[0.1em] text-white/70">
              <li><a href="#" className="hover:text-white transition-colors">Gift Cards</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Memberships</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Store Events</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Product Safety</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-[0.25em] font-bold mb-8 text-[#c5a36c]">Legal</h4>
            <ul className="flex flex-col gap-4 text-[11px] font-medium tracking-[0.1em] text-white/70">
              <li><a href="#" className="hover:text-white transition-colors">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Tier */}
        <div className="border-t border-white/10 pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <EditableText
            as="p"
            sectionId={id}
            settingKey="copyright"
            initialValue={settings?.copyright || "© 2026 Rituals Cosmetics. All Rights Reserved."}
            className="text-[10px] uppercase tracking-[0.2em] text-white/40"
          />
          <div className="flex gap-6">
            <img src="https://img.icons8.com/color/48/visa.png" alt="Visa" className="h-6 opacity-60 grayscale hover:grayscale-0 transition-all" />
            <img src="https://img.icons8.com/color/48/mastercard.png" alt="Mastercard" className="h-6 opacity-60 grayscale hover:grayscale-0 transition-all" />
            <img src="https://img.icons8.com/color/48/paypal.png" alt="Paypal" className="h-6 opacity-60 grayscale hover:grayscale-0 transition-all" />
            <img src="https://img.icons8.com/color/48/apple-pay.png" alt="Apple Pay" className="h-6 opacity-60 grayscale hover:grayscale-0 transition-all" />
          </div>
        </div>
      </div>
    </footer>
  )
}
