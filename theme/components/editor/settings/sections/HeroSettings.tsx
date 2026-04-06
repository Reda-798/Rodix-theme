'use client'

import React from 'react'
import { useEditorStore } from '@/theme/stores/useEditorStore'

interface SectionSettingsProps {
  sectionId: string
  settings: any
}

export default function HeroSettings({ sectionId, settings }: SectionSettingsProps) {
  const { updateSectionSettings } = useEditorStore()

  const handleChange = (key: string, value: any) => {
    updateSectionSettings(sectionId, { [key]: value })
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Heading Text</label>
        <input 
          type="text" 
          value={settings?.title || ''} 
          onChange={(e) => handleChange('title', e.target.value)}
          className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
        />
      </div>
      
      <div className="flex flex-col gap-2">
        <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Sub-heading</label>
        <textarea 
          value={settings?.subtitle || ''} 
          onChange={(e) => handleChange('subtitle', e.target.value)}
          rows={3}
          className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Button Label</label>
        <input 
          type="text" 
          value={settings?.buttonText || ''} 
          onChange={(e) => handleChange('buttonText', e.target.value)}
          className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
        />
      </div>

      <div className="pt-4 border-t border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <label className="text-xs font-semibold text-gray-700">Overlay Opacity</label>
          <span className="text-xs font-mono bg-gray-100 px-2 py-0.5 rounded text-gray-500">
            {settings?.overlayOpacity || 30}%
          </span>
        </div>
        <input 
          type="range" 
          min="0" 
          max="100" 
          value={settings?.overlayOpacity || 30}
          onChange={(e) => handleChange('overlayOpacity', parseInt(e.target.value))}
          className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
        />
      </div>
    </div>
  )
}
