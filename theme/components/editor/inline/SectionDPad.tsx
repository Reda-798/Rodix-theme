'use client'

import React, { useEffect, useState } from 'react'
import { ChevronUp, ChevronDown, ChevronLeft, ChevronRight, Move } from 'lucide-react'

export default function SectionDPad() {
  const [activeSectionId, setActiveSectionId] = useState<string | null>(null)
  const [activeFieldKey, setActiveFieldKey] = useState<string | null>(null)

  useEffect(() => {
    const onSectionActive = (e: Event) => {
      const detail = (e as CustomEvent).detail
      setActiveSectionId(detail.sectionId)
      setActiveFieldKey(detail.settingKey || null)
    }
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      // If the click is inside an editable field or the D-pad itself, do nothing
      if (target.closest('[contenteditable]') || target.closest('[data-dpad]')) {
        return
      }
      setActiveSectionId(null)
      setActiveFieldKey(null)
    }
    window.addEventListener('section-active', onSectionActive)
    document.addEventListener('click', onDocClick, true)
    return () => {
      window.removeEventListener('section-active', onSectionActive)
      document.removeEventListener('click', onDocClick, true)
    }
  }, [])

  if (!activeSectionId) return null

  const send = (direction: 'top' | 'right' | 'bottom' | 'left', delta: number) => {
    if (!activeSectionId) return
    
    if (activeFieldKey) {
      window.parent.postMessage(
        { type: 'INCREMENT_FIELD_OFFSET', sectionId: activeSectionId, fieldKey: activeFieldKey, direction, delta },
        '*'
      )
    } else {
      window.parent.postMessage(
        { type: 'INCREMENT_SPACING', sectionId: activeSectionId, direction, delta },
        '*'
      )
    }
  }

  const moveSection = (direction: 'up' | 'down') => {
    if (!activeSectionId) return
    window.parent.postMessage(
      { type: 'MOVE_SECTION', sectionId: activeSectionId, direction },
      '*'
    )
  }

  const updateGap = (delta: number) => {
    if (!activeSectionId) return
    window.parent.postMessage(
      { type: 'UPDATE_GAP', sectionId: activeSectionId, delta },
      '*'
    )
  }

  const reset = () => {
    if (!activeSectionId) return
    window.parent.postMessage(
      { type: 'RESET_SPACING', sectionId: activeSectionId },
      '*'
    )
  }

  const getLabel = () => {
    if (!activeFieldKey) return 'Section Padding'
    if (activeFieldKey.startsWith('nav_link::')) return 'Moving Nav Link'
    return `Moving ${activeFieldKey.replace('_text', '').replace('_', ' ')}`
  }

  const label = getLabel()

  return (
    <div 
      key={activeSectionId}
      data-dpad 
      className="fixed bottom-8 right-8 z-[9999] select-none" 
      style={{ pointerEvents: 'all' }}
    >
      {/* Label */}
      <div className="text-center mb-2">
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest bg-white/80 backdrop-blur-sm px-2 py-0.5 rounded-full border border-gray-200 shadow-sm">
          {label}
        </span>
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
          
          {/* Correction for original Add Top shortcut having ChevronDown icon */}
          {/* Correction for original Less Btm shortcut having ChevronUp icon */}

          {/* Gap Control */}
          <div className="flex items-center justify-between gap-3 p-1.5 bg-secondary/5 rounded-xl border border-secondary/10">
             <button
              onMouseDown={(e) => { e.preventDefault(); updateGap(-4) }}
              className="w-8 h-8 flex items-center justify-center rounded-lg bg-white text-secondary hover:bg-secondary hover:text-white transition-all shadow-sm border border-secondary/10 active:scale-90"
            >
              -
            </button>
            <span className="text-[9px] font-bold text-secondary uppercase tracking-tighter">Inner Gap</span>
            <button
              onMouseDown={(e) => { e.preventDefault(); updateGap(4) }}
              className="w-8 h-8 flex items-center justify-center rounded-lg bg-white text-secondary hover:bg-secondary hover:text-white transition-all shadow-sm border border-secondary/10 active:scale-90"
            >
              +
            </button>
          </div>

          {/* Height Control (only for header for now) */}
          {activeSectionId === 'header' && (
            <div className="flex items-center justify-between gap-3 p-1.5 bg-primary/5 rounded-xl border border-primary/10">
              <button
                onMouseDown={(e) => { e.preventDefault(); window.parent.postMessage({ type: 'UPDATE_HEIGHT', sectionId: activeSectionId, delta: -4 }, '*') }}
                className="w-8 h-8 flex items-center justify-center rounded-lg bg-white text-primary hover:bg-primary hover:text-white transition-all shadow-sm border border-primary/10 active:scale-90"
              >
                -
              </button>
              <span className="text-[9px] font-bold text-primary uppercase tracking-tighter">Height</span>
              <button
                onMouseDown={(e) => { e.preventDefault(); window.parent.postMessage({ type: 'UPDATE_HEIGHT', sectionId: activeSectionId, delta: 4 }, '*') }}
                className="w-8 h-8 flex items-center justify-center rounded-lg bg-white text-primary hover:bg-primary hover:text-white transition-all shadow-sm border border-primary/10 active:scale-90"
              >
                +
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Active section indicator */}
      <div className="text-center mt-1.5">
        <span className="text-[10px] text-gray-400 font-mono">{activeSectionId}</span>
      </div>
    </div>
  )
}
