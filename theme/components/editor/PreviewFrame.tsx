'use client'

import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useEditorStore } from '@/theme/stores/useEditorStore'
import { cn } from '@/lib/utils'

export default function PreviewFrame({ children }: { children: React.ReactNode }) {
  const { activeDevice } = useEditorStore()

  const isMobile = activeDevice === 'mobile'

  return (
    <div className="flex-1 w-full h-full flex items-center justify-center p-4 md:p-8 overflow-hidden bg-gray-100">
      <motion.div
        layout
        initial={false}
        animate={{
          width: isMobile ? 375 : '100%',
          height: isMobile ? 812 : '100%',
          borderRadius: isMobile ? 32 : 0,
        }}
        transition={{
          type: 'spring',
          stiffness: 300,
          damping: 30,
        }}
        className={cn(
          "bg-white overflow-hidden relative shadow-2xl flex flex-col",
          isMobile ? "border-[12px] border-black" : "border-0 shadow-none"
        )}
      >
        {/* If mobile, add a "speaker" notch for aesthetics */}
        {isMobile && (
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-6 bg-black rounded-b-2xl z-20 flex items-center justify-center">
            <div className="w-12 h-1 bg-gray-800 rounded-full" />
          </div>
        )}
        
        <div className="flex-1 w-full h-full relative z-10">
          {children}
        </div>
      </motion.div>
    </div>
  )
}
