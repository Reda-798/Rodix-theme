'use client'

import React from 'react'
import { useEditorStore } from '@/theme/stores/useEditorStore'
import { Image as ImageIcon } from 'lucide-react'

interface SectionSettingsProps {
  sectionId: string
  settings: any
}

export default function HeroSettingsForm({ sectionId, settings }: SectionSettingsProps) {
  const { updateSectionSettings, focusedFieldKey } = useEditorStore()

  const handleChange = (key: string, value: any) => {
    updateSectionSettings(sectionId, { [key]: value })
  }

  const getInputClass = (key: string, baseClass = "w-full px-3 py-2 text-sm border rounded-lg outline-none transition-all") => {
    const isFocused = focusedFieldKey === key;
    if (isFocused) {
      return `${baseClass} border-blue-500 ring-4 ring-blue-500/30 bg-blue-50`;
    }
    return `${baseClass} border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary`;
  }

  return (
    <div className="space-y-6">
      {/* Background Image Uploader */}
      <div className="flex flex-col gap-2">
        <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Background Image URL</label>
        <div className="flex gap-2">
          <input 
            type="text" 
            value={settings?.backgroundImage || ''} 
            onChange={(e) => handleChange('backgroundImage', e.target.value)}
            placeholder="https://example.com/image.jpg"
            className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
          />
          <button className="p-2 border border-gray-200 rounded-lg text-gray-500 hover:text-primary hover:border-primary transition-colors">
            <ImageIcon size={18} />
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Heading Text</label>
        <input 
          type="text" 
          value={settings?.title || ''} 
          onChange={(e) => handleChange('title', e.target.value)}
          className={getInputClass('title')}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Sub-heading</label>
        <textarea 
          value={settings?.subtitle || ''} 
          onChange={(e) => handleChange('subtitle', e.target.value)}
          rows={3}
          className={getInputClass('subtitle', 'w-full px-3 py-2 text-sm border rounded-lg outline-none resize-none transition-all')}
        />
      </div>

      {/* Desktop Height */}
      <div className="flex flex-col gap-2">
        <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Desktop Height</label>
        <select
          value={settings?.desktopHeight || 'Medium'}
          onChange={(e) => handleChange('desktopHeight', e.target.value)}
          className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-white"
        >
          <option value="Small">Small</option>
          <option value="Medium">Medium</option>
          <option value="Large">Large</option>
          <option value="Full Screen">Full Screen</option>
        </select>
      </div>

      {/* Text Alignment */}
      <div className="flex flex-col gap-2">
        <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Text Alignment</label>
        <select
          value={settings?.textAlign || 'Center'}
          onChange={(e) => handleChange('textAlign', e.target.value)}
          className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-white"
        >
          <option value="Left">Left</option>
          <option value="Center">Center</option>
          <option value="Right">Right</option>
        </select>
      </div>

      {/* Text Color Theme */}
      <div className="flex flex-col gap-2">
        <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Text Color Theme</label>
        <select
          value={settings?.colorTheme || 'Light'}
          onChange={(e) => handleChange('colorTheme', e.target.value)}
          className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-white"
        >
          <option value="Light">Light</option>
          <option value="Dark">Dark</option>
        </select>
      </div>

      {/* Buttons */}
      <div className="space-y-4 pt-4 border-t border-gray-100">
        <div className="flex flex-col gap-2">
          <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Primary Button Label</label>
          <input 
            type="text" 
            value={settings?.buttonText || ''} 
            onChange={(e) => handleChange('buttonText', e.target.value)}
            className={getInputClass('buttonText')}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Primary Button Link</label>
          <input 
            type="text" 
            value={settings?.buttonLink || ''} 
            onChange={(e) => handleChange('buttonLink', e.target.value)}
            placeholder="/collections/all"
            className={getInputClass('buttonLink')}
          />
        </div>
      </div>

      {/* Secondary Button */}
      <div className="space-y-4 pt-4 border-t border-gray-100">
        <div className="flex items-center gap-3">
          <label className="relative inline-flex items-center cursor-pointer">
            <input 
              type="checkbox" 
              className="sr-only peer" 
              checked={settings?.showSecondaryButton || false}
              onChange={(e) => handleChange('showSecondaryButton', e.target.checked)}
            />
            <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary" />
          </label>
          <span className="text-xs font-medium text-gray-700">Show Secondary Button</span>
        </div>

        {settings?.showSecondaryButton && (
          <>
            <div className="flex flex-col gap-2">
              <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Secondary Button Label</label>
              <input 
                type="text" 
                value={settings?.secondaryButtonText || ''} 
                onChange={(e) => handleChange('secondaryButtonText', e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Secondary Button Link</label>
              <input 
                type="text" 
                value={settings?.secondaryButtonLink || ''} 
                onChange={(e) => handleChange('secondaryButtonLink', e.target.value)}
                placeholder="/about"
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              />
            </div>
          </>
        )}
      </div>

      {/* Overlay Opacity */}
      <div className="pt-4 border-t border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <label className="text-xs font-semibold text-gray-700">Overlay Opacity</label>
          <div className="flex items-center gap-1">
            <input 
              type="number" 
              value={settings?.overlayOpacity || 30}
              min="0"
              max="100"
              onChange={(e) => handleChange('overlayOpacity', parseInt(e.target.value) || 0)}
              className="w-12 text-xs font-mono bg-gray-100 px-1.5 py-0.5 rounded text-gray-600 border-none focus:ring-1 focus:ring-primary outline-none text-right appearance-none"
            />
            <span className="text-[10px] text-gray-400 font-mono underline decoration-gray-200">%</span>
          </div>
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
