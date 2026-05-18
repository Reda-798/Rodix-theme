'use client';

import React, { useState, useEffect } from 'react'
import { useEditorStore } from '@/theme/stores/useEditorStore'
import Hero from '@/theme/sections/Hero'
import TrustBadges from '@/theme/sections/TrustBadges'
import FeaturedProducts from '@/theme/sections/FeaturedProducts'
import CollectionBanner from '@/theme/sections/CollectionBanner'
import NewsletterSignup from '@/theme/sections/NewsletterSignup'
import AnnouncementBar from '@/theme/components/shared/AnnouncementBar'
import Navigation from '@/theme/components/shared/Navigation'
import Footer from '@/theme/components/shared/Footer'
import PremiumHeader from '@/theme/sections/RitualsPremium/PremiumHeader'
import PremiumHero from '@/theme/sections/RitualsPremium/PremiumHero'
import PremiumCategoryScroller from '@/theme/sections/RitualsPremium/PremiumCategoryScroller'
import PremiumProductCarousel from '@/theme/sections/RitualsPremium/PremiumProductCarousel'
import PremiumContentBlock from '@/theme/sections/RitualsPremium/PremiumContentBlock'
import PremiumFooter from '@/theme/sections/RitualsPremium/PremiumFooter'
import HindorHeader from '@/theme/sections/HindorPremium/HindorHeader'
import HindorHero from '@/theme/sections/HindorPremium/HindorHero'
import HindorBrandStory from '@/theme/sections/HindorPremium/HindorBrandStory'
import HindorCategoryGrid from '@/theme/sections/HindorPremium/HindorCategoryGrid'
import HindorBundles from '@/theme/sections/HindorPremium/HindorBundles'
import HindorProductCarousel from '@/theme/sections/HindorPremium/HindorProductCarousel'
import HindorNewsletter from '@/theme/sections/HindorPremium/HindorNewsletter'
import HindorFooter from '@/theme/sections/HindorPremium/HindorFooter'
import SectionDPad from '@/theme/components/editor/inline/SectionDPad'
import { useIframeModeStore } from '@/theme/stores/iframeModeStore'
import type { EditorSection } from '@/theme/stores/useEditorStore'

