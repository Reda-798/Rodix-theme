'use client'

import React from 'react'
import { useEditorStore } from '@/theme/stores/useEditorStore'
import TextInput from '../TextInput'
import SpacingControl from '../SpacingControl'

interface SectionSettingsProps {
  sectionId: string
  settings: any
}

export default function NewsletterSettingsForm({ sectionId, settings }: SectionSettingsProps) {
  const { updateSectionSettings, focusedFieldKey } = useEditorStore()

  const handleChange = (key: string, value: any) => {
    updateSectionSettings(sectionId, { [key]: value })
  }

  return (
    <div className="space-y-6">
      <TextInput 
        label="Heading" 
        value={settings?.title || 'Restez Informé'} 
        onChange={(val) => handleChange('title', val)}
        placeholder="Restez Informé"
        isFocused={focusedFieldKey === 'title'}
      />
      <TextInput 
        label="Sub-heading" 
        value={settings?.subtitle || 'Recevez nos offres exclusives et nos conseils beauté naturelle'} 
        onChange={(val) => handleChange('subtitle', val)}
        placeholder="Recevez nos offres exclusives..."
        isFocused={focusedFieldKey === 'subtitle'}
      />
      <TextInput 
        label="Input Placeholder" 
        value={settings?.inputPlaceholder || 'Votre adresse email'} 
        onChange={(val) => handleChange('inputPlaceholder', val)}
        placeholder="Votre adresse email"
        isFocused={focusedFieldKey === 'inputPlaceholder'}
      />
      <TextInput 
        label="Button Text" 
        value={settings?.buttonText || "S'abonner"} 
        onChange={(val) => handleChange('buttonText', val)}
        placeholder="S'abonner"
        isFocused={focusedFieldKey === 'buttonText'}
      />
      <div className="pt-6 border-t border-gray-100">
        <SpacingControl 
          label="Section Padding" 
          value={settings?.padding || { top: 100, right: 20, bottom: 100, left: 20 }}
          onChange={(val) => handleChange('padding', val)}
        />
      </div>
    </div>
  )
}
