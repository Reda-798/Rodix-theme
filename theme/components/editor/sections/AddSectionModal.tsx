'use client'

import React from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { Plus, X, Search, Layout, Image, Mail, Star, AlignLeft } from 'lucide-react'
import { useEditorStore } from '@/theme/stores/useEditorStore'
import { cn } from '@/lib/utils'

const AVAILABLE_SECTIONS = [
  { type: 'hero', name: 'Hero Banner', icon: <Image className="w-5 h-5" />, description: 'High-impact full-width top section.' },
  { type: 'featured-products', name: 'Featured Products', icon: <Star className="w-5 h-5" />, description: 'Highlight your best products.' },
  { type: 'collection-banner', name: 'Collection List', icon: <Layout className="w-5 h-5" />, description: 'Visual tiles for collections.' },
  { type: 'newsletter', name: 'Newsletter Signup', icon: <Mail className="w-5 h-5" />, description: 'Capture email leads easily.' },
  { type: 'rich-text', name: 'Rich Text', icon: <AlignLeft className="w-5 h-5" />, description: 'Add formatted text content.' },
  { type: 'trust-badges', name: 'Trust Badges', icon: <Search className="w-5 h-5" />, description: 'Build customer confidence.' },
]

export default function AddSectionModal({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false)
  const [search, setSearch] = React.useState('')
  const { addSection } = useEditorStore()

  const filteredSections = AVAILABLE_SECTIONS.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase())
  )

  const handleAdd = (section: typeof AVAILABLE_SECTIONS[0]) => {
    addSection(section.name, section.type)
    setOpen(false)
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        {children}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[200] animate-in fade-in duration-300" />
        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg bg-white rounded-3xl shadow-2xl z-[300] overflow-hidden animate-in zoom-in-95 duration-300">
          <div className="flex flex-col h-[600px]">
            {/* Header */}
            <div className="p-6 border-b flex items-center justify-between bg-gray-50/50">
              <div>
                <Dialog.Title className="text-xl font-heading font-bold text-gray-900">Add Section</Dialog.Title>
                <Dialog.Description className="text-sm text-gray-500">Select a section to add to your page.</Dialog.Description>
              </div>
              <Dialog.Close className="p-2 hover:bg-gray-200 rounded-full transition-colors">
                <X className="w-5 h-5 text-gray-400" />
              </Dialog.Close>
            </div>

            {/* Search */}
            <div className="p-4 border-b">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search sections..." 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-gray-100 border-transparent rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                />
              </div>
            </div>

            {/* Grid */}
            <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
              <div className="grid grid-cols-1 gap-2">
                {filteredSections.map((section) => (
                  <button
                    key={section.type}
                    onClick={() => handleAdd(section)}
                    className="flex items-start gap-4 p-4 rounded-2xl hover:bg-primary/5 border border-transparent hover:border-primary/10 transition-all text-left group"
                  >
                    <div className="p-3 bg-white border border-gray-100 rounded-xl group-hover:text-primary group-hover:scale-110 transition-all duration-300 shadow-sm">
                      {section.icon}
                    </div>
                    <div className="flex-1 pt-0.5">
                      <h4 className="text-sm font-semibold text-gray-900 group-hover:text-primary transition-colors">{section.name}</h4>
                      <p className="text-xs text-gray-500">{section.description}</p>
                    </div>
                    <Plus className="w-4 h-4 text-gray-300 group-hover:text-primary transition-colors translate-y-1" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
