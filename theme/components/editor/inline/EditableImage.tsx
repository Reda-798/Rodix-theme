'use client'

import React from 'react'
import { useIframeModeStore } from '@/theme/stores/iframeModeStore'
import Image from 'next/image'

interface EditableImageProps {
  sectionId: string
  settingKey: string
  src: string
  alt: string
  className?: string
  aspectRatio?: string
  [key: string]: any
}

export default function EditableImage({
  sectionId,
  settingKey,
  src,
  alt,
  className = '',
  aspectRatio = 'aspect-square',
  ...props
}: EditableImageProps) {
  const { isEditorMode: globalIsEditor, viewMode } = useIframeModeStore()
  const isEditable = globalIsEditor && viewMode === 'edit'

  const handleClick = (e: React.MouseEvent) => {
    if (!isEditable) return
    e.stopPropagation()
    e.preventDefault()

    // Tell parent editor which field/section is focused (sidebar sync)
    window.parent.postMessage(
      { type: 'FIELD_SELECTED', sectionId, settingKey },
      '*'
    )
    
    // Dispatch a local DOM event so the SectionDPad inside this iframe reacts
    window.dispatchEvent(new CustomEvent('section-active', { 
      detail: { sectionId, settingKey } 
    }))
  }

  return (
    <div 
      className={`relative group overflow-hidden ${aspectRatio} ${className} ${isEditable ? 'cursor-pointer' : ''}`}
      onClick={handleClick}
      {...props}
    >
      <Image
        src={src}
        alt={alt}
        fill
        className={`object-cover transition-transform duration-500 ${isEditable ? 'group-hover:scale-105' : ''}`}
      />
      
      {isEditable && (
        <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <div className="bg-white/90 p-2 rounded-full shadow-lg transform scale-90 group-hover:scale-100 transition-transform">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>
          </div>
          <div className="absolute inset-0 border-2 border-primary/50 pointer-events-none" />
        </div>
      )}
    </div>
  )
}
