'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import themeConfig from '@/theme/theme.config'
import { useUiStore } from '@/theme/stores/uiStore'
import EditableText from '@/theme/components/editor/inline/EditableText'
import { useIframeModeStore } from '@/theme/stores/iframeModeStore'

interface AnnouncementBarProps {
  id?: string
  settings?: any
}

export default function AnnouncementBar({ id = 'header', settings }: AnnouncementBarProps) {
  const { announcementVisible, hideAnnouncement } = useUiStore()
  const { isEditorMode, viewMode } = useIframeModeStore()

  const showAnnouncement = settings?.showAnnouncement ?? themeConfig.header.show_announcement
  if (!showAnnouncement) return null

  // Dynamic colors from settings
  const bgColor = settings?.announcementBg || themeConfig.header.announcement_bg
  const textColor = settings?.announcementTextColor || '#ffffff'


  return (
    <AnimatePresence>
      {announcementVisible && (
        <motion.div
          initial="hidden"
          animate="visible"
          exit="hidden"
          variants={{
            visible: { height: 'auto', opacity: 1 },
            hidden: { height: 0, opacity: 0 }
          }}
          style={{ backgroundColor: bgColor }}
          className={`relative flex items-center justify-center py-2 px-4 ${(isEditorMode && viewMode === 'edit') ? 'cursor-pointer' : ''}`}
          onClick={(e) => {
            if (isEditorMode && viewMode === 'edit') {
              const target = e.target as HTMLElement
              if (target.closest('[contenteditable]')) return
              e.stopPropagation()
              window.dispatchEvent(new CustomEvent('section-active', { detail: { sectionId: id, settingKey: 'announcement_bg' } }))
            }
          }}
        >
          <EditableText 
            as="p" 
            sectionId={id} 
            settingKey="announcement_text" 
            initialValue={settings?.announcement_text || themeConfig.header.announcement_text} 
            className="text-sm text-center font-medium tracking-wide" 
            style={{ color: textColor }}
          />
          <button
            onClick={hideAnnouncement}
            className="absolute right-4 hover:opacity-80 transition-opacity"
            aria-label="Close announcement"
            style={{ color: textColor }}
          >
            <X size={16} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
