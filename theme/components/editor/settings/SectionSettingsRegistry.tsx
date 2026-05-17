'use client'

import React from 'react'
import HeroSettingsForm from './forms/HeroSettingsForm'
import FeaturedProductsSettingsForm from './forms/FeaturedProductsSettingsForm'
import HeaderSettingsForm from './forms/HeaderSettingsForm'
import TrustBadgesSettingsForm from './forms/TrustBadgesSettingsForm'
import CollectionsSettingsForm from './forms/CollectionsSettingsForm'
import NewsletterSettingsForm from './forms/NewsletterSettingsForm'
import FooterSettingsForm from './forms/FooterSettingsForm'
import BrandStorySettingsForm from './forms/BrandStorySettingsForm'
import BundlesSettingsForm from './forms/BundlesSettingsForm'
import { Info } from 'lucide-react'

const REGISTRY: Record<string, React.ComponentType<any>> = {
  'hero': HeroSettingsForm,
  'hindor-hero': HeroSettingsForm,
  'hindor-brand-story': BrandStorySettingsForm,
  'hindor-bundles': BundlesSettingsForm,
  'featured-products': FeaturedProductsSettingsForm,
  'FeaturedProducts': FeaturedProductsSettingsForm,
  'hindor-products': FeaturedProductsSettingsForm,
  'header': HeaderSettingsForm,
  'hindor-header': HeaderSettingsForm,
  'trust-badges': TrustBadgesSettingsForm,
  'collections': CollectionsSettingsForm,
  'newsletter': NewsletterSettingsForm,
  'hindor-newsletter': NewsletterSettingsForm,
  'footer': FooterSettingsForm,
  'hindor-footer': FooterSettingsForm,
}

interface SectionSettingsRegistryProps {
  type: string
  sectionId: string
  settings: any
}

export default function SectionSettingsRegistry({ type, sectionId, settings }: SectionSettingsRegistryProps) {
  const SettingsComponent = REGISTRY[type]

  if (!SettingsComponent) {
    return (
      <div className="flex flex-col items-center justify-center py-12 px-6 text-center bg-gray-50/50 rounded-2xl border border-dashed border-gray-200">
        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-gray-400 mb-4 shadow-sm">
          <Info size={24} />
        </div>
        <h3 className="text-sm font-semibold text-gray-700 mb-1">Advanced Settings Coming Soon</h3>
        <p className="text-xs text-gray-500 leading-relaxed">
          The settings for the <span className="font-bold text-gray-900 capitalize">{type}</span> section are currently under development.
        </p>
      </div>
    )
  }

  return <SettingsComponent sectionId={sectionId} settings={settings} />
}
