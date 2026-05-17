'use client'

import React from 'react'
import { useEditorStore } from '@/theme/stores/useEditorStore'
import { Image as ImageIcon, Plus, Trash2, Upload } from 'lucide-react'
import ImageInput from '../ImageInput'

interface SectionSettingsProps {
  sectionId: string
  settings: any
}

export default function HeroSettingsForm({ sectionId, settings }: SectionSettingsProps) {
  const { updateSectionSettings, focusedFieldKey, addCustomField, removeCustomField, updateCustomField } = useEditorStore()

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

  const renderAnchorFields = (anchor: string) => {
    const fields = (settings?.custom_fields || []).filter((f: any) => f.anchor === anchor)
    if (fields.length === 0) return null

    return (
      <div className="mt-2 space-y-3 pl-4 border-l-2 border-gray-100">
        {fields.map((field: any) => (
          <div key={field.id} className="group flex flex-col gap-2 p-3 bg-gray-50/50 rounded-xl border border-gray-100 relative">
            <button 
              onClick={() => removeCustomField(sectionId, field.id)}
              className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg z-10"
            >
              <Trash2 size={12} />
            </button>
            <textarea 
              value={field.value}
              onChange={(e) => updateCustomField(sectionId, field.id, { value: e.target.value })}
              className="w-full bg-white px-2 py-1.5 text-xs border border-gray-200 rounded-lg outline-none focus:border-primary resize-none"
              rows={2}
            />
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-gray-400 font-bold uppercase">Size</span>
                <input 
                  type="number"
                  value={field.font_size}
                  onChange={(e) => updateCustomField(sectionId, field.id, { font_size: parseInt(e.target.value) })}
                  className="w-12 bg-white px-1.5 py-0.5 text-[10px] border border-gray-200 rounded font-mono"
                />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-gray-400 font-bold uppercase">Color</span>
                <input 
                  type="color"
                  value={field.color}
                  onChange={(e) => updateCustomField(sectionId, field.id, { color: e.target.value })}
                  className="w-6 h-6 p-0 border-none bg-transparent cursor-pointer rounded overflow-hidden"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  const { activeDevice } = useEditorStore()
  const isDesktop = activeDevice === 'desktop'
  const devicePrefix = isDesktop ? 'desktop' : 'mobile'
  const mediaTypeKey = `${devicePrefix}MediaType`
  const mediaUrlKey = `${devicePrefix}MediaUrl`
  const bgType = settings?.[mediaTypeKey] || 'image'
  const mediaUrl = settings?.[mediaUrlKey] || ''

  return (
    <div className="space-y-6">
      {/* ═══ Background Media (Device-Aware) ═══ */}
      <div className="space-y-4 pb-4 border-b border-gray-100">
        {/* Device badge */}
        <div className="flex items-center justify-between">
          <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Background Media</label>
          <span className={`text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full border ${
            isDesktop 
              ? 'bg-blue-50 text-blue-600 border-blue-200' 
              : 'bg-purple-50 text-purple-600 border-purple-200'
          }`}>
            {isDesktop ? '🖥️ Desktop' : '📱 Mobile'}
          </span>
        </div>

        {/* Type toggle */}
        <div className="flex rounded-lg border border-gray-200 overflow-hidden">
          <button
            onClick={() => handleChange(mediaTypeKey, 'image')}
            className={`flex-1 py-2.5 text-xs font-bold uppercase tracking-wider transition-all ${
              bgType === 'image'
                ? 'bg-primary text-white shadow-inner'
                : 'bg-white text-gray-500 hover:bg-gray-50'
            }`}
          >
            🖼️ Image
          </button>
          <button
            onClick={() => handleChange(mediaTypeKey, 'video')}
            className={`flex-1 py-2.5 text-xs font-bold uppercase tracking-wider transition-all border-l border-gray-200 ${
              bgType === 'video'
                ? 'bg-primary text-white shadow-inner'
                : 'bg-white text-gray-500 hover:bg-gray-50'
            }`}
          >
            🎬 Video
          </button>
        </div>

        {/* Media input */}
        {bgType === 'image' ? (
          <ImageInput 
            label={`${isDesktop ? 'Desktop' : 'Mobile'} Image`}
            value={mediaUrl}
            onChange={(val) => handleChange(mediaUrlKey, val)}
            placeholder="https://example.com/image.jpg"
          />
        ) : (
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-tight">{isDesktop ? 'Desktop' : 'Mobile'} Video</label>
            <div className="flex gap-2">
              <input 
                type="text"
                value={mediaUrl}
                onChange={(e) => handleChange(mediaUrlKey, e.target.value)}
                placeholder="https://example.com/hero-video.mp4"
                className="flex-1 w-full px-2.5 py-1.5 text-xs bg-white border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary transition-all font-mono text-gray-600 truncate"
              />
              <button
                onClick={() => document.getElementById(`hero-video-upload-${devicePrefix}`)?.click()}
                className="px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs font-bold text-gray-600 hover:bg-gray-100 transition-colors flex items-center gap-1.5 whitespace-nowrap"
                title="Browse video from PC"
              >
                <Upload size={14} />
                Browse
              </button>
              <input 
                id={`hero-video-upload-${devicePrefix}`}
                type="file" 
                accept="video/mp4,video/webm"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (!file) return
                  const objectUrl = URL.createObjectURL(file)
                  handleChange(mediaUrlKey, objectUrl)
                  e.target.value = ''
                }}
              />
            </div>
            {mediaUrl && (
              <div className="relative mt-2 p-2 bg-gray-50 rounded-xl border border-gray-100 group">
                <div className="relative rounded-lg overflow-hidden border border-gray-200 bg-black aspect-video">
                  <video 
                    src={mediaUrl} 
                    className="w-full h-full object-cover"
                    muted 
                    loop 
                    autoPlay 
                    playsInline
                  />
                  <div className="absolute bottom-1 right-1 bg-black/60 text-white text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">Preview</div>
                </div>
                <button
                  onClick={() => handleChange(mediaUrlKey, '')}
                  className="absolute -top-2 -right-2 w-6 h-6 bg-white border border-gray-200 rounded-full flex items-center justify-center text-red-400 hover:bg-red-50 hover:text-red-600 transition-all shadow-sm opacity-0 group-hover:opacity-100"
                  title="Remove video"
                >
                  <Trash2 size={12} />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Hint */}
        <p className="text-[10px] text-gray-400 leading-relaxed">
          Switch to <strong>{isDesktop ? 'Mobile' : 'Desktop'}</strong> view in the top bar to set a {isDesktop ? 'mobile' : 'desktop'}-specific background.
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Heading Text</label>
          <button 
            onClick={() => addCustomField(sectionId, 'title')}
            className="p-1 hover:bg-gray-100 rounded-md text-gray-400 hover:text-primary transition-colors flex items-center gap-1"
            title="Add dynamic field under title"
          >
            <Plus size={14} />
          </button>
        </div>
        <input 
          type="text" 
          value={settings?.title || ''} 
          onChange={(e) => handleChange('title', e.target.value)}
          className={getInputClass('title')}
        />
        {renderAnchorFields('title')}
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Sub-heading</label>
          <button 
            onClick={() => addCustomField(sectionId, 'subtitle')}
            className="p-1 hover:bg-gray-100 rounded-md text-gray-400 hover:text-primary transition-colors"
          >
            <Plus size={14} />
          </button>
        </div>
        <textarea 
          value={settings?.subtitle || ''} 
          onChange={(e) => handleChange('subtitle', e.target.value)}
          rows={2}
          className={getInputClass('subtitle', 'w-full px-3 py-2 text-sm border rounded-lg outline-none resize-none transition-all')}
        />
        {renderAnchorFields('subtitle')}
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Hero Description</label>
          <button 
            onClick={() => addCustomField(sectionId, 'description')}
            className="p-1 hover:bg-gray-100 rounded-md text-gray-400 hover:text-primary transition-colors"
          >
            <Plus size={14} />
          </button>
        </div>
        <textarea 
          value={settings?.description || ''} 
          onChange={(e) => handleChange('description', e.target.value)}
          rows={4}
          placeholder="Add a detailed description here..."
          className={getInputClass('description', 'w-full px-3 py-2 text-sm border rounded-lg outline-none resize-none transition-all')}
        />
        {renderAnchorFields('description')}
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

      {/* General Custom Fields */}
      {renderAnchorFields('general')}
    </div>
  )
}
