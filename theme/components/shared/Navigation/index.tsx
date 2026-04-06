'use client'

import { useState, useEffect } from 'react'
import { motion, useScroll, AnimatePresence } from 'framer-motion'
import { ShoppingBag, Search, Heart, Menu, X } from 'lucide-react'
import Link from 'next/link'
import { useCartStore } from '@/theme/stores/cartStore'
import { useWishlistStore } from '@/theme/stores/wishlistStore'
import { useUiStore } from '@/theme/stores/uiStore'
import themeConfig from '@/theme/theme.config'
import EditableText from '@/theme/components/editor/inline/EditableText'

interface NavigationProps {
  id?: string
  settings?: any
}

// Size presets
const LOGO_SIZES: Record<string, string> = {
  'Small': '1.25rem',
  'Medium': '1.5rem',
  'Large': '2rem',
  'XL': '2.5rem',
}

const NAV_HEIGHTS: Record<string, string> = {
  'Compact': '3.5rem',
  'Default': '4rem',
  'Large': '5rem',
}

const NAV_FONT_SIZES: Record<string, string> = {
  'Small': '0.75rem',
  'Medium': '0.875rem',
  'Large': '1rem',
}

export default function Navigation({ id = 'header', settings }: NavigationProps) {
  const { scrollY } = useScroll()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isEditorMode, setIsEditorMode] = useState(false)

  const cart = useCartStore((state) => state.cart)
  const items_count = cart?.items?.reduce((sum, item) => sum + item.quantity, 0) || 0
  const wishlistCount = useWishlistStore((state) => state.items.length)
  
  const { openSearch, isMobileMenuOpen, openMobileMenu, closeMobileMenu } = useUiStore()
  const { openCart } = useCartStore()

  useEffect(() => {
    return scrollY.on('change', (latest) => {
      setIsScrolled(latest > 50)
    })
  }, [scrollY])

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const isEditor = new URLSearchParams(window.location.search).get('editor') === 'true'
      setIsEditorMode(isEditor)
    }
  }, [])

  const transparent_on_hero = settings?.transparentOnHero ?? themeConfig.header.transparent_on_hero

  // Dynamic colors from settings (with CSS variable fallbacks)
  const headerBgColor = settings?.headerBgColor || null
  const navTextColor = settings?.navTextColor || null
  const navHoverColor = settings?.navHoverColor || null
  const iconColor = settings?.iconColor || null

  // Compute background color
  const backgroundColor = headerBgColor
    ? headerBgColor
    : (isScrolled || !transparent_on_hero)
      ? 'var(--color-background)'
      : 'transparent'

  const boxShadow = isScrolled 
    ? '0 1px 20px rgba(44,24,16,0.08)' 
    : 'none'

  // Dynamic sizing
  const logoSize = LOGO_SIZES[settings?.logoSize || 'Medium'] || '1.5rem'
  const navHeight = settings?.header_height ? `${settings.header_height}px` : (NAV_HEIGHTS[settings?.navHeight || 'Default'] || '4rem')
  const navFontSize = NAV_FONT_SIZES[settings?.navFontSize || 'Medium'] || '0.875rem'

  // Padding from settings
  const padding = settings?.padding || { top: 0, right: 0, bottom: 0, left: 0 }

  const isSticky = settings?.sticky ?? true

  // Handle click on the header area to activate D-Pad
  const handleHeaderClick = (e: React.MouseEvent) => {
    if (!isEditorMode) return
    // Don't override editable text clicks
    const target = e.target as HTMLElement
    if (target.closest('[contenteditable]')) return
    
    e.stopPropagation()
    // Tell the D-Pad inside this iframe to activate
    window.dispatchEvent(new CustomEvent('section-active', { detail: { sectionId: id } }))
    // Tell the parent editor to select this section
    window.parent.postMessage(
      { type: 'SECTION_SELECTED_FROM_IFRAME', sectionId: id },
      '*'
    )
  }

  // Text color for links
  const linkColor = navTextColor || 'var(--color-text-primary)'
  const linkHoverColor = navHoverColor || 'var(--color-primary)'
  const icColor = iconColor || 'var(--color-text-primary)'

  return (
    <>
      <motion.header
        className={`${isSticky ? "sticky top-0 w-full z-50" : "relative w-full z-50"} ${isEditorMode ? 'cursor-pointer' : ''}`}
        initial={{ backgroundColor: transparent_on_hero ? 'transparent' : (headerBgColor || 'var(--color-background)'), boxShadow: 'none' }}
        animate={{ backgroundColor, boxShadow }}
        transition={{ duration: 0.3 }}
        onClick={handleHeaderClick}
        style={{
          paddingTop: `${padding.top}px`,
          paddingBottom: `${padding.bottom}px`,
          paddingLeft: `${padding.left}px`,
          paddingRight: `${padding.right}px`,
        }}
      >
        <nav
          className="container-theme flex items-center justify-between"
          style={{ height: navHeight }}
        >
          {/* Left: Desktop Nav Links */}
          <div className="hidden md:flex items-center" style={{ gap: `${settings?.gap ?? 24}px` }}>
            {(settings?.nav_links || []).map((link: any) => (
              <div 
                key={link.id}
                style={{
                  transform: `translate(${link.offset_x || 0}px, ${link.offset_y || 0}px)`,
                  transition: 'transform 0.1s ease-out'
                }}
              >
                {isEditorMode ? (
                  <EditableText
                    as="span"
                    sectionId={id}
                    settingKey={`nav_link::${link.id}`}
                    initialValue={link.label}
                    className="font-medium transition-colors cursor-text whitespace-nowrap"
                    style={{
                      color: linkColor,
                      fontSize: navFontSize,
                    }}
                    onMouseEnter={(e: React.MouseEvent<HTMLElement>) => { e.currentTarget.style.color = linkHoverColor }}
                    onMouseLeave={(e: React.MouseEvent<HTMLElement>) => { e.currentTarget.style.color = linkColor }}
                  />
                ) : (
                  <Link
                    href={link.href || '#'}
                    className="font-medium transition-colors whitespace-nowrap"
                    style={{
                      color: linkColor,
                      fontSize: navFontSize,
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = linkHoverColor }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = linkColor }}
                  >
                    {link.label}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Left: Mobile Menu Button */}
          <div className="flex md:hidden items-center">
            <button onClick={openMobileMenu} aria-label="Open menu">
              <Menu className="w-6 h-6" style={{ color: icColor }} />
            </button>
          </div>

          {/* Center: Logo */}
          <div 
            className="absolute left-1/2 md:static"
            style={{
              transform: `translateX(-50%) translate(${settings?.logo_text_offset_x || 0}px, ${settings?.logo_text_offset_y || 0}px)`,
              transition: 'transform 0.1s ease-out',
              willChange: 'transform'
            } as React.CSSProperties}
          >
            {/* Note: md:static will remove the absolute positioning on desktop, so translateX(-50%) will have no effect on desktop, which is what we want. */}
            {settings?.logo_type === 'image' ? (
              <div onClick={handleHeaderClick} className="cursor-pointer">
                {settings?.logo_image ? (
                  <img 
                    src={settings.logo_image} 
                    alt={settings?.logo_text || 'Logo'} 
                    style={{ height: logoSize, width: 'auto', objectFit: 'contain' }}
                  />
                ) : (
                  <div className="w-24 h-8 bg-gray-100 rounded flex items-center justify-center text-[10px] text-gray-400 border border-dashed border-gray-300">
                    No Logo Image
                  </div>
                )}
              </div>
            ) : (
              isEditorMode ? (
                // In editor: direct EditableText, no Link (prevents navigation)
                <EditableText
                  as="span"
                  sectionId={id}
                  settingKey="logo_text"
                  initialValue={settings?.logo_text || 'RODIX'}
                  className="font-heading tracking-wide"
                  style={{
                    color: settings?.logoColor || navTextColor || 'var(--color-text-primary)',
                    fontSize: logoSize,
                  }}
                />
              ) : (
                <Link
                  href="/"
                  className="font-heading tracking-wide"
                  style={{
                    color: settings?.logoColor || navTextColor || 'var(--color-text-primary)',
                    fontSize: logoSize,
                  }}
                >
                  {settings?.logo_text || 'RODIX'}
                </Link>
              )
            )}
          </div>

          {/* Right: Icons */}
          <div className="flex items-center gap-3 md:gap-5">
            <button onClick={openSearch} aria-label="Search" style={{ color: icColor }}>
              <Search className="w-5 h-5 md:w-6 md:h-6" />
            </button>
            <Link href="/wishlist" aria-label="Wishlist" className="relative" style={{ color: icColor }}>
              <Heart className="w-5 h-5 md:w-6 md:h-6" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[var(--color-primary)] text-[var(--color-surface)] text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>
            <button onClick={openCart} aria-label="Cart" className="relative" style={{ color: icColor }}>
              <ShoppingBag className="w-5 h-5 md:w-6 md:h-6" />
              {items_count > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[var(--color-primary)] text-[var(--color-surface)] text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                  {items_count}
                </span>
              )}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-[var(--color-background)] md:hidden flex flex-col"
          >
            <div className="flex justify-end p-4">
              <button onClick={closeMobileMenu} aria-label="Close menu">
                <X className="w-8 h-8 text-[var(--color-text-primary)]" />
              </button>
            </div>
            <nav className="flex flex-col gap-6 p-8 text-2xl font-heading">
              {(settings?.nav_links || []).map((link: any) => (
                <Link key={link.id} href={link.href || '#'} onClick={closeMobileMenu}>
                  {link.label}
                </Link>
              ))}
              {(settings?.nav_links || []).length === 0 && (
                <p className="text-sm text-gray-400 italic">No links added yet.</p>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