const mockProducts = [
  { id: '1', handle: 'huile-argan-pure', title: "Huile d'Argan Pure", short_description: 'Huile pressée à froid, riche en vitamine E', description: '', vendor: 'HINDOR', collection_id: 'soins-visage', tags: ['new', 'bestseller'], created_at: '', images: [{ id: '1', src: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600&h=750&fit=crop', alt: "Huile d'Argan", width: 600, height: 750 }], variants: [{ id: 'v1', title: '30ml', price: 149, compare_at_price: 199, sku: 'ARG-30', available: true, options: { volume: '30ml' } }] },
  { id: '2', handle: 'savon-beldi-rose', title: 'Savon Beldi Rose', short_description: 'Savon traditionnel marocain à la rose', description: '', vendor: 'HINDOR', collection_id: 'soins-corps', tags: ['bestseller'], created_at: '', images: [{ id: '2', src: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&h=750&fit=crop', alt: 'Savon Beldi', width: 600, height: 750 }], variants: [{ id: 'v2', title: '200g', price: 89, compare_at_price: null, sku: 'SAV-200', available: true, options: { poids: '200g' } }] },
  { id: '3', handle: 'creme-visage-aloe', title: 'Crème Visage Aloe Vera', short_description: "Hydratation intense 24h à l'aloe vera bio", description: '', vendor: 'HINDOR', collection_id: 'soins-visage', tags: ['new'], created_at: '', images: [{ id: '3', src: 'https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=600&h=750&fit=crop', alt: 'Crème Visage', width: 600, height: 750 }], variants: [{ id: 'v3', title: '50ml', price: 199, compare_at_price: 249, sku: 'CRE-50', available: true, options: { volume: '50ml' } }] },
  { id: '4', handle: 'masque-ghassoul', title: 'Masque au Ghassoul', short_description: 'Argile marocaine purifiante et détoxifiante', description: '', vendor: 'HINDOR', collection_id: 'soins-visage', tags: ['hot'], created_at: '', images: [{ id: '4', src: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=600&h=750&fit=crop', alt: 'Masque Ghassoul', width: 600, height: 750 }], variants: [{ id: 'v4', title: '100g', price: 129, compare_at_price: null, sku: 'GHA-100', available: true, options: { poids: '100g' } }] },
  { id: '5', handle: 'eau-rose-naturelle', title: 'Eau de Rose Naturelle', short_description: "Hydrolat de rose de Kelaat M'Gouna", description: '', vendor: 'HINDOR', collection_id: 'soins-visage', tags: ['bestseller'], created_at: '', images: [{ id: '5', src: 'https://images.unsplash.com/photo-1592136957897-b2b6ca21e10d?w=600&h=750&fit=crop', alt: 'Eau de Rose', width: 600, height: 750 }], variants: [{ id: 'v5', title: '200ml', price: 79, compare_at_price: null, sku: 'EAU-200', available: true, options: { volume: '200ml' } }] },
  { id: '6', handle: 'huile-nigelle', title: 'Huile de Nigelle', short_description: 'Thymoquinone, anti-inflammatoire naturel', description: '', vendor: 'HINDOR', collection_id: 'soins-cheveux', tags: ['new'], created_at: '', images: [{ id: '6', src: 'https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=600&h=750&fit=crop', alt: 'Huile Nigelle', width: 600, height: 750 }], variants: [{ id: 'v6', title: '60ml', price: 119, compare_at_price: 149, sku: 'NIG-60', available: true, options: { volume: '60ml' } }] },
  { id: '7', handle: 'beurre-karite', title: 'Beurre de Karité Brut', short_description: 'Non raffiné, ultra nourrissant pour corps et cheveux', description: '', vendor: 'HINDOR', collection_id: 'soins-corps', tags: ['bestseller'], created_at: '', images: [{ id: '7', src: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=600&h=750&fit=crop', alt: 'Beurre Karité', width: 600, height: 750 }], variants: [{ id: 'v7', title: '150g', price: 99, compare_at_price: null, sku: 'KAR-150', available: true, options: { poids: '150g' } }] },
  { id: '8', handle: 'serum-vitamine-c', title: 'Sérum Vitamine C', short_description: 'Éclat et unification du teint, actifs naturels', description: '', vendor: 'HINDOR', collection_id: 'soins-visage', tags: ['new', 'hot'], created_at: '', images: [{ id: '8', src: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&h=750&fit=crop', alt: 'Sérum Vitamine C', width: 600, height: 750 }], variants: [{ id: 'v8', title: '30ml', price: 249, compare_at_price: 299, sku: 'VIT-30', available: true, options: { volume: '30ml' } }] },
]

const mockCollections = [
  { id: 'c1', handle: 'soins-visage', title: 'Soins Visage', description: 'Sublimez votre éclat naturel', products_count: 12, image: { id: 'ci1', src: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&h=800&fit=crop', alt: 'Soins Visage', width: 600, height: 800 } },
  { id: 'c2', handle: 'soins-cheveux', title: 'Soins Cheveux', description: 'Des cheveux nourris et brillants', products_count: 8, image: { id: 'ci2', src: 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=600&h=800&fit=crop', alt: 'Soins Cheveux', width: 600, height: 800 } },
  { id: 'c3', handle: 'soins-corps', title: 'Soins Corps', description: 'Rituel beauté de la tête aux pieds', products_count: 15, image: { id: 'ci3', src: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&h=800&fit=crop', alt: 'Soins Corps', width: 600, height: 800 } },
]

interface EditorSectionWrapperProps {
  section: EditorSection
  isActive: boolean
  isEditorMode: boolean
  viewMode: 'edit' | 'preview'
  children: React.ReactNode
}

const EditorSectionWrapper = ({ section, isActive, isEditorMode, viewMode, children }: EditorSectionWrapperProps) => {
  const showOutline = isEditorMode && viewMode === 'edit'
  const activeClass = isActive ? "ring-4 ring-primary/40 ring-inset z-40" : ""

  const handleClick = (e: React.MouseEvent) => {
    if (!showOutline) return
    const target = e.target as HTMLElement
    if (target.closest('[contenteditable]') || target.closest('[data-dpad]')) return
    e.stopPropagation()
    window.dispatchEvent(new CustomEvent('section-active', { detail: { sectionId: section.id } }))
    window.parent.postMessage(
      { type: 'SECTION_SELECTED_FROM_IFRAME', sectionId: section.id },
      '*'
    )
  }

  return (
    <div 
      id={section.id}
      className={`relative ${activeClass} ${showOutline ? 'hover:outline hover:outline-2 hover:outline-primary/20 hover:outline-offset-[-2px] transition-all cursor-pointer' : ''}`}
      onClick={handleClick}
    >
      {children}
    </div>
  )
}

export default function HomePage() {
  const { pages, setActiveDevice: setStoreActiveDevice } = useEditorStore()
  const storeSections = pages['/'] || []

  const { isEditorMode, setIsEditorMode, viewMode, setViewMode, setActiveDevice } = useIframeModeStore()
  const [liveSections, setLiveSections] = useState<EditorSection[] | null>(null)
  const [liveSelectedSectionId, setLiveSelectedSectionId] = useState<string | null>(null)

  useEffect(() => {
    const isEditor = typeof window !== 'undefined' &&
      new URLSearchParams(window.location.search).get('editor') === 'true'
    setIsEditorMode(isEditor)
    if (!isEditor) return

    const handleMessage = (event: MessageEvent) => {
      if (event.data.type === 'SECTIONS_UPDATE') {
        setLiveSections(event.data.sections)
      }
      if (event.data.type === 'SELECTED_SECTION_UPDATE') {
        setLiveSelectedSectionId(event.data.sectionId)
      }
      if (event.data.type === 'VIEW_MODE_UPDATE') {
        setViewMode(event.data.mode)
      }
      if (event.data.type === 'DEVICE_MODE_UPDATE') {
        const newDevice = event.data.device
        setActiveDevice(newDevice)
        // Check current store state before updating to avoid localStorage write loops
        if (useEditorStore.getState().activeDevice !== newDevice) {
          setStoreActiveDevice(newDevice)
        }
      }
    }

    window.addEventListener('message', handleMessage)
    window.parent.postMessage({ type: 'IFRAME_READY' }, '*')

    return () => window.removeEventListener('message', handleMessage)
  }, [])

  const sectionsToRender = liveSections || storeSections

  return (
    <main className="min-h-screen bg-white">
      {sectionsToRender
        .filter((section) => section.isVisible)
        .map((section) => (
          <EditorSectionWrapper 
            key={section.id} 
            section={section}
            isActive={liveSelectedSectionId === section.id}
            isEditorMode={isEditorMode}
            viewMode={viewMode}
          >
            {(() => {
              switch (section.type) {
                case 'header':
                  return (
                    <Navigation
                      id={section.id}
                      settings={section.settings}
                    />
                  )
                case 'premium-header':
                  return <PremiumHeader id={section.id} settings={section.settings} />
                case 'hindor-header':
                  return <HindorHeader id={section.id} settings={section.settings} />
                case 'hero':
                  return (
                    <Hero
                      id={section.id}
                      settings={section.settings}
                    />
                  )
                case 'premium-hero':
                  return <PremiumHero id={section.id} settings={section.settings} />
                case 'hindor-hero':
                  return <HindorHero id={section.id} settings={section.settings} />
                case 'trust-badges':
                  return (
                    <TrustBadges
                      id={section.id}
                      settings={section.settings}
                    />
                  )
                case 'featured-products':
                  return (
                    <FeaturedProducts
                      id={section.id}
                      settings={section.settings}
                      mockProducts={mockProducts}
                    />
                  )
                case 'collections':
                  return (
                    <CollectionBanner
                      id={section.id}
                      settings={section.settings}
                      collections={section.settings?.collections || mockCollections}
                    />
                  )
                case 'premium-categories':
                  return <PremiumCategoryScroller id={section.id} settings={section.settings} />
                case 'premium-products':
                  return <PremiumProductCarousel id={section.id} settings={section.settings} />
                case 'premium-content-block':
                  return <PremiumContentBlock id={section.id} settings={section.settings} />
                case 'hindor-brand-story':
                  return <HindorBrandStory id={section.id} settings={section.settings} />
                case 'hindor-categories':
                  return <HindorCategoryGrid id={section.id} settings={section.settings} />
                case 'hindor-bundles':
                  return <HindorBundles id={section.id} settings={section.settings} />
                case 'hindor-products':
                  return <HindorProductCarousel id={section.id} settings={section.settings} />
                case 'newsletter':
                  return (
                    <NewsletterSignup
                      id={section.id}
                      settings={section.settings}
                    />
                  )
                case 'hindor-newsletter':
                  return <HindorNewsletter id={section.id} settings={section.settings} />
                case 'premium-footer':
                  return <PremiumFooter id={section.id} settings={section.settings} />
                case 'hindor-footer':
                  return <HindorFooter id={section.id} settings={section.settings} />
                case 'footer':
                  return (
                    <Footer
                      id={section.id}
                      settings={section.settings}
                    />
                  )
                default:
                  return null
              }
            })()}
          </EditorSectionWrapper>
        ))}
      
    </main>
  )
}
