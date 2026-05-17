'use client'

import React from 'react'
import EditableText from './EditableText'

interface CustomField {
  id: string
  value: string
  anchor?: 'center' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
  offset_x?: number
  offset_y?: number
  font_size?: number
  color?: string
  weight?: string
  style?: string
  decoration?: string
  align?: string
}

interface CustomFieldsRendererProps {
  sectionId: string
  fields?: CustomField[]
}

export default function CustomFieldsRenderer({ sectionId, fields = [] }: CustomFieldsRendererProps) {
  if (!fields || fields.length === 0) return null

  return (
    <>
      {fields.map((field) => {
        // Calculate the anchoring style
        let anchorStyles: React.CSSProperties = {}
        switch (field.anchor) {
          case 'top-left':
            anchorStyles = { top: 0, left: 0 }
            break
          case 'top-right':
            anchorStyles = { top: 0, right: 0 }
            break
          case 'bottom-left':
            anchorStyles = { bottom: 0, left: 0 }
            break
          case 'bottom-right':
            anchorStyles = { bottom: 0, right: 0 }
            break
          case 'center':
          default:
            anchorStyles = { top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }
            break
        }

        // Apply offset based on the anchor
        const finalTransform = field.anchor === 'center' || !field.anchor
          ? `translate(calc(-50% + ${field.offset_x || 0}px), calc(-50% + ${field.offset_y || 0}px))`
          : `translate(${field.offset_x || 0}px, ${field.offset_y || 0}px)`

        return (
          <div
            key={field.id}
            className="absolute z-40"
            style={{
              ...anchorStyles,
              transform: finalTransform,
              transition: 'transform 0.1s ease-out'
            }}
          >
            <EditableText
              as="div"
              sectionId={sectionId}
              settingKey={`custom_field::${field.id}`}
              initialValue={field.value}
              style={{
                fontSize: field.font_size ? `${field.font_size}px` : undefined,
                color: field.color,
                fontWeight: field.weight,
                fontStyle: field.style,
                textDecoration: field.decoration,
                textAlign: (field.align as any) || 'left',
              }}
            />
          </div>
        )
      })}
    </>
  )
}
