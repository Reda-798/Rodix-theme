'use client'

import React from 'react'
import { useEditorStore } from '@/theme/stores/useEditorStore'
import TextInput from '../TextInput'

interface SectionSettingsProps {
  sectionId: string
  settings: any
}

const MOCK_COLLECTIONS = [
  { label: 'All Products', value: 'all' },
  { label: 'Summer Collection', value: 'summer-collection' },
  { label: 'New Arrivals', value: 'new-arrivals' },
  { label: 'Best Sellers', value: 'best-sellers' }
]

export default function FeaturedProductsSettingsForm({ sectionId, settings }: SectionSettingsProps) {
  const { updateSectionSettings, focusedFieldKey } = useEditorStore()

  const handleChange = (key: string, value: any) => {
    updateSectionSettings(sectionId, { [key]: value })
  }

  return (
    <div className="space-y-6">
      <TextInput 
        label="Heading" 
        value={settings?.title || ''} 
        onChange={(val) => handleChange('title', val)}
        placeholder="Featured Products"
        isFocused={focusedFieldKey === 'title'}
      />

      <TextInput 
        label="Sub-heading" 
        value={settings?.subtitle || ''} 
        onChange={(val) => handleChange('subtitle', val)}
        placeholder="Les préférés de nos clientes"
        isFocused={focusedFieldKey === 'subtitle'}
      />

      <div className="flex flex-col gap-2">
        <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Collection</label>
        <select
          value={settings?.collection || 'all'}
          onChange={(e) => handleChange('collection', e.target.value)}
          className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-white"
        >
          {MOCK_COLLECTIONS.map((c) => (
            <option key={c.value} value={c.value}>{c.label}</option>
          ))}
        </select>
      </div>

      <div className="pt-4 border-t border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <label className="text-xs font-semibold text-gray-700">Number of Products</label>
          <div className="flex items-center gap-1">
            <input 
              type="number" 
              value={settings?.limit || 4}
              min="1"
              max="24"
              onChange={(e) => handleChange('limit', parseInt(e.target.value) || 0)}
              className="w-12 text-xs font-mono bg-gray-100 px-1.5 py-0.5 rounded text-gray-600 border-none focus:ring-1 focus:ring-primary outline-none text-right appearance-none"
            />
          </div>
        </div>
        <input 
          type="range" 
          min="4" 
          max="12" 
          step="1"
          value={settings?.limit || 4}
          onChange={(e) => handleChange('limit', parseInt(e.target.value))}
          className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Grid Columns (Desktop)</label>
        <select
          value={settings?.columnsDesktop || 4}
          onChange={(e) => handleChange('columnsDesktop', parseInt(e.target.value))}
          className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-white"
        >
          <option value={3}>3 Columns</option>
          <option value={4}>4 Columns</option>
        </select>
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Grid Columns (Mobile)</label>
        <select
          value={settings?.columnsMobile || 2}
          onChange={(e) => handleChange('columnsMobile', parseInt(e.target.value))}
          className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-white"
        >
          <option value={1}>1 Column</option>
          <option value={2}>2 Columns</option>
        </select>
      </div>

      <TextInput 
        label="View All Link Text" 
        value={settings?.viewAllText || 'Voir tout'} 
        onChange={(val) => handleChange('viewAllText', val)}
        placeholder="Voir tout"
        isFocused={focusedFieldKey === 'viewAllText'}
      />

      <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
        <label className="relative inline-flex items-center cursor-pointer">
          <input 
            type="checkbox" 
            className="sr-only peer" 
            checked={settings?.enableViewAll || false}
            onChange={(e) => handleChange('enableViewAll', e.target.checked)}
          />
          <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary" />
        </label>
        <span className="text-xs font-medium text-gray-700">Enable "View All" Button</span>
      </div>
    </div>
  )
}
