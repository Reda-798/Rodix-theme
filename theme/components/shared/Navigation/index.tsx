'use client'

import { useState, useEffect } from 'react'
import { motion, useScroll, AnimatePresence } from 'framer-motion'
import { 
  ShoppingBag, 
  Search, 
  Heart, 
  Menu, 
  X, 
  User, 
  Settings, 
  Bell, 
  Mail, 
  Phone,
  Trash2,
  Package,
  Home,
  MessageSquare,
  Globe
} from 'lucide-react'
import Link from 'next/link'
import { useCartStore } from '@/theme/stores/cartStore'
import { useWishlistStore } from '@/theme/stores/wishlistStore'
import { useUiStore } from '@/theme/stores/uiStore'
import themeConfig from '@/theme/theme.config'
import EditableText from '@/theme/components/editor/inline/EditableText'
import CustomFieldsRenderer from '@/theme/components/editor/inline/CustomFieldsRenderer'
import { useIframeModeStore } from '@/theme/stores/iframeModeStore'

// Map of names to Lucide icons for professional rendering
const LUCIDE_ICONS: Record<string, any> = {
  'Search': Search,
  'Heart': Heart,
  'ShoppingBag': ShoppingBag,
  'User': User,
  'Menu': Menu,
  'Settings': Settings,
  'Bell': Bell,
  'Mail': Mail,
  'Phone': Phone,
  'Trash2': Trash2,
  'Package': Package,
  'Home': Home,
  'MessageSquare': MessageSquare,
  'Globe': Globe,
  'X': X
}

const IconRenderer = ({ icon, className, style }: { icon: string, className?: string, style?: any }) => {
  if (icon?.startsWith('lucide:')) {
    const name = icon.split(':')[1]
    const LucideIcon = LUCIDE_ICONS[name]
    if (LucideIcon) return <LucideIcon className={className} style={style} />
  }
  return <span className={className} style={style}>{icon || '✨'}</span>
}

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
  const { isEditorMode, viewMode } = useIframeModeStore()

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
  const presetLogoSize = LOGO_SIZES[settings?.logoSize || 'Medium'] || '1.5rem'
  const explicitLogoSize = settings?.logo_size_px ? `${settings.logo_size_px}px` : presetLogoSize
  const logoSize = explicitLogoSize
  const navHeight = settings?.header_height ? `${settings.header_height}px` : (NAV_HEIGHTS[settings?.navHeight || 'Default'] || '4rem')
  const navFontSize = NAV_FONT_SIZES[settings?.navFontSize || 'Medium'] || '0.875rem'

  // We explicitly ignore vertical padding to respect the strict header height control
  const padding = { 
    top: 0, 
    right: settings?.padding?.right || 0, 
    bottom: 0, 
    left: settings?.padding?.left || 0 
  }

  const isSticky = settings?.sticky ?? true

  // Handle click on the header area to activate D-Pad
  const handleHeaderClick = (e: React.MouseEvent) => {
    if (!isEditorMode || viewMode !== 'edit') return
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
        className={`${isSticky ? "sticky top-0 w-full z-50" : "relative w-full z-50"} ${(isEditorMode && viewMode === 'edit') ? 'cursor-pointer' : ''}`}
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
                {isEditorMode && viewMode === 'edit' ? (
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
            className="absolute left-1/2"
            style={{
              transform: `translateX(-50%) translate(${settings?.logo_text_offset_x || 0}px, ${settings?.logo_text_offset_y || 0}px)`,
              transition: 'transform 0.1s ease-out',
              willChange: 'transform'
            } as React.CSSProperties}
          >
            {settings?.logo_type === 'image' ? (
              <div 
                onClick={(e) => {
                  if (isEditorMode && viewMode === 'edit') {
                    e.stopPropagation()
                    window.dispatchEvent(new CustomEvent('section-active', { detail: { sectionId: id, settingKey: 'logo_text' } }))
                  }
                }} 
                className="cursor-pointer inline-block"
              >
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
              isEditorMode && viewMode === 'edit' ? (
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

          {/* Right: Dynamic Utility Icons Library */}
          <div className="flex items-center gap-3 md:gap-5">
            {(settings?.utility_icons || []).map((icon: any) => {
              const handleAction = (e: React.MouseEvent) => {
                if (isEditorMode && viewMode === 'edit') {
                  // Activate D-Pad if not clicking an editable text directly
                  const target = e.target as HTMLElement
                  if (target.closest('[contenteditable]')) return
                  e.stopPropagation()
                  window.dispatchEvent(new CustomEvent('section-active', { 
                    detail: { sectionId: id, settingKey: `utility_icon::${icon.id}` } 
                  }))
                  return
                }

                if (icon.type === 'search') openSearch()
                else if (icon.type === 'cart') openCart()
              }

              const content = (
                <div 
                  className="relative flex items-center justify-center group"
                  style={{
                    transform: `translate(${icon.offset_x || 0}px, ${icon.offset_y || 0}px)`,
                    transition: 'transform 0.1s ease-out'
                  }}
                >
                  {(isEditorMode && viewMode === 'edit') ? (
                    <div className="flex items-center justify-center">
                      <IconRenderer 
                        icon={icon.icon} 
                        className="w-5 h-5 md:w-6 md:h-6 font-bold" 
                      />
                      {/* Hidden EditableText to allow manual string editing if needed, but primarily we will use the picker */}
                      <div className="sr-only">
                        <EditableText
                          as="span"
                          sectionId={id}
                          settingKey={`utility_icon::${icon.id}`}
                          initialValue={icon.icon}
                        />
                      </div>
                    </div>
                  ) : (
                    <IconRenderer 
                      icon={icon.icon} 
                      className="w-5 h-5 md:w-6 md:h-6" 
                    />
                  )}

                  {/* Badge for cart */}
                  {icon.type === 'cart' && items_count > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 bg-primary text-white text-[9px] w-3.5 h-3.5 rounded-full flex items-center justify-center shadow-sm font-black animate-in fade-in zoom-in duration-300">
                      {items_count}
                    </span>
                  )}
                  {/* Badge for wishlist */}
                  {icon.type === 'wishlist' && wishlistCount > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 bg-primary text-white text-[9px] w-3.5 h-3.5 rounded-full flex items-center justify-center shadow-sm font-black">
                      {wishlistCount}
                    </span>
                  )}
                </div>
              )

              if (isEditorMode && viewMode === 'edit') {
                return (
                  <button key={icon.id} onClick={handleAction} style={{ color: icColor }} className="hover:scale-110 transition-transform">
                    {content}
                  </button>
                )
              }

              if (icon.type === 'wishlist') {
                return (
                  <Link key={icon.id} href="/wishlist" style={{ color: icColor }} className="hover:scale-110 transition-transform">
                    {content}
                  </Link>
                )
              }

              if (icon.type === 'custom' && icon.href) {
                return (
                  <Link key={icon.id} href={icon.href} style={{ color: icColor }} className="hover:scale-110 transition-transform">
                    {content}
                  </Link>
                )
              }

              return (
                <button key={icon.id} onClick={handleAction} style={{ color: icColor }} className="hover:scale-110 transition-transform">
                  {content}
                </button>
              )
            })}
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

      {/* Universal Custom Fields */}
      <CustomFieldsRenderer sectionId={id} fields={settings?.custom_fields} />
    </>
  )
}
