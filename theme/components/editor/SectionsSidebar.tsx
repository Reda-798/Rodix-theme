'use client'

import React from 'react'
import { ChevronDown, Plus, Layout, Settings, FileText } from 'lucide-react'
import * as Select from '@radix-ui/react-select'
import SectionList from './sections/SectionList'
import AddSectionModal from './sections/AddSectionModal'
import { useEditorStore } from '@/theme/stores/useEditorStore'
import { cn } from '@/lib/utils'

export default function SectionsSidebar() {
  const { currentPage, setCurrentPage } = useEditorStore()

  const PAGES = [
    { label: 'Homepage', value: '/' },
    { label: 'Cart Page', value: '/cart' },
    { label: 'About Us', value: '/about' },
  ]

  const activePage = PAGES.find(p => p.value === currentPage)

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-white">
      {/* Page Selector */}
      <div className="p-4 border-b bg-gray-50/50">
        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 block">Active Page</label>
        <Select.Root value={currentPage} onValueChange={setCurrentPage}>
          <Select.Trigger className="w-full flex items-center justify-between px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 shadow-sm hover:border-primary transition-all outline-none focus:ring-2 focus:ring-primary/20">
            <div className="flex items-center gap-2">
              <FileText size={16} className="text-primary" />
              <Select.Value />
            </div>
            <Select.Icon>
              <ChevronDown size={14} className="text-gray-400" />
            </Select.Icon>
          </Select.Trigger>
          <Select.Portal>
            <Select.Content className="bg-white border border-gray-200 rounded-xl shadow-2xl z-[100] overflow-hidden min-w-[200px] animate-in fade-in zoom-in-95 duration-200">
              <Select.Viewport className="p-1">
                {PAGES.map((page) => (
                  <Select.Item
                    key={page.value}
                    value={page.value}
                    className="relative flex items-center px-8 py-2.5 text-sm text-gray-600 rounded-lg hover:bg-gray-100 data-[highlighted]:bg-gray-50 data-[highlighted]:text-primary cursor-pointer outline-none transition-colors"
                  >
                    <Select.ItemText>{page.label}</Select.ItemText>
                    <Select.ItemIndicator className="absolute left-2 inline-flex items-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    </Select.ItemIndicator>
                  </Select.Item>
                ))}
              </Select.Viewport>
            </Select.Content>
          </Select.Portal>
        </Select.Root>
      </div>

      {/* Section List */}
      <div className="flex-1 overflow-y-auto px-4 custom-scrollbar">
        <div className="py-4 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Page Sections</h3>
            <span className="text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full font-mono">DND Active</span>
          </div>
          <SectionList />
        </div>
      </div>

      {/* Add Section Button */}
      <div className="p-4 border-t bg-gray-50/50">
        <AddSectionModal>
          <button className="w-full flex items-center justify-center gap-2 py-3 bg-primary text-white rounded-xl text-sm font-semibold hover:bg-primary-hover shadow-lg shadow-primary/20 transition-all active:scale-95 group">
            <Plus size={18} className="group-hover:rotate-90 transition-transform duration-300" />
            <span>Add Section</span>
          </button>
        </AddSectionModal>
      </div>
    </div>
  )
}
