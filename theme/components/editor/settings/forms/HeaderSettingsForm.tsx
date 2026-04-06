'use client'

import React from 'react'
import { useEditorStore } from '@/theme/stores/useEditorStore'
import TextInput from '../TextInput'
import ToggleSwitch from '../ToggleSwitch'
import ColorPicker from '../ColorPicker'
import SpacingControl from '../SpacingControl'
import { Plus, Trash2 } from 'lucide-react'

interface HeaderSettingsFormProps {
  sectionId: string
  settings: any
}

export default function HeaderSettingsForm({ sectionId, settings }: HeaderSettingsFormProps) {
  const { updateSectionSettings, focusedFieldKey } = useEditorStore()

  const handleChange = (key: string, value: any) => {
    updateSectionSettings(sectionId, { [key]: value })
  }

  return (
    <div className="space-y-6">
      {/* ─── Announcement Bar ─── */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2">Announcement Bar</h3>
        
        <ToggleSwitch 
          label="Show Announcement Bar" 
          checked={settings?.showAnnouncement ?? true}
          onChange={(val) => handleChange('showAnnouncement', val)}
        />
        
        {settings?.showAnnouncement !== false && (
          <>
            <TextInput 
              label="Announcement Text" 
              value={settings?.announcement_text || settings?.announcementText || 'Livraison gratuite sur toutes les commandes'} 
              onChange={(val) => handleChange('announcement_text', val)}
              placeholder="Ex: Livraison gratuite..."
              isFocused={focusedFieldKey === 'announcement_text'}
            />
            
            <ColorPicker 
              label="Background Color" 
              value={settings?.announcementBg || '#C4724A'} 
              onChange={(val) => handleChange('announcementBg', val)}
            />

            <ColorPicker 
              label="Text Color" 
              value={settings?.announcementTextColor || '#ffffff'} 
              onChange={(val) => handleChange('announcementTextColor', val)}
            />
          </>
        )}
      </div>

      {/* ─── Header Configuration ─── */}
      <div className="pt-6 border-t border-gray-100 space-y-4">
        <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2">Header Configuration</h3>
        
        <TextInput 
          label="Logo Text" 
          value={settings?.logo_text || 'RODIX'} 
          onChange={(val) => handleChange('logo_text', val)}
          placeholder="Ex: HINDOR"
          isFocused={focusedFieldKey === 'logo_text'}
        />

        <div className="flex flex-col gap-2">
          <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Logo Type</label>
          <div className="grid grid-cols-2 gap-1.5 p-1 bg-gray-50 rounded-xl border border-gray-100">
            {['text', 'image'].map((type) => (
              <button
                key={type}
                onClick={() => handleChange('logo_type', type)}
                className={`py-2 text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all ${
                  (settings?.logo_type || 'text') === type
                    ? 'bg-white text-primary shadow-sm border border-gray-100'
                    : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {settings?.logo_type === 'image' && (
          <TextInput 
            label="Logo Image URL" 
            value={settings?.logo_image || ''} 
            onChange={(val) => handleChange('logo_image', val)}
            placeholder="https://example.com/logo.png"
          />
        )}

        <ColorPicker 
          label="Logo Color" 
          value={settings?.logoColor || '#2C1810'} 
          onChange={(val) => handleChange('logoColor', val)}
        />

        <ToggleSwitch 
          label="Sticky Header" 
          checked={settings?.sticky ?? true}
          onChange={(val) => handleChange('sticky', val)}
        />
        
        <ToggleSwitch 
          label="Transparent on Hero" 
          checked={settings?.transparentOnHero ?? false}
          onChange={(val) => handleChange('transparentOnHero', val)}
        />
      </div>

      {/* ─── Header Colors ─── */}
      <div className="pt-6 border-t border-gray-100 space-y-4">
        <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2 flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-gradient-to-br from-primary to-secondary" />
          Header Colors
        </h3>
        
        <ColorPicker 
          label="Background Color" 
          value={settings?.headerBgColor || '#FAF7F2'} 
          onChange={(val) => handleChange('headerBgColor', val)}
        />

        <ColorPicker 
          label="Navigation Text" 
          value={settings?.navTextColor || '#2C1810'} 
          onChange={(val) => handleChange('navTextColor', val)}
        />

        <ColorPicker 
          label="Link Hover Color" 
          value={settings?.navHoverColor || '#C4724A'} 
          onChange={(val) => handleChange('navHoverColor', val)}
        />

        <ColorPicker 
          label="Icons Color" 
          value={settings?.iconColor || '#2C1810'} 
          onChange={(val) => handleChange('iconColor', val)}
        />
      </div>

      {/* ─── Sizing Controls ─── */}
      <div className="pt-6 border-t border-gray-100 space-y-4">
        <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2 flex items-center gap-2">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-gray-500">
            <rect x="1" y="1" width="10" height="10" rx="2" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M4 6h4M6 4v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          Sizing
        </h3>

        {/* Logo Size */}
        <div className="flex flex-col gap-2">
          <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Logo Size</label>
          <div className="grid grid-cols-4 gap-1.5">
            {['Small', 'Medium', 'Large', 'XL'].map((size) => (
              <button
                key={size}
                onClick={() => handleChange('logoSize', size)}
                className={`py-2 px-1 text-[10px] font-bold uppercase tracking-wider rounded-lg border transition-all ${
                  (settings?.logoSize || 'Medium') === size
                    ? 'bg-primary text-white border-primary shadow-md shadow-primary/20'
                    : 'bg-white text-gray-500 border-gray-200 hover:border-primary/40 hover:text-primary'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Nav Height */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Navbar Height</label>
            <div className="flex items-center gap-1">
              <input 
                type="number" 
                value={settings?.header_height ?? 64}
                onChange={(e) => handleChange('header_height', parseInt(e.target.value) || 0)}
                className="w-12 text-[10px] font-mono bg-gray-100 px-1.5 py-0.5 rounded text-gray-600 border-none focus:ring-1 focus:ring-primary outline-none text-right appearance-none"
              />
              <span className="text-[10px] text-gray-400 font-mono underline decoration-gray-200">px</span>
            </div>
          </div>
          <input 
            type="range" 
            min="0" 
            max="200" 
            value={settings?.header_height ?? 64}
            onChange={(e) => handleChange('header_height', parseInt(e.target.value))}
            className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
          />
          <div className="grid grid-cols-3 gap-1.5 mt-1">
            {[
              { label: 'Compact', val: 32 },
              { label: 'Default', val: 64 },
              { label: 'Large', val: 80 }
            ].map((h) => (
              <button
                key={h.label}
                onClick={() => handleChange('header_height', h.val)}
                className={`py-1.5 text-[9px] font-bold uppercase tracking-wider rounded-lg border transition-all ${
                  (settings?.header_height || 64) === h.val
                    ? 'bg-primary text-white border-primary shadow-sm shadow-primary/20'
                    : 'bg-white text-gray-400 border-gray-100 hover:border-primary/40 hover:text-primary'
                }`}
              >
                {h.label}
              </button>
            ))}
          </div>
        </div>

        {/* Nav Font Size */}
        <div className="flex flex-col gap-2">
          <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Nav Font Size</label>
          <div className="grid grid-cols-3 gap-1.5">
            {['Small', 'Medium', 'Large'].map((fs) => (
              <button
                key={fs}
                onClick={() => handleChange('navFontSize', fs)}
                className={`py-2 px-1 text-[10px] font-bold uppercase tracking-wider rounded-lg border transition-all ${
                  (settings?.navFontSize || 'Medium') === fs
                    ? 'bg-primary text-white border-primary shadow-md shadow-primary/20'
                    : 'bg-white text-gray-500 border-gray-200 hover:border-primary/40 hover:text-primary'
                }`}
              >
                {fs}
              </button>
            ))}
          </div>
        </div>

        {/* Links Gap */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Links Spacing</label>
            <div className="flex items-center gap-1">
              <input 
                type="number" 
                value={settings?.gap ?? 24}
                onChange={(e) => handleChange('gap', parseInt(e.target.value) || 0)}
                className="w-12 text-[10px] font-mono bg-gray-100 px-1.5 py-0.5 rounded text-gray-600 border-none focus:ring-1 focus:ring-primary outline-none text-right appearance-none"
              />
              <span className="text-[10px] text-gray-400 font-mono underline decoration-gray-200">px</span>
            </div>
          </div>
          <input 
            type="range" 
            min="8" 
            max="120" 
            value={settings?.gap ?? 24}
            onChange={(e) => handleChange('gap', parseInt(e.target.value))}
            className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
          />
        </div>
      </div>

      {/* ─── Spacing (Padding) ─── */}
      <div className="pt-6 border-t border-gray-100 space-y-4">
        <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2 flex items-center gap-2">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-gray-500">
            <rect x="0.5" y="0.5" width="11" height="11" rx="2" stroke="currentColor" strokeWidth="1" strokeDasharray="2 1"/>
            <rect x="3" y="3" width="6" height="6" rx="1" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="0.75"/>
          </svg>
          Header Padding
        </h3>

        <SpacingControl
          label="Padding"
          value={settings?.padding || { top: 0, right: 0, bottom: 0, left: 0 }}
          onChange={(val) => handleChange('padding', val)}
        />
      </div>

      {/* ─── Navigation Links ─── */}
      <div className="pt-6 border-t border-gray-100 space-y-4 pb-8">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-primary/20 flex items-center justify-center text-[8px] text-primary">🔗</span>
            Navigation Links
          </h3>
          <button 
            onClick={() => useEditorStore.getState().addNavLink(sectionId)}
            className="flex items-center gap-1 px-2 py-1 bg-primary/5 hover:bg-primary/10 text-primary rounded-md transition-all text-[10px] font-bold uppercase tracking-wider group"
          >
            <Plus size={12} className="group-hover:scale-110 transition-transform" />
            Add Link
          </button>
        </div>
        
        <div className="space-y-3">
          {(settings?.nav_links || []).map((link: any) => (
            <div key={link.id} className="p-3 bg-gray-50/50 rounded-xl border border-gray-100 space-y-3 relative group">
              <button 
                onClick={() => useEditorStore.getState().removeNavLink(sectionId, link.id)}
                className="absolute -top-2 -right-2 w-6 h-6 bg-white border border-gray-100 rounded-full flex items-center justify-center text-red-400 hover:bg-red-50 hover:text-red-600 transition-all shadow-sm opacity-0 group-hover:opacity-100"
                title="Remove link"
              >
                <Trash2 size={12} />
              </button>

              <div className="space-y-2">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-tight">Label (incl. Emoji)</label>
                  <input 
                    type="text" 
                    value={link.label}
                    onChange={(e) => useEditorStore.getState().updateNavLink(sectionId, link.id, { label: e.target.value })}
                    className="w-full px-2.5 py-1.5 text-xs bg-white border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary transition-all"
                    placeholder="e.g. Bio 🌱"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-tight">URL / Link</label>
                  <input 
                    type="text" 
                    value={link.href}
                    onChange={(e) => useEditorStore.getState().updateNavLink(sectionId, link.id, { href: e.target.value })}
                    className="w-full px-2.5 py-1.5 text-xs bg-white border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary transition-all font-mono text-gray-500"
                    placeholder="/collections/all"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
