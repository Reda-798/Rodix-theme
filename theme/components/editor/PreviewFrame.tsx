'use client'

import React, { useRef, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useEditorStore } from '@/theme/stores/useEditorStore'
import { cn } from '@/lib/utils'
import SectionDPad from './inline/SectionDPad'

export default function PreviewFrame({ children }: { children: React.ReactNode }) {
  const { activeDevice, selectedSectionId, focusedFieldKey, pages, currentPage } = useEditorStore()
  const isMobile = activeDevice === 'mobile'
  
  const containerRef = useRef<HTMLDivElement>(null)
  const [containerWidth, setContainerWidth] = useState(1000)

  useEffect(() => {
    if (!containerRef.current) return

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerWidth(entry.contentRect.width)
      }
    })

    observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [])

  // Desktop Virtual Width
  const VIRTUAL_DESKTOP_WIDTH = 1440
  const desktopScale = Math.min(1, containerWidth / VIRTUAL_DESKTOP_WIDTH)
  
  // Mobile Virtual Width (iPhone 13/14 Pro is 390px, but we use 375px historically)
  const VIRTUAL_MOBILE_WIDTH = 375
  const VIRTUAL_MOBILE_HEIGHT = 812
  const mobileScale = Math.min(1, containerWidth / (VIRTUAL_MOBILE_WIDTH + 40)) // 40px padding

  return (
    <div 
      ref={containerRef}
      className="flex-1 w-full h-full flex items-center justify-center p-4 md:p-8 overflow-hidden bg-gray-100"
    >
      <motion.div
        layout
        initial={false}
        animate={{
          width: isMobile ? VIRTUAL_MOBILE_WIDTH * mobileScale : containerWidth,
          height: isMobile ? VIRTUAL_MOBILE_HEIGHT * mobileScale : '100%',
          borderRadius: isMobile ? 24 * mobileScale : 0,
        }}
        transition={{
          type: 'spring',
          stiffness: 300,
          damping: 30,
        }}
        className={cn(
          "bg-white overflow-hidden relative flex flex-col",
          isMobile ? "border-2 border-gray-800 ring-1 ring-black/10 shadow-2xl" : "border-0 shadow-none h-full"
        )}
      >
        {/* Wrapper to handle flex-1 without constraining the scaled child */}
        <div className="flex-1 w-full h-full relative overflow-hidden bg-white">
          <div 
            className="absolute top-0 left-0 origin-top-left z-10"
            style={{
              // If desktop and needs scaling, enforce virtual width
              width: isMobile ? '100%' : (desktopScale < 1 ? `${VIRTUAL_DESKTOP_WIDTH}px` : '100%'),
              // Scale inversely to compensate for the transform, so the scrollbar works properly
              height: isMobile ? '100%' : (desktopScale < 1 ? `${100 / desktopScale}%` : '100%'),
              transform: isMobile ? 'none' : `scale(${desktopScale})`,
            }}
          >
            {/* We wrap children in a 100% wrapper so the iframe takes the scaled height */}
            <div className="w-full h-full overflow-auto">
              {children}
            </div>
          </div>
        </div>
      </motion.div>

      {selectedSectionId && (
        <SectionDPad 
          activeSectionId={selectedSectionId}
          activeFieldKey={focusedFieldKey}
          liveSections={pages[currentPage] || []}
        />
      )}
    </div>
  )
}
