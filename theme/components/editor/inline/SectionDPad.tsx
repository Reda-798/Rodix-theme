'use client'

import React, { useEffect, useState, useCallback } from 'react'
import { ChevronUp, ChevronDown, ChevronLeft, ChevronRight, Move, Ruler, Trash2, Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight, Search, Heart, ShoppingBag, User, Menu, Settings, Bell, Mail, Phone, Box, Home, MessageSquare, Globe, X } from 'lucide-react'
import { useIframeModeStore } from '@/theme/stores/iframeModeStore'
import { useEditorStore } from '@/theme/stores/useEditorStore'

// Height presets for quick selection
const HEIGHT_PRESETS = [
  { label: 'S', val: 32, tooltip: 'Compact (32px)' },
  { label: 'M', val: 50, tooltip: 'Medium (50px)' },
  { label: 'D', val: 64, tooltip: 'Default (64px)' },
  { label: 'L', val: 80, tooltip: 'Large (80px)' },
  { label: 'XL', val: 100, tooltip: 'Extra Large (100px)' },
]

interface SectionDPadProps {
  activeSectionId: string | null
  activeFieldKey: string | null
  liveSections: any[]
}

export default function SectionDPad({ activeSectionId, activeFieldKey, liveSections }: SectionDPadProps) {
  // Draggable state
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })

  useEffect(() => {
    // Draggable listeners
    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) return
      const dx = e.clientX - dragStart.x
      const dy = e.clientY - dragStart.y
      setPosition(prev => ({ x: prev.x + dx, y: prev.y + dy }))
      setDragStart({ x: e.clientX, y: e.clientY })
    }
    const onMouseUp = () => setIsDragging(false)
    
    if (isDragging) {
      window.addEventListener('mousemove', onMouseMove)
      window.addEventListener('mouseup', onMouseUp)
    }

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseup', onMouseUp)
    }
  }, [isDragging, dragStart])

  // Get current height/size of active item from live data
  const getCurrentSize = useCallback(() => {
    if (!activeSectionId) return 0
    const section = liveSections.find((s: any) => s.id === activeSectionId)
    
    if (activeFieldKey === 'logo_text') {
      return section?.settings?.logo_size_px ?? 24
    }

    if (activeFieldKey && (activeFieldKey === 'title' || activeFieldKey === 'subtitle' || activeFieldKey === 'description' || activeFieldKey === 'buttonText' || activeFieldKey === 'secondaryButtonText' || activeFieldKey.startsWith('nav_link::') || activeFieldKey.startsWith('custom_field::') || activeFieldKey.startsWith('utility_icon::'))) {
      if (activeFieldKey.startsWith('nav_link::')) {
        const id = activeFieldKey.split('::')[1]
        const link = section?.settings?.nav_links?.find((l: any) => l.id === id)
        return link?.font_size || 16
      }
      if (activeFieldKey.startsWith('custom_field::')) {
        const id = activeFieldKey.split('::')[1]
        const field = section?.settings?.custom_fields?.find((f: any) => f.id === id)
        return field?.font_size || 16
      }
      if (activeFieldKey.startsWith('utility_icon::')) {
        const id = activeFieldKey.split('::')[1]
        const icon = section?.settings?.utility_icons?.find((i: any) => i.id === id)
        return icon?.font_size || 20
      }
      const sizeKey = `${activeFieldKey}_font_size`
      return section?.settings?.[sizeKey] || (activeFieldKey === 'title' ? 72 : (activeFieldKey === 'description' ? 18 : 14))
    }
    
    return section?.settings?.header_height ?? 64
  }, [activeSectionId, activeFieldKey, liveSections])

  const getFieldSetting = useCallback((suffix: 'weight' | 'style' | 'decoration' | 'align', defaultVal: string) => {
    if (!activeSectionId || !activeFieldKey) return defaultVal;
    const section = liveSections.find((s: any) => s.id === activeSectionId);
    
    if (activeFieldKey.startsWith('nav_link::')) {
        const id = activeFieldKey.split('::')[1];
        const link = section?.settings?.nav_links?.find((l: any) => l.id === id);
        return link?.[suffix] || defaultVal;
    }
    if (activeFieldKey.startsWith('custom_field::')) {
        const id = activeFieldKey.split('::')[1];
        const field = section?.settings?.custom_fields?.find((f: any) => f.id === id);
        return field?.[suffix] || defaultVal;
    }
    
    const key = `${activeFieldKey}_${suffix}`;
    return section?.settings?.[key] || defaultVal;
  }, [activeSectionId, activeFieldKey, liveSections])

  if (!activeSectionId) return null

  const send = (direction: 'top' | 'right' | 'bottom' | 'left', delta: number) => {
    if (!activeSectionId) return
    
    if (activeFieldKey) {
      useEditorStore.getState().incrementFieldOffset(activeSectionId, activeFieldKey, direction, delta)
    } else {
      useEditorStore.getState().incrementSectionPadding(activeSectionId, direction, delta)
    }
  }

  const moveSection = (direction: 'up' | 'down') => {
    if (!activeSectionId) return
    if (direction === 'up') {
      useEditorStore.getState().moveSectionUp(activeSectionId)
    } else {
      useEditorStore.getState().moveSectionDown(activeSectionId)
    }
  }

  const updateGap = (delta: number) => {
    if (!activeSectionId) return
    useEditorStore.getState().incrementSectionGap(activeSectionId, delta)
  }

  const updateHeight = (delta: number) => {
    if (!activeSectionId) return
    useEditorStore.getState().incrementSectionHeight(activeSectionId, delta, activeFieldKey || undefined)
  }

  const updateSize = (delta: number) => {
    if (!activeSectionId) return

    if (activeFieldKey && (activeFieldKey === 'title' || activeFieldKey === 'subtitle' || activeFieldKey === 'description' || activeFieldKey === 'buttonText' || activeFieldKey === 'secondaryButtonText' || activeFieldKey.startsWith('nav_link::') || activeFieldKey.startsWith('custom_field::') || activeFieldKey.startsWith('utility_icon::'))) {
      const current = getCurrentSize()
      const newValue = Math.max(8, Math.min(200, current + delta))
      
      if (activeFieldKey.startsWith('nav_link::')) {
        const id = activeFieldKey.split('::')[1]
        window.parent.postMessage(
          { type: 'UPDATE_NAV_LINK', sectionId: activeSectionId, id, fields: { font_size: newValue } },
          '*'
        )
      } else if (activeFieldKey.startsWith('custom_field::')) {
        const id = activeFieldKey.split('::')[1]
        window.parent.postMessage(
          { type: 'UPDATE_CUSTOM_FIELD_LAYOUT', sectionId: activeSectionId, fieldId: id, updates: { font_size: newValue } },
          '*'
        )
      } else if (activeFieldKey.startsWith('utility_icon::')) {
        const id = activeFieldKey.split('::')[1]
        window.parent.postMessage(
          { type: 'UPDATE_UTILITY_ICON', sectionId: activeSectionId, id, fields: { font_size: newValue } },
          '*'
        )
      } else {
        const sizeKey = `${activeFieldKey}_font_size`
        window.parent.postMessage(
          { type: 'UPDATE_SETTING', sectionId: activeSectionId, settingKey: sizeKey, newValue },
          '*'
        )
      }
      return
    }

    // Default to height for logo or header
    updateHeight(delta)
  }

  const setHeightPreset = (value: number) => {
    if (!activeSectionId) return
    window.parent.postMessage(
      { type: 'SET_HEIGHT', sectionId: activeSectionId, fieldKey: activeFieldKey, value },
      '*'
    )
  }

  const updateFieldSetting = (suffix: 'weight' | 'style' | 'decoration' | 'align', value: string) => {
    if (!activeSectionId || !activeFieldKey) return;
    
    if (activeFieldKey.startsWith('nav_link::')) {
        const id = activeFieldKey.split('::')[1];
        window.parent.postMessage({ type: 'UPDATE_NAV_LINK', sectionId: activeSectionId, id, fields: { [suffix]: value } }, '*');
    } else if (activeFieldKey.startsWith('custom_field::')) {
        const id = activeFieldKey.split('::')[1];
        window.parent.postMessage({ type: 'UPDATE_CUSTOM_FIELD_LAYOUT', sectionId: activeSectionId, fieldId: id, updates: { [suffix]: value } }, '*');
    } else {
        const key = `${activeFieldKey}_${suffix}`;
        window.parent.postMessage({ type: 'UPDATE_SETTING', sectionId: activeSectionId, settingKey: key, newValue: value }, '*');
    }
  }

  const reset = () => {
    if (!activeSectionId) return
    window.parent.postMessage(
      { type: 'RESET_SPACING', sectionId: activeSectionId },
      '*'
    )
  }

  const getActiveColorKey = () => {
    const section = liveSections.find((s: any) => s.id === activeSectionId)
    const type = section?.type

    if (activeFieldKey === 'announcement_bg') return 'announcementBg'
    if (activeFieldKey === 'announcement_text') return 'announcementTextColor'
    
    // Specific field colors first
    if (activeFieldKey === 'title' && type === 'hero') return 'titleColor'
    if (activeFieldKey === 'subtitle' && type === 'hero') return 'subtitleColor'
    if (activeFieldKey === 'description' && type === 'hero') return 'descriptionColor'
    if (activeFieldKey === 'buttonText' && type === 'hero') return 'buttonTextColor'
    if (activeFieldKey === 'secondaryButtonText' && type === 'hero') return 'secondaryButtonTextColor'
    if (activeFieldKey === 'logo_text') return 'logoColor'
    if (activeFieldKey?.startsWith('nav_link::')) return 'navTextColor'
    if (activeFieldKey?.startsWith('utility_icon::')) return 'iconColor'
    
    // Section defaults
    if (type === 'hero' && !activeFieldKey) return 'overlayColor'
    if (type !== 'header' && !activeFieldKey) return 'backgroundColor'
    if (!activeFieldKey) return 'headerBgColor'
    
    return null
  }

  const updateColor = (colorHex: string) => {
    const key = getActiveColorKey()
    if (!key || !activeSectionId) return
    window.parent.postMessage(
      { type: 'UPDATE_SETTING', sectionId: activeSectionId, settingKey: key, newValue: colorHex },
      '*'
    )
  }

  const getCurrentColor = () => {
    const key = getActiveColorKey()
    if (!key || !activeSectionId) return ''
    const section = liveSections.find((s: any) => s.id === activeSectionId)
    const val = section?.settings?.[key]
    if (val) return val
    
    // Fallbacks to match the default theme configuration
    switch (key) {
      case 'announcementBg': return '#C4724A'
      case 'announcementTextColor': return '#ffffff'
      case 'logoColor': return '#2C1810'
      case 'headerBgColor': return '#ffffff'
      case 'navTextColor': return '#2C1810'
      case 'iconColor': return '#2C1810'
      case 'titleColor': return '#ffffff'
      case 'subtitleColor': return '#ffffff'
      case 'overlayColor': return '#C4724A'
      default: return '#000000'
    }
  }

  const getLabel = () => {
    if (activeFieldKey === 'announcement_bg') return 'Announcement Bar'
    if (activeFieldKey === 'announcement_text') return 'Announcement Text'
    if (!activeFieldKey) return 'Section Padding'
    if (activeFieldKey?.startsWith('nav_link::')) return 'Moving Nav Link'
    if (activeFieldKey === 'title') return 'Moving Title'
    if (activeFieldKey === 'subtitle') return 'Moving Subtitle'
    if (activeFieldKey === 'description') return 'Moving Description'
    if (activeFieldKey === 'buttonText') return 'Primary Button'
    if (activeFieldKey === 'secondaryButtonText') return 'Secondary Button'
    return `Moving ${activeFieldKey.replace('_text', '').replace('_', ' ')}`
  }

  const label = getLabel()
  const currentSize = getCurrentSize()

  const isTextField = activeFieldKey && (activeFieldKey === 'title' || activeFieldKey === 'subtitle' || activeFieldKey === 'description' || activeFieldKey === 'buttonText' || activeFieldKey === 'secondaryButtonText' || activeFieldKey.startsWith('nav_link::') || activeFieldKey.startsWith('custom_field::') || activeFieldKey.startsWith('utility_icon::') || activeFieldKey === 'logo_text')

  return (
    <div 
      key={activeSectionId}
      data-dpad 
      className="absolute z-[9999] select-none" 
      style={{ 
        pointerEvents: 'all',
        bottom: `calc(2rem - ${position.y}px)`,
        right: `calc(2rem - ${position.x}px)`,
        cursor: isDragging ? 'grabbing' : 'auto'
      }}
    >
      {/* Label / Drag Handle */}
      <div 
        className="text-center mb-2 cursor-grab active:cursor-grabbing group p-2 flex flex-col items-center"
        onMouseDown={(e) => {
          setIsDragging(true)
          setDragStart({ x: e.clientX, y: e.clientY })
        }}
      >
        <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full border border-gray-200 shadow-sm group-hover:border-primary/50 group-hover:text-primary transition-all">
          <Move size={10} className="text-gray-400 group-hover:text-primary" />
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
            {label}
          </span>
        </div>
      </div>

      {/* D-Pad Container */}
      <div className="bg-white/95 backdrop-blur-2xl border border-gray-200/50 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.15)] p-5 w-52 transition-all duration-300 hover:shadow-[0_30px_60px_rgba(0,0,0,0.2)]">
        
        {/* Reorder Section */}
        <div className="flex items-center justify-between gap-2 mb-4 p-1 bg-gray-50/50 rounded-2xl border border-gray-100">
          <button
            onMouseDown={(e) => { e.preventDefault(); moveSection('up') }}
            className="flex-1 flex flex-col items-center justify-center py-2.5 rounded-xl bg-white hover:bg-primary hover:text-white text-gray-500 transition-all duration-200 shadow-sm border border-gray-100 active:scale-95 group"
            title="Move section up"
          >
            <ChevronUp size={16} className="group-hover:-translate-y-0.5 transition-transform" />
            <span className="text-[8px] font-bold uppercase mt-0.5">Move Up</span>
          </button>
          
          <div className="w-px h-8 bg-gray-200" />
          
          <button
            onMouseDown={(e) => { e.preventDefault(); moveSection('down') }}
            className="flex-1 flex flex-col items-center justify-center py-2.5 rounded-xl bg-white hover:bg-primary hover:text-white text-gray-500 transition-all duration-200 shadow-sm border border-gray-100 active:scale-95 group"
            title="Move section down"
          >
            <span className="text-[8px] font-bold uppercase mb-0.5">Move Down</span>
            <ChevronDown size={16} className="group-hover:translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Padding Controls Grid */}
        <div className="grid grid-cols-3 gap-2 items-center justify-items-center">
          <div />
          <button
            onMouseDown={(e) => { e.preventDefault(); send('top', 5) }}
            className="w-11 h-11 flex items-center justify-center rounded-2xl bg-gray-50 hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-all shadow-sm border border-gray-100 active:scale-95"
            title="Up / Less padding"
          >
            <ChevronUp size={20} strokeWidth={2} />
          </button>
          <div />

          <button
            onMouseDown={(e) => { e.preventDefault(); send('left', 5) }}
            className="w-11 h-11 flex items-center justify-center rounded-2xl bg-gray-50 hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-all shadow-sm border border-gray-100 active:scale-95"
            title="Left / Less padding"
          >
            <ChevronLeft size={20} strokeWidth={2} />
          </button>

          <button
            onMouseDown={(e) => { e.preventDefault(); reset() }}
            className="w-11 h-11 flex items-center justify-center rounded-full bg-primary/5 hover:bg-primary/10 text-primary transition-all shadow-inner border border-primary/10 active:scale-90"
            title="Reset"
          >
            <Move size={16} strokeWidth={2.5} />
          </button>

          <button
            onMouseDown={(e) => { e.preventDefault(); send('right', 5) }}
            className="w-11 h-11 flex items-center justify-center rounded-2xl bg-gray-50 hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-all shadow-sm border border-gray-100 active:scale-95"
            title="Right / More padding"
          >
            <ChevronRight size={20} strokeWidth={2} />
          </button>

          <div />
          <button
            onMouseDown={(e) => { e.preventDefault(); send('bottom', 5) }}
            className="w-11 h-11 flex items-center justify-center rounded-2xl bg-gray-50 hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-all shadow-sm border border-gray-100 active:scale-95"
            title="Down / More padding"
          >
            <ChevronDown size={20} strokeWidth={2} />
          </button>
          <div />
        </div>

        {/* Vertical Shortcuts & Gap */}
        <div className="mt-5 pt-4 border-t border-gray-100 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <button
              onMouseDown={(e) => { e.preventDefault(); send('top', 10) }}
              className="flex items-center justify-center gap-1.5 text-[9px] font-black tracking-tighter text-gray-400 hover:text-primary py-2.5 rounded-xl bg-gray-50/50 hover:bg-primary/5 border border-gray-100/50 transition-all active:scale-95 uppercase"
            >
              <ChevronUp size={12} strokeWidth={3} /> Add Top
            </button>
            <button
              onMouseDown={(e) => { e.preventDefault(); send('bottom', 10) }}
              className="flex items-center justify-center gap-1.5 text-[9px] font-black tracking-tighter text-gray-400 hover:text-primary py-2.5 rounded-xl bg-gray-50/50 hover:bg-primary/5 border border-gray-100/50 transition-all active:scale-95 uppercase"
            >
              <ChevronDown size={12} strokeWidth={3} /> Less Btm
            </button>
          </div>

          {/* Gap Control */}
          <div className="flex items-center justify-between gap-3 p-1.5 bg-secondary/5 rounded-xl border border-secondary/10">
             <button
              onMouseDown={(e) => { e.preventDefault(); updateGap(-1) }}
              className="w-8 h-8 flex items-center justify-center rounded-lg bg-white text-secondary hover:bg-secondary hover:text-white transition-all shadow-sm border border-secondary/10 active:scale-90"
            >
              -
            </button>
            <span className="text-[9px] font-bold text-secondary uppercase tracking-tighter">Inner Gap</span>
            <button
              onMouseDown={(e) => { e.preventDefault(); updateGap(1) }}
              className="w-8 h-8 flex items-center justify-center rounded-lg bg-white text-secondary hover:bg-secondary hover:text-white transition-all shadow-sm border border-secondary/10 active:scale-90"
            >
              +
            </button>
          </div>

          {/* ═══ Enhanced Size Control ═══ */}
          {(activeSectionId === 'header' || isTextField) && (
            <div className="space-y-2">
              {/* Size +/- with live value display */}
              <div className="flex items-center justify-between gap-2 p-1.5 bg-primary/5 rounded-xl border border-primary/10">
                <button
                  onMouseDown={(e) => { e.preventDefault(); updateSize(-1) }}
                  className="w-8 h-8 flex items-center justify-center rounded-lg bg-white text-primary hover:bg-primary hover:text-white transition-all shadow-sm border border-primary/10 active:scale-90 font-bold"
                >
                  -
                </button>
                <div className="flex flex-col items-center gap-0.5 min-w-[3.5rem]">
                  <div className="flex items-center gap-1">
                    <Ruler size={10} className="text-primary/60" />
                    <span className="text-[9px] font-bold text-primary uppercase tracking-tighter">
                      {isTextField ? 'Size' : 'Height'}
                    </span>
                  </div>
                  <span className="text-[11px] font-black text-primary tabular-nums">
                    {currentSize}<span className="text-[8px] font-medium text-primary/50 ml-0.5">px</span>
                  </span>
                </div>
                <button
                  onMouseDown={(e) => { e.preventDefault(); updateSize(1) }}
                  className="w-8 h-8 flex items-center justify-center rounded-lg bg-white text-primary hover:bg-primary hover:text-white transition-all shadow-sm border border-primary/10 active:scale-90 font-bold"
                >
                  +
                </button>
              </div>

              {/* Quick Size Presets (header only) */}
              {!isTextField && activeSectionId === 'header' && (
                <div className="grid grid-cols-5 gap-1">
                  {HEIGHT_PRESETS.map((preset) => (
                    <button
                      key={preset.label}
                      onMouseDown={(e) => { e.preventDefault(); setHeightPreset(preset.val) }}
                      className={`py-1.5 text-[8px] font-black uppercase tracking-wider rounded-lg border transition-all active:scale-90 ${
                        currentSize === preset.val
                          ? 'bg-primary text-white border-primary shadow-md shadow-primary/25 scale-105'
                          : 'bg-white text-gray-400 border-gray-100 hover:border-primary/40 hover:text-primary'
                      }`}
                      title={preset.tooltip}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              )}

              {/* Canva-like Formatting Toolbar */}
              {isTextField && !activeFieldKey?.startsWith('utility_icon::') && (
                <div className="flex items-center gap-1 justify-between p-1 bg-gray-50 rounded-lg border border-gray-100 mt-2">
                  <div className="flex items-center gap-0.5">
                    <button
                      onMouseDown={(e) => { e.preventDefault(); updateFieldSetting('weight', getFieldSetting('weight', 'normal') === 'bold' ? 'normal' : 'bold') }}
                      className={`p-1.5 rounded transition-all active:scale-95 ${getFieldSetting('weight', 'normal') === 'bold' ? 'bg-primary/10 text-primary' : 'text-gray-500 hover:bg-gray-200'}`}
                      title="Bold"
                    >
                      <Bold size={13} strokeWidth={getFieldSetting('weight', 'normal') === 'bold' ? 3 : 2} />
                    </button>
                    <button
                      onMouseDown={(e) => { e.preventDefault(); updateFieldSetting('style', getFieldSetting('style', 'normal') === 'italic' ? 'normal' : 'italic') }}
                      className={`p-1.5 rounded transition-all active:scale-95 ${getFieldSetting('style', 'normal') === 'italic' ? 'bg-primary/10 text-primary' : 'text-gray-500 hover:bg-gray-200'}`}
                      title="Italic"
                    >
                      <Italic size={13} />
                    </button>
                    <button
                      onMouseDown={(e) => { e.preventDefault(); updateFieldSetting('decoration', getFieldSetting('decoration', 'none') === 'underline' ? 'none' : 'underline') }}
                      className={`p-1.5 rounded transition-all active:scale-95 ${getFieldSetting('decoration', 'none') === 'underline' ? 'bg-primary/10 text-primary' : 'text-gray-500 hover:bg-gray-200'}`}
                      title="Underline"
                    >
                      <Underline size={13} />
                    </button>
                  </div>
                  <div className="w-px h-4 bg-gray-200" />
                  <div className="flex items-center gap-0.5">
                    <button
                      onMouseDown={(e) => { e.preventDefault(); updateFieldSetting('align', 'left') }}
                      className={`p-1.5 rounded transition-all active:scale-95 ${getFieldSetting('align', 'left') === 'left' ? 'bg-primary/10 text-primary' : 'text-gray-500 hover:bg-gray-200'}`}
                      title="Align Left"
                    >
                      <AlignLeft size={13} />
                    </button>
                    <button
                      onMouseDown={(e) => { e.preventDefault(); updateFieldSetting('align', 'center') }}
                      className={`p-1.5 rounded transition-all active:scale-95 ${getFieldSetting('align', 'left') === 'center' ? 'bg-primary/10 text-primary' : 'text-gray-500 hover:bg-gray-200'}`}
                      title="Align Center"
                    >
                      <AlignCenter size={13} />
                    </button>
                    <button
                      onMouseDown={(e) => { e.preventDefault(); updateFieldSetting('align', 'right') }}
                      className={`p-1.5 rounded transition-all active:scale-95 ${getFieldSetting('align', 'left') === 'right' ? 'bg-primary/10 text-primary' : 'text-gray-500 hover:bg-gray-200'}`}
                      title="Align Right"
                    >
                      <AlignRight size={13} />
                    </button>
                  </div>
                </div>
              )}

              {/* Icon Picker for Utility Icons */}
              {activeFieldKey?.startsWith('utility_icon::') && (
                <div className="mt-2 p-1.5 bg-gray-50 rounded-lg border border-gray-100">
                  <div className="text-[9px] font-bold text-gray-400 uppercase mb-1.5 text-center">Select Icon</div>
                  <div className="grid grid-cols-5 gap-1">
                    {[
                      { name: 'search', Icon: Search },
                      { name: 'heart', Icon: Heart },
                      { name: 'cart', Icon: ShoppingBag },
                      { name: 'user', Icon: User },
                      { name: 'menu', Icon: Menu },
                      { name: 'settings', Icon: Settings },
                      { name: 'bell', Icon: Bell },
                      { name: 'mail', Icon: Mail },
                      { name: 'phone', Icon: Phone },
                      { name: 'trash', Icon: Trash2 },
                      { name: 'box', Icon: Box },
                      { name: 'home', Icon: Home },
                      { name: 'message', Icon: MessageSquare },
                      { name: 'globe', Icon: Globe },
                      { name: 'x', Icon: X },
                    ].map((item) => (
                      <button
                        key={item.name}
                        onMouseDown={(e) => {
                          e.preventDefault();
                          const id = activeFieldKey.split('::')[1];
                          window.parent.postMessage({ type: 'UPDATE_UTILITY_ICON', sectionId: activeSectionId, id, fields: { icon: item.name } }, '*');
                        }}
                        className="p-1.5 rounded hover:bg-gray-200 flex items-center justify-center text-gray-500 hover:text-primary transition-all active:scale-90"
                        title={item.name}
                      >
                        <item.Icon size={14} />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ═══ Color Picker ═══ */}
          {getActiveColorKey() && (
            <div className="pt-3 border-t border-gray-100 flex flex-col gap-2">
              <div className="flex items-center gap-2 bg-gray-50 p-1.5 rounded-xl border border-gray-200">
                <div className="relative w-7 h-7 flex-shrink-0 rounded-lg overflow-hidden border border-gray-200 shadow-sm">
                  <input
                    type="color"
                    value={getCurrentColor() && getCurrentColor().startsWith('#') ? getCurrentColor().substring(0, 7) : '#000000'}
                    onChange={(e) => updateColor(e.target.value)}
                    className="absolute -top-2 -left-2 w-12 h-12 cursor-pointer"
                  />
                </div>
                <input
                  type="text"
                  value={getCurrentColor()}
                  onChange={(e) => updateColor(e.target.value)}
                  placeholder="#000000"
                  className="w-full bg-white text-[10px] uppercase font-mono text-gray-700 outline-none px-2 py-1.5 rounded-lg border border-gray-200 shadow-sm"
                />
              </div>
            </div>
          )}

          {/* ═══ Add Custom Field Button ═══ */}
          <div className="pt-3 border-t border-gray-100 mt-2">
            <button
              onMouseDown={(e) => {
                e.preventDefault();
                window.parent.postMessage({ type: 'ADD_CUSTOM_FIELD', sectionId: activeSectionId }, '*');
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-500 hover:text-primary transition-all shadow-sm border border-gray-200 active:scale-95"
            >
              <span className="text-[14px] font-bold">+</span>
              <span className="text-[10px] font-bold uppercase tracking-wider">Add Field</span>
            </button>
          </div>
        </div>
      </div>

      {/* Active section indicator */}
      <div className="text-center mt-1.5">
        <span className="text-[10px] text-gray-400 font-mono">{activeSectionId}</span>
      </div>
    </div>
  )
}
