'use client'

import { useEditorStore } from '@/theme/stores/useEditorStore'
import TextInput from '../TextInput'
import SpacingControl from '../SpacingControl'
import ToggleSwitch from '../ToggleSwitch'

interface SectionSettingsProps {
  sectionId: string
  settings: any
}

export default function FooterSettingsForm({ sectionId, settings }: SectionSettingsProps) {
  const { updateSectionSettings, focusedFieldKey } = useEditorStore()

  const handleChange = (key: string, value: any) => {
    updateSectionSettings(sectionId, { [key]: value })
  }

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2">Brand Information</h3>
        <TextInput 
          label="Brand Description" 
          value={settings?.description || "Votre destination pour un style naturel et chaleureux. Découvrez l'exclusivité."} 
          onChange={(val) => handleChange('description', val)}
          placeholder="Votre destination pour un style naturel..."
          isFocused={focusedFieldKey === 'description'}
        />
        <ToggleSwitch 
          label="Show Social Icons" 
          checked={settings?.showSocial ?? true}
          onChange={(val) => handleChange('showSocial', val)}
        />
      </div>

      <div className="pt-6 border-t border-gray-100 space-y-4">
        <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2">Column Titles</h3>
        <TextInput 
          label="Column 1 Title" 
          value={settings?.col1Title || 'Liens Rapides'} 
          onChange={(val) => handleChange('col1Title', val)}
          placeholder="Liens Rapides"
          isFocused={focusedFieldKey === 'col1Title'}
        />
        <TextInput 
          label="Column 2 Title" 
          value={settings?.col2Title || 'Service Client'} 
          onChange={(val) => handleChange('col2Title', val)}
          placeholder="Service Client"
          isFocused={focusedFieldKey === 'col2Title'}
        />
        <TextInput 
          label="Column 3 Title" 
          value={settings?.col3Title || 'Newsletter'} 
          onChange={(val) => handleChange('col3Title', val)}
          placeholder="Newsletter"
          isFocused={focusedFieldKey === 'col3Title'}
        />
      </div>

      <div className="pt-6 border-t border-gray-100 space-y-4">
        <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2">Newsletter Bar</h3>
        <TextInput 
          label="Newsletter Subtext" 
          value={settings?.newsletterSubtext || 'Inscrivez-vous pour recevoir des offres exclusives et les dernières nouveautés.'} 
          onChange={(val) => handleChange('newsletterSubtext', val)}
          placeholder="Inscrivez-vous pour recevoir..."
          isFocused={focusedFieldKey === 'newsletterSubtext'}
        />
        <TextInput 
          label="Subscribe Button Text" 
          value={settings?.subscribeButtonText || "S'inscrire"} 
          onChange={(val) => handleChange('subscribeButtonText', val)}
          placeholder="S'inscrire"
          isFocused={focusedFieldKey === 'subscribeButtonText'}
        />
      </div>

      <div className="pt-6 border-t border-gray-100 space-y-4">
        <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2">Other Settings</h3>
        <TextInput 
          label="Copyright Text" 
          value={settings?.copyright || '© 2025 RODIX. Tous droits réservés.'} 
          onChange={(val) => handleChange('copyright', val)}
          placeholder="© 2025 RODIX. Tous droits réservés."
          isFocused={focusedFieldKey === 'copyright'}
        />
        <ToggleSwitch 
          label="Show Payment Icons" 
          checked={settings?.showPaymentIcons ?? true}
          onChange={(val) => handleChange('showPaymentIcons', val)}
        />
      </div>
      <div className="pt-6 border-t border-gray-100">
        <SpacingControl 
          label="Section Padding" 
          value={settings?.padding || { top: 80, right: 20, bottom: 80, left: 20 }}
          onChange={(val) => handleChange('padding', val)}
        />
      </div>
    </div>
  )
}
