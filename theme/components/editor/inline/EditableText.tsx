'use client'

import React, { useEffect, useState, forwardRef } from 'react'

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
  const [isEditor, setIsEditor] = useState(false)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search)
      if (urlParams.get('editor') === 'true') {
        setIsEditor(true)
      }
    }
  }, [])

  const handleClick = (e: React.MouseEvent) => {
    if (!isEditor) return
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
    if (isEditor && settingKey) {
      const newValue = e.currentTarget.innerText
      window.parent.postMessage(
        { type: 'UPDATE_SETTING', sectionId, settingKey, newValue },
        '*'
      )
    }
  }

  return (
    <Component
      ref={ref}
      className={`${className} ${isEditor ? 'outline-none cursor-text hover:ring-2 hover:ring-primary/30 focus:ring-2 focus:ring-primary/50 rounded-sm px-0.5 transition-all' : ''}`}
      onClick={handleClick}
      onBlur={handleBlur}
      contentEditable={isEditor ? true : undefined}
      suppressContentEditableWarning={isEditor ? true : undefined}
      {...props}
    >
      {initialValue !== undefined ? initialValue : children}
    </Component>
  )
})

EditableText.displayName = 'EditableText'

export default EditableText
