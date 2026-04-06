'use client'

import { useEditorStore } from '@/theme/stores/useEditorStore'
import TextInput from '../TextInput'
import SpacingControl from '../SpacingControl'

interface SectionSettingsProps {
  sectionId: string
  settings: any
}

export default function TrustBadgesSettingsForm({ sectionId, settings }: SectionSettingsProps) {
  const { updateSectionSettings, focusedFieldKey } = useEditorStore()

  const handleChange = (key: string, value: any) => {
    updateSectionSettings(sectionId, { [key]: value })
  }

  return (
    <div className="space-y-8">
      {[1, 2, 3, 4].map((num) => (
        <div key={num} className="space-y-4 pt-4 first:pt-0 border-t first:border-0 border-gray-100">
          <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2">Badge {num}</h3>
          
          <TextInput 
            label="Title" 
            value={settings?.[`badge${num}Title`] || ''} 
            onChange={(val) => handleChange(`badge${num}Title`, val)}
            placeholder={`Badge ${num} Title`}
            isFocused={focusedFieldKey === `badge${num}Title`}
          />
          
          <TextInput 
            label="Subtitle" 
            value={settings?.[`badge${num}Subtitle`] || ''} 
            onChange={(val) => handleChange(`badge${num}Subtitle`, val)}
            placeholder={`Badge ${num} Subtitle`}
            isFocused={focusedFieldKey === `badge${num}Subtitle`}
          />
        </div>
      ))}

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
