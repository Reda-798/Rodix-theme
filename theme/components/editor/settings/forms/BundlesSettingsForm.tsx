'use client'

import React from 'react'
import { useEditorStore } from '@/theme/stores/useEditorStore'
import ImageInput from '../ImageInput'
import ColorPicker from '../ColorPicker'
import { Trash2, Plus } from 'lucide-react'

interface BundlesSettingsFormProps {
  sectionId: string
  settings: any
}

const defaultBundles = [
  { id: '1', title: 'Premium Bundle Title', image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=600&h=800&fit=crop' },
  { id: '2', title: 'Premium Bundle Title', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?w=600&h=800&fit=crop' },
  { id: '3', title: 'Premium Bundle Title', image: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=600&h=800&fit=crop' },
  { id: '4', title: 'Premium Bundle Title', image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&h=800&fit=crop' },
]

export default function BundlesSettingsForm({ sectionId, settings }: BundlesSettingsFormProps) {
  const { updateSectionSettings } = useEditorStore()

  const bundles = settings?.bundles || defaultBundles

  const handleSettingChange = (key: string, value: any) => {
    updateSectionSettings(sectionId, { [key]: value })
  }

  const handleAddBundle = () => {
    const newBundle = {
      id: Math.random().toString(36).substr(2, 9),
      title: 'New Bundle',
      image: 'https://images.unsplash.com/photo-1590439472301-3943a744f9cb?w=600&h=800&fit=crop'
    }
    handleSettingChange('bundles', [...bundles, newBundle])
  }

  const handleRemoveBundle = (id: string) => {
    handleSettingChange('bundles', bundles.filter((b: any) => b.id !== id))
  }

  const handleUpdateBundle = (id: string, key: string, value: any) => {
    const updatedBundles = bundles.map((b: any) => 
      b.id === id ? { ...b, [key]: value } : b
    )
    handleSettingChange('bundles', updatedBundles)
  }

  return (
    <div className="space-y-6">
      {/* ─── General Settings ─── */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2">General Layout</h3>
        <ColorPicker 
          label="Background Color" 
          value={settings?.backgroundColor || '#ffffff'} 
          onChange={(val) => handleSettingChange('backgroundColor', val)}
        />
        <ColorPicker 
          label="Main Title Color" 
          value={settings?.titleColor || '#003322'} 
          onChange={(val) => handleSettingChange('titleColor', val)}
        />
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">
            Mobile Cards Per Row
          </label>
          <select
            value={settings?.mobile_grid_cols || '1'}
            onChange={(e) => handleSettingChange('mobile_grid_cols', e.target.value)}
            className="w-full bg-white text-sm outline-none px-3 py-2.5 rounded-lg border border-gray-200 shadow-sm focus:ring-2 focus:ring-primary/20 transition-all"
          >
            <option value="1">1 Card per Row</option>
            <option value="2">2 Cards per Row</option>
          </select>
        </div>
      </div>

      {/* ─── Manage Bundles ─── */}
      <div className="pt-6 border-t border-gray-100 space-y-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Bundle Cards</h3>
          <span className="text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full font-bold">
            {bundles.length} items
          </span>
        </div>

        <div className="space-y-3">
          {bundles.map((bundle: any, index: number) => (
            <div key={bundle.id} className="p-3 bg-gray-50 border border-gray-100 rounded-xl relative group">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                  Bundle {index + 1}
                </span>
                <button
                  onClick={() => handleRemoveBundle(bundle.id)}
                  className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  title="Remove Bundle"
                >
                  <Trash2 size={14} />
                </button>
              </div>
              
              <ImageInput 
                label="Bundle Image" 
                value={bundle.image} 
                onChange={(val) => handleUpdateBundle(bundle.id, 'image', val)}
              />
            </div>
          ))}
        </div>

        <button
          onClick={handleAddBundle}
          className="w-full flex items-center justify-center gap-2 py-3 mt-4 border-2 border-dashed border-gray-200 rounded-xl text-gray-500 hover:border-primary hover:text-primary hover:bg-primary/5 transition-all active:scale-95 group"
        >
          <Plus size={16} className="group-hover:scale-125 transition-transform" />
          <span className="text-xs font-bold uppercase tracking-wider">Add Bundle</span>
        </button>
      </div>
    </div>
  )
}
