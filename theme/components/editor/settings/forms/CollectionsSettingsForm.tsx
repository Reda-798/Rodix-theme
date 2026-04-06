'use client'

import React from 'react'
import { useEditorStore } from '@/theme/stores/useEditorStore'
import TextInput from '../TextInput'
import SpacingControl from '../SpacingControl'

interface SectionSettingsProps {
  sectionId: string
  settings: any
}

export default function CollectionsSettingsForm({ sectionId, settings }: SectionSettingsProps) {
  const { updateSectionSettings, focusedFieldKey } = useEditorStore()

  const handleChange = (key: string, value: any) => {
    updateSectionSettings(sectionId, { [key]: value })
  }

  return (
    <div className="space-y-6">
      <TextInput 
        label="Section Title" 
        value={settings?.title || ''} 
        onChange={(val) => handleChange('title', val)}
        placeholder="Nos Collections"
        isFocused={focusedFieldKey === 'title'}
      />

      <div className="pt-6 border-t border-gray-100">
        <SpacingControl 
          label="Section Padding" 
          value={settings?.padding || { top: 60, right: 20, bottom: 60, left: 20 }}
          onChange={(val) => handleChange('padding', val)}
        />
      </div>
    </div>
  )
}
