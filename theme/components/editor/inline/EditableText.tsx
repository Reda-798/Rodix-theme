'use client'

import React, { useEffect, useState, forwardRef } from 'react'
import { useIframeModeStore } from '@/theme/stores/iframeModeStore'

export interface EditableTextProps {
  sectionId: string;
  settingKey?: string;
  initialValue?: string | React.ReactNode;
  children?: React.ReactNode;
  as?: React.ElementType;
  className?: string;
  [key: string]: any;
}

const EditableText = forwardRef<HTMLElement, EditableTextProps>(({
  sectionId,
  settingKey,
  initialValue,
  children,
  as: Component = 'span',
  className = '',
  ...props
}, ref) => {
  const { isEditorMode: globalIsEditor, viewMode } = useIframeModeStore()
  const isEditable = globalIsEditor && viewMode === 'edit'

  const handleClick = (e: React.MouseEvent) => {
    if (!isEditable) return
    e.stopPropagation()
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

  const handleBlur = (e: React.FocusEvent<HTMLElement>) => {
    if (isEditable && settingKey) {
      const newValue = e.currentTarget.innerText
      window.parent.postMessage(
        { type: 'UPDATE_SETTING', sectionId, settingKey, newValue },
        '*'
      )
    }
  }

  const componentProps = { ...props }
  if (isEditable && (Component === 'a' || componentProps.href)) {
    delete componentProps.href
  }

  return (
    <Component
      ref={ref}
      className={`${className} ${isEditable ? 'outline-none cursor-text hover:ring-2 hover:ring-primary/30 focus:ring-2 focus:ring-primary/50 transition-all' : ''}`}
      onClick={handleClick}
      onBlur={handleBlur}
      contentEditable={isEditable ? true : undefined}
      suppressContentEditableWarning={isEditable ? true : undefined}
      {...componentProps}
    >
      {initialValue !== undefined ? initialValue : children}
    </Component>
  )
})

EditableText.displayName = 'EditableText'

export default EditableText
