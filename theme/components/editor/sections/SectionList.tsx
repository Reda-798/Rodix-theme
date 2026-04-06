'use client'

import React from 'react'
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core'
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { restrictToVerticalAxis, restrictToParentElement } from '@dnd-kit/modifiers'
import { SortableSectionItem } from './SortableSectionItem'
import { useEditorStore } from '@/theme/stores/useEditorStore'

export default function SectionList() {
  const [mounted, setMounted] = React.useState(false)
  const { pages, currentPage, reorderSections } = useEditorStore()
  const sections = pages[currentPage] || []

  React.useEffect(() => {
    setMounted(true)
  }, [])

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    
    if (over && active.id !== over.id) {
      reorderSections(active.id as string, over.id as string)
    }
  }

  if (!mounted) return <div className="space-y-2 pb-4 pt-4" />

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
      modifiers={[restrictToVerticalAxis, restrictToParentElement]}
    >
      <SortableContext
        items={sections.map((s) => s.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="space-y-2 pb-4 pt-4">
          {sections.map((section) => (
            <SortableSectionItem key={section.id} section={section} />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  )
}
