'use client'

import React from 'react'
import { useEditorStore } from '@/theme/stores/useEditorStore'

interface SectionSettingsProps {
  sectionId: string
  settings: any
}

export default function FeaturedProductsSettings({ sectionId, settings }: SectionSettingsProps) {
  const { updateSectionSettings } = useEditorStore()

  const handleChange = (key: string, value: any) => {
    updateSectionSettings(sectionId, { [key]: value })
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Section Title</label>
        <input 
          type="text" 
          value={settings?.title || ''} 
          onChange={(e) => handleChange('title', e.target.value)}
          className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
          placeholder="Produit Vedettes"
        />
      </div>

      <div className="space-y-4 pt-4 border-t border-gray-100">
        <div className="flex items-center justify-between">
          <label className="text-xs font-semibold text-gray-700">Display Grid</label>
          <span className="text-xs text-gray-400 font-mono">{settings?.columns || 4} Columns</span>
        </div>
        <div className="flex gap-2">
          {[2, 3, 4].map(cols => (
            <button
              key={cols}
              onClick={() => handleChange('columns', cols)}
              className={`flex-1 py-2 text-xs border rounded-lg transition-all ${
                (settings?.columns || 4) === cols 
                ? 'bg-primary border-primary text-white shadow-md' 
                : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
              }`}
            >
              {cols} Col
            </button>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <label className="text-xs font-semibold text-gray-700">Product Limit</label>
          <span className="text-xs font-mono bg-gray-100 px-2 py-0.5 rounded text-gray-500">
            {settings?.limit || 4}
          </span>
        </div>
        <input 
          type="range" 
          min="2" 
          max="12" 
          step="1"
          value={settings?.limit || 4}
          onChange={(e) => handleChange('limit', parseInt(e.target.value))}
          className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
        />
      </div>

      <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
        <label className="relative inline-flex items-center cursor-pointer">
          <input 
            type="checkbox" 
            className="sr-only peer" 
            checked={settings?.showArrows || true}
            onChange={(e) => handleChange('showArrows', e.target.checked)}
          />
          <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary" />
        </label>
        <span className="text-xs font-medium text-gray-700">Show Navigation Arrows</span>
      </div>
    </div>
  )
}
