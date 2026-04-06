'use client'

import React, { useEffect, useRef } from 'react'
import PreviewFrame from '@/theme/components/editor/PreviewFrame'
import { useEditorStore } from '@/theme/stores/useEditorStore'

export default function BuilderPage() {
  const { currentPage, pages, selectedSectionId, setSelectedSectionId, setActiveTab, setFocusedFieldKey, updateSectionSettings } = useEditorStore()
  const iframeRef = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      // In a real application, you would also verify event.origin here for security
      if (!event.data) return;

      if (event.data.type === 'SECTION_SELECTED_FROM_IFRAME' || event.data.type === 'FIELD_SELECTED') {
        const { sectionId, settingKey } = event.data
        if (sectionId) {
          setActiveTab('sections')
          setSelectedSectionId(sectionId)
          if (settingKey) {
            setFocusedFieldKey(settingKey)
          }
        }
      }

      if (event.data.type === 'UPDATE_SETTING') {
        const { sectionId, settingKey, newValue } = event.data
        if (sectionId && settingKey) {
          updateSectionSettings(sectionId, { [settingKey]: newValue })
        }
      }

      if (event.data.type === 'INCREMENT_SPACING') {
        const { sectionId, direction, delta } = event.data
        if (sectionId && direction) {
          useEditorStore.getState().incrementSectionPadding(sectionId, direction, delta)
        }
      }

      if (event.data.type === 'RESET_SPACING') {
        const { sectionId } = event.data
        if (sectionId) {
          useEditorStore.getState().resetSectionPadding(sectionId)
        }
      }
      if (event.data.type === 'MOVE_SECTION') {
        const { sectionId, direction } = event.data
        if (sectionId && direction === 'up') {
          useEditorStore.getState().moveSectionUp(sectionId)
        } else if (sectionId && direction === 'down') {
          useEditorStore.getState().moveSectionDown(sectionId)
        }
      }

      if (event.data.type === 'UPDATE_GAP') {
        const { sectionId, delta } = event.data
        if (sectionId) {
          useEditorStore.getState().incrementSectionGap(sectionId, delta)
        }
      }

      if (event.data.type === 'UPDATE_HEIGHT') {
        const { sectionId, delta } = event.data
        if (sectionId) {
          useEditorStore.getState().incrementSectionHeight(sectionId, delta)
        }
      }

      if (event.data.type === 'ADD_NAV_LINK') {
        const { sectionId } = event.data
        if (sectionId) {
          useEditorStore.getState().addNavLink(sectionId)
        }
      }

      if (event.data.type === 'REMOVE_NAV_LINK') {
        const { sectionId, id } = event.data
        if (sectionId && id) {
          useEditorStore.getState().removeNavLink(sectionId, id)
        }
      }

      if (event.data.type === 'INCREMENT_FIELD_OFFSET') {
        const { sectionId, fieldKey, direction, delta } = event.data
        if (sectionId && fieldKey && direction) {
          useEditorStore.getState().incrementFieldOffset(sectionId, fieldKey, direction, delta)
        }
      }
    }

    // Attach listener
    window.addEventListener('message', handleMessage)

    // Cleanup
    return () => {
      window.removeEventListener('message', handleMessage)
    }
  }, [setSelectedSectionId, setActiveTab])

  // Broadcast sections to iframe whenever they change
  useEffect(() => {
    const iframe = iframeRef.current
    if (!iframe) return

    const sections = pages[currentPage] || []

    const send = () => {
      try {
        iframe.contentWindow?.postMessage(
          { type: 'SECTIONS_UPDATE', sections },
          '*'
        )
      } catch {}
    }

    // Send immediately and also after iframe load (in case it just mounted)
    send()
    iframe.addEventListener('load', send)
    return () => iframe.removeEventListener('load', send)
  }, [pages, currentPage])

  // Broadcast selected section for highlighting
  useEffect(() => {
    iframeRef.current?.contentWindow?.postMessage(
      { type: 'SELECTED_SECTION_UPDATE', sectionId: selectedSectionId },
      '*'
    )
  }, [selectedSectionId])

  return (
    <PreviewFrame>
      <iframe
        ref={iframeRef}
        key={currentPage}
        src={`http://localhost:3001${currentPage}${currentPage.includes('?') ? '&' : '?'}editor=true`}
        className="w-full h-full border-0 rounded-none bg-white"
        title="Storefront Preview"
      />
    </PreviewFrame>
  )
}
