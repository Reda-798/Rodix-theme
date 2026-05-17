'use client'

import React from 'react'
import { useEditorStore } from '@/theme/stores/useEditorStore'
import TextInput from '../TextInput'
import ImageInput from '../ImageInput'
import ColorPicker from '../ColorPicker'
import ToggleSwitch from '../ToggleSwitch'

interface BrandStorySettingsFormProps {
  sectionId: string
  settings: any
}

export default function BrandStorySettingsForm({ sectionId, settings }: BrandStorySettingsFormProps) {
  const { updateSectionSettings, focusedFieldKey } = useEditorStore()

  const handleChange = (key: string, value: any) => {
    updateSectionSettings(sectionId, { [key]: value })
  }

  return (
    <div className="space-y-6">
      {/* ─── Layout & Background ─── */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2">Layout</h3>
        <ToggleSwitch 
          label="Invert Layout (Image on Right)" 
          checked={settings?.inverted ?? false}
          onChange={(val) => handleChange('inverted', val)}
        />
        <ColorPicker 
          label="Background Color" 
          value={settings?.backgroundColor || '#fcfaf7'} 
          onChange={(val) => handleChange('backgroundColor', val)}
        />
      </div>

      {/* ─── Image ─── */}
      <div className="pt-6 border-t border-gray-100 space-y-4">
        <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2">Image</h3>
        <ImageInput 
          label="Story Image" 
          value={settings?.image || ''} 
          onChange={(val) => handleChange('image', val)}
          placeholder="https://example.com/image.jpg"
        />
      </div>

      {/* ─── Content ─── */}
      <div className="pt-6 border-t border-gray-100 space-y-4">
        <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2">Content</h3>
        
        <TextInput 
          label="Subtitle (Overline)" 
          value={settings?.subtitle || 'Premium Subtitle'} 
          onChange={(val) => handleChange('subtitle', val)}
          isFocused={focusedFieldKey === 'subtitle'}
        />
        <ColorPicker 
          label="Subtitle Color" 
          value={settings?.subtitleColor || '#D4AF37'} 
          onChange={(val) => handleChange('subtitleColor', val)}
        />

        <TextInput 
          label="Main Title" 
          value={settings?.title || 'Main Brand Heading Goes Here'} 
          onChange={(val) => handleChange('title', val)}
          isFocused={focusedFieldKey === 'title'}
        />
        <ColorPicker 
          label="Title Color" 
          value={settings?.titleColor || '#003322'} 
          onChange={(val) => handleChange('titleColor', val)}
        />

        <div className="flex flex-col gap-2">
          <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Description</label>
          <textarea 
            value={settings?.description || ''} 
            onChange={(e) => handleChange('description', e.target.value)}
            rows={4}
            className={`w-full px-3 py-2 text-sm border rounded-lg outline-none resize-none transition-all ${
              focusedFieldKey === 'description' 
                ? 'border-blue-500 ring-4 ring-blue-500/30 bg-blue-50' 
                : 'border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary'
            }`}
          />
        </div>
        <ColorPicker 
          label="Description Color" 
          value={settings?.descriptionColor || 'rgba(0,51,34,0.7)'} 
          onChange={(val) => handleChange('descriptionColor', val)}
        />
      </div>

      {/* ─── Statistics ─── */}
      <div className="pt-6 border-t border-gray-100 space-y-4">
        <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2">Statistics</h3>
        
        <div className="grid grid-cols-2 gap-4 p-3 bg-gray-50 rounded-lg border border-gray-100">
          <TextInput label="Stat 1 Value" value={settings?.stat1_val || '100%'} onChange={(val) => handleChange('stat1_val', val)} />
          <TextInput label="Stat 1 Label" value={settings?.stat1_label || 'Natural'} onChange={(val) => handleChange('stat1_label', val)} />
        </div>

        <div className="grid grid-cols-2 gap-4 p-3 bg-gray-50 rounded-lg border border-gray-100">
          <TextInput label="Stat 2 Value" value={settings?.stat2_val || 'Bio'} onChange={(val) => handleChange('stat2_val', val)} />
          <TextInput label="Stat 2 Label" value={settings?.stat2_label || 'Certified'} onChange={(val) => handleChange('stat2_label', val)} />
        </div>

        <div className="grid grid-cols-2 gap-4 p-3 bg-gray-50 rounded-lg border border-gray-100">
          <TextInput label="Stat 3 Value" value={settings?.stat3_val || '0%'} onChange={(val) => handleChange('stat3_val', val)} />
          <TextInput label="Stat 3 Label" value={settings?.stat3_label || 'Chemicals'} onChange={(val) => handleChange('stat3_label', val)} />
        </div>
      </div>

      {/* ─── Button ─── */}
      <div className="pt-6 border-t border-gray-100 space-y-4">
        <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2">Call To Action</h3>
        <TextInput 
          label="Button Text" 
          value={settings?.buttonText || 'Learn More'} 
          onChange={(val) => handleChange('buttonText', val)}
          isFocused={focusedFieldKey === 'buttonText'}
        />
        <TextInput 
          label="Button Link" 
          value={settings?.buttonLink || '#'} 
          onChange={(val) => handleChange('buttonLink', val)}
        />
      </div>
    </div>
  )
}
