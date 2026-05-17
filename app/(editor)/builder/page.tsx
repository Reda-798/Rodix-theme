'use client'

import React, { useEffect, useRef } from 'react'
import PreviewFrame from '@/theme/components/editor/PreviewFrame'
import { useEditorStore } from '@/theme/stores/useEditorStore'

export default function BuilderPage() {
  const { currentPage, pages, selectedSectionId, setSelectedSectionId, setActiveTab, setFocusedFieldKey, updateSectionSettings, viewMode, activeDevice } = useEditorStore()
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
        const { sectionId, fieldKey, delta } = event.data
        if (sectionId) {
          useEditorStore.getState().incrementSectionHeight(sectionId, delta, fieldKey)
        }
      }

      if (event.data.type === 'SET_HEIGHT') {
        const { sectionId, fieldKey, value } = event.data
        if (sectionId && typeof value === 'number') {
          useEditorStore.getState().setSectionHeight(sectionId, value, fieldKey)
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

      if (event.data.type === 'ADD_UTILITY_ICON') {
        const { sectionId } = event.data
        if (sectionId) {
          useEditorStore.getState().addUtilityIcon(sectionId)
        }
      }

      if (event.data.type === 'REMOVE_UTILITY_ICON') {
        const { sectionId, id } = event.data
        if (sectionId && id) {
          useEditorStore.getState().removeUtilityIcon(sectionId, id)
        }
      }

      if (event.data.type === 'INCREMENT_FIELD_OFFSET') {
        const { sectionId, fieldKey, direction, delta } = event.data
        if (sectionId && fieldKey && direction) {
          useEditorStore.getState().incrementFieldOffset(sectionId, fieldKey, direction, delta)
        }
      }

      if (event.data.type === 'SET_FIELD_OFFSET') {
        const { sectionId, fieldKey, x, y } = event.data
        if (sectionId && fieldKey) {
          useEditorStore.getState().updateSectionSettings(sectionId, {
            [`${fieldKey}_offset_x`]: x,
            [`${fieldKey}_offset_y`]: y
          })
        }
      }

      if (event.data.type === 'UPDATE_NAV_LINK') {
        const { sectionId, id, fields } = event.data
        if (sectionId && id && fields) {
          useEditorStore.getState().updateNavLink(sectionId, id, fields)
        }
      }

      if (event.data.type === 'UPDATE_UTILITY_ICON') {
        const { sectionId, id, fields } = event.data
        if (sectionId && id && fields) {
          useEditorStore.getState().updateUtilityIcon(sectionId, id, fields)
        }
      }

      if (event.data.type === 'UPDATE_CUSTOM_FIELD_LAYOUT') {
        const { sectionId, fieldId, updates } = event.data
        if (sectionId && fieldId && updates) {
          useEditorStore.getState().updateCustomField(sectionId, fieldId, updates)
        }
      }

      if (event.data.type === 'ADD_CUSTOM_FIELD') {
        const { sectionId } = event.data
        if (sectionId) {
          useEditorStore.getState().addCustomField(sectionId, 'center')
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
      } catch { }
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

  // Broadcast view mode (Edit/Preview)
  useEffect(() => {
    iframeRef.current?.contentWindow?.postMessage(
      { type: 'VIEW_MODE_UPDATE', mode: viewMode },
      '*'
    )
  }, [viewMode])

  // Broadcast device mode (Desktop/Mobile)
  useEffect(() => {
    const activeDevice = useEditorStore.getState().activeDevice
    iframeRef.current?.contentWindow?.postMessage(
      { type: 'DEVICE_MODE_UPDATE', device: activeDevice },
      '*'
    )
  }, [useEditorStore.getState().activeDevice])

  const safePage = (currentPage && !currentPage.startsWith('/builder')) ? currentPage : '/'

  return (
    <PreviewFrame>
      <iframe
        ref={iframeRef}
        key={safePage}
        src={`${safePage}${safePage.includes('?') ? '&' : '?'}editor=true`}
        className="w-full h-full border-0 rounded-none bg-white"
        title="Storefront Preview"
      />
    </PreviewFrame>
  )
}

