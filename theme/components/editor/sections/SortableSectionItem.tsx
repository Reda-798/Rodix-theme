'use client'

import React from 'react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical, Eye, EyeOff, Trash2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { EditorSection, useEditorStore } from '@/theme/stores/useEditorStore'

interface SortableSectionItemProps {
  section: EditorSection
}

export function SortableSectionItem({ section }: SortableSectionItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: section.id })

  const { selectedSectionId, setSelectedSectionId, toggleSectionVisibility, removeSection } = useEditorStore()

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  const isSelected = selectedSectionId === section.id

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "group relative flex items-center gap-3 p-3 bg-white border border-gray-100 rounded-xl transition-all duration-200",
        isSelected ? "ring-2 ring-primary border-transparent shadow-md" : "hover:border-gray-200 hover:shadow-sm",
        isDragging && "opacity-50 z-50 shadow-2xl",
        !section.isVisible && "bg-gray-50/50"
      )}
      onClick={() => setSelectedSectionId(section.id)}
    >
      {/* Drag Handle */}
      <button
        {...attributes}
        {...listeners}
        className="p-1 text-gray-300 hover:text-gray-500 cursor-grab active:cursor-grabbing transition-colors"
        onClick={(e) => e.stopPropagation()}
      >
        <GripVertical size={16} />
      </button>

      {/* Section Info */}
      <div className="flex-1 min-w-0">
        <h4 className={cn(
          "text-sm font-medium truncate transition-colors",
          !section.isVisible ? "text-gray-400" : "text-gray-700",
          isSelected && "text-primary"
        )}>
          {section.name}
        </h4>
        <span className="text-[10px] text-gray-400 uppercase tracking-tight">{section.type}</span>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={(e) => {
            e.stopPropagation()
            toggleSectionVisibility(section.id)
          }}
          className={cn(
            "p-1.5 rounded-md transition-colors",
            section.isVisible ? "text-gray-400 hover:bg-gray-100 hover:text-gray-600" : "text-primary hover:bg-primary/10"
          )}
          title={section.isVisible ? "Hide section" : "Show section"}
        >
          {section.isVisible ? <Eye size={14} /> : <EyeOff size={14} />}
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation()
            removeSection(section.id)
          }}
          className="p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-500 rounded-md transition-colors"
          title="Delete section"
        >
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  )
}
