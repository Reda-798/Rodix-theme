'use client'

import React from 'react'
import { useEditorStore } from '@/theme/stores/useEditorStore'
import TextInput from '../TextInput'
import SpacingControl from '../SpacingControl'
import ImageInput from '../ImageInput'
import { Plus, Trash2, LayoutGrid } from 'lucide-react'

interface SectionSettingsProps {
  sectionId: string
  settings: any
}

export default function CollectionsSettingsForm({ sectionId, settings }: SectionSettingsProps) {
  const { 
    updateSectionSettings, 
    addCollectionItem, 
    removeCollectionItem, 
    updateCollectionItem,
    focusedFieldKey 
  } = useEditorStore()

  const handleChange = (key: string, value: any) => {
    updateSectionSettings(sectionId, { [key]: value })
  }

  const collections = settings?.collections || []

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 px-1">Général</h3>
        <TextInput 
          label="Titre de la section" 
          value={settings?.title || ''} 
          onChange={(val) => handleChange('title', val)}
          placeholder="Nos Collections"
          isFocused={focusedFieldKey === 'title'}
        />
      </div>

      <div className="pt-6 border-t border-gray-100">
        <div className="flex items-center justify-between mb-4 px-1">
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Collections</h3>
          <button
            onClick={() => addCollectionItem(sectionId)}
            className="flex items-center gap-1.5 text-[10px] font-bold text-primary uppercase bg-primary/5 px-2 py-1 rounded-md hover:bg-primary/10 transition-colors"
          >
            <Plus size={12} />
            Ajouter
          </button>
        </div>

        <div className="space-y-4">
          {collections.map((col: any, index: number) => (
            <div key={col.id} className="p-4 bg-gray-50/50 rounded-xl border border-gray-100 space-y-4 relative group">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-gray-400 uppercase">Item #{index + 1}</span>
                <button
                  onClick={() => removeCollectionItem(sectionId, col.id)}
                  className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-all opacity-0 group-hover:opacity-100"
                >
                  <Trash2 size={14} />
                </button>
              </div>

              <TextInput 
                label="Titre" 
                value={col.title || ''} 
                onChange={(val) => updateCollectionItem(sectionId, col.id, { title: val })}
                placeholder="Ex: Soins Visage"
                isFocused={focusedFieldKey === `collection_item::${col.id}::title`}
              />

              <TextInput 
                label="Lien (Handle)" 
                value={col.handle || ''} 
                onChange={(val) => updateCollectionItem(sectionId, col.id, { handle: val })}
                placeholder="ex: soins-visage"
              />

              <ImageInput 
                label="Image de couverture" 
                value={col.image?.src || col.image || ''} 
                onChange={(val) => updateCollectionItem(sectionId, col.id, { image: val })}
              />
            </div>
          ))}

          {collections.length === 0 && (
            <div className="flex flex-col items-center justify-center py-8 text-center bg-gray-50 rounded-xl border border-dashed border-gray-200">
              <LayoutGrid size={24} className="text-gray-300 mb-2" />
              <p className="text-xs text-gray-400">Aucune collection ajoutée</p>
            </div>
          )}
        </div>
      </div>

      <div className="pt-6 border-t border-gray-100">
        <SpacingControl 
          label="Espacement de la section" 
          value={settings?.padding || { top: 60, right: 20, bottom: 60, left: 20 }}
          onChange={(val) => handleChange('padding', val)}
        />
      </div>
    </div>
  )
}
