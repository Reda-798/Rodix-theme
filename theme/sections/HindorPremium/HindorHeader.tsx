'use client'

import React, { useState, useEffect } from 'react'
import { cn } from '@/lib/utils'
import EditableText from '@/theme/components/editor/inline/EditableText'
import { useEditorStore } from '@/theme/stores/useEditorStore'
import { Search, Heart, ShoppingBag, User, Menu, Settings, Bell, Mail, Phone, Trash2, Box, Home, MessageSquare, Globe, X } from 'lucide-react'

interface HindorHeaderProps {
  id?: string
  settings?: any
}

export default function HindorHeader({ id = 'header', settings }: HindorHeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { activeDevice } = useEditorStore()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // padding is read directly from settings now
  return (
    <header 
      className={cn(
        "fixed top-0 left-0 w-full z-[100] transition-all duration-500",
        isScrolled ? "bg-[#003322] shadow-lg py-3" : "bg-transparent py-6",
        !isScrolled && "h-[var(--header-height-mobile)] md:h-[var(--header-height-desktop)]",
        "pt-[var(--padding-top-mobile)] md:pt-[var(--padding-top-desktop)] pb-[var(--padding-bottom-mobile)] md:pb-[var(--padding-bottom-desktop)] pl-[var(--padding-left-mobile)] md:pl-[var(--padding-left-desktop)] pr-[var(--padding-right-mobile)] md:pr-[var(--padding-right-desktop)]"
      )}
      style={{ 
        backgroundColor: isScrolled ? undefined : settings?.headerBgColor,
        '--header-height-desktop': `${settings?.header_height ?? 64}px`,
        '--header-height-mobile': `${settings?.header_height_mobile ?? settings?.header_height ?? 64}px`,
        '--padding-top-desktop': `${settings?.padding_top ?? 0}px`,
        '--padding-top-mobile': `${settings?.padding_top_mobile ?? settings?.padding_top ?? 0}px`,
        '--padding-bottom-desktop': `${settings?.padding_bottom ?? 0}px`,
        '--padding-bottom-mobile': `${settings?.padding_bottom_mobile ?? settings?.padding_bottom ?? 0}px`,
        '--padding-left-desktop': `${settings?.padding_left ?? 0}px`,
        '--padding-left-mobile': `${settings?.padding_left_mobile ?? settings?.padding_left ?? 0}px`,
        '--padding-right-desktop': `${settings?.padding_right ?? 0}px`,
        '--padding-right-mobile': `${settings?.padding_right_mobile ?? settings?.padding_right ?? 0}px`
      } as React.CSSProperties}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
        {/* Left: Utility Icons */}
        <div className="flex-1 relative h-10">
          {(settings?.utility_icons || [
            { id: 'search', icon: 'search' },
            { id: 'cart', icon: 'cart' }
          ]).map((iconItem: any, index: number) => (
            <div 
              key={iconItem.id}
              style={{ position: 'absolute', top: '50%', left: `${index * 40}px`, transform: `translate(${iconItem.offset_x || 0}px, calc(-50% + ${iconItem.offset_y || 0}px))` }}
            >
              <EditableText
                as="button"
                sectionId={id}
                settingKey={`utility_icon::${iconItem.id}`}
                className="text-white hover:text-[#D4AF37] transition-colors relative flex items-center justify-center"
                style={{ 
                  color: isScrolled ? undefined : settings?.iconColor,
                  fontSize: iconItem.font_size ? `${iconItem.font_size}px` : '20px',
                  width: iconItem.font_size ? `${iconItem.font_size}px` : '20px',
                  height: iconItem.font_size ? `${iconItem.font_size}px` : '20px'
                }}
                initialValue={(() => {
                  let SelectedIcon = null;
                  let iconStr = iconItem.icon || 'search';

                  if (iconStr.startsWith('lucide:')) {
                    const name = iconStr.split(':')[1];
                    const LUCIDE_MAP: Record<string, any> = {
                      Search, Heart, ShoppingBag, User, Menu, Settings, Bell, Mail, Phone, Trash2, Box, Home, MessageSquare, Globe, X
                    };
                    SelectedIcon = LUCIDE_MAP[name];
                  } else {
                    const IconMap: Record<string, any> = {
                      search: Search, heart: Heart, cart: ShoppingBag, user: User, menu: Menu, settings: Settings, bell: Bell, mail: Mail, phone: Phone, trash: Trash2, box: Box, home: Home, message: MessageSquare, globe: Globe, x: X
                    };
                    SelectedIcon = IconMap[iconStr.toLowerCase()];
                  }
                  
                  return (
                    <div className="relative flex items-center justify-center w-full h-full">
                      {SelectedIcon ? <SelectedIcon size="100%" strokeWidth={1.5} /> : <span className="text-[1.2em] leading-none">{iconStr}</span>}
                      {(iconItem.type === 'cart' || iconStr === 'cart') && (
                        <span className="absolute -top-1 -right-2 bg-[#D4AF37] text-[#003322] text-[8px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                          0
                        </span>
                      )}
                    </div>
                  );
                })()}
              />
            </div>
          ))}
        </div>

        {/* Center: Logo */}
        <div 
          className="flex-shrink-0"
          style={{
            transform: `translate(${getResponsiveSetting(settings, 'logo_text_offset_x', activeDevice) || 0}px, ${getResponsiveSetting(settings, 'logo_text_offset_y', activeDevice) || 0}px)`,
          }}
        >
          <EditableText
            as="h1"
            sectionId={id}
            settingKey="logo_text"
            className="text-2xl lg:text-3xl font-serif text-white tracking-[0.2em]"
            style={{ 
              color: isScrolled ? undefined : getResponsiveSetting(settings, 'logoColor', activeDevice),
              fontSize: getResponsiveSetting(settings, 'logo_size_px', activeDevice) ? `${getResponsiveSetting(settings, 'logo_size_px', activeDevice)}px` : undefined,
              fontWeight: getResponsiveSetting(settings, 'logo_text_weight', activeDevice) || 'bold',
              fontStyle: getResponsiveSetting(settings, 'logo_text_style', activeDevice) || 'normal',
              textDecoration: getResponsiveSetting(settings, 'logo_text_decoration', activeDevice) || 'none',
              textAlign: getResponsiveSetting(settings, 'logo_text_align', activeDevice) || 'left'
            }}
            initialValue={getResponsiveSetting(settings, 'logo_text', activeDevice) || "HINDOR"}
          />
        </div>

        {/* Right: Navigation */}
        <div className="flex items-center justify-end flex-1">
          <nav className="hidden md:flex items-center gap-10 text-[11px] uppercase tracking-[0.2em] text-white">
            {(settings?.nav_links || [
              { id: '1', label: 'Home' },
              { id: '2', label: 'Products' },
              { id: '3', label: 'About' },
              { id: '4', label: 'Contact' }
            ]).map((link: any) => (
              <div 
                key={link.id}
                style={{ transform: `translate(${link.offset_x || 0}px, ${link.offset_y || 0}px)` }}
              >
                <EditableText
                  as="a"
                  href="#"
                  sectionId={id}
                  settingKey={`nav_link::${link.id}`}
                  className="hover:text-[#D4AF37] transition-colors"
                  initialValue={link.label}
                  style={{ 
                    color: isScrolled ? undefined : settings?.navTextColor,
                    fontSize: link.font_size ? `${link.font_size}px` : undefined,
                    fontWeight: link.weight || 'bold',
                    fontStyle: link.style || 'normal',
                    textDecoration: link.decoration || 'none',
                    textAlign: link.align || 'center'
                  }}
                />
              </div>
            ))}
          </nav>
          
          <button 
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="18" x2="20" y2="18"/></svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 bg-[#003322] z-[99] flex flex-col items-center justify-center gap-8">
          <nav className="flex flex-col items-center gap-8 text-lg font-bold uppercase tracking-[0.3em] text-white">
            <a href="#" onClick={() => setIsMobileMenuOpen(false)}>Home</a>
            <a href="#" onClick={() => setIsMobileMenuOpen(false)}>Products</a>
            <a href="#" onClick={() => setIsMobileMenuOpen(false)}>About</a>
            <a href="#" onClick={() => setIsMobileMenuOpen(false)}>Contact</a>
          </nav>
        </div>
      )}
    </header>
  )
}
