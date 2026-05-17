'use client'

import React from 'react'
import { Monitor, Smartphone, ChevronLeft, Save, Globe, Eye, Pencil } from 'lucide-react'
import { useEditorStore } from '@/theme/stores/useEditorStore'
import { cn } from '@/lib/utils'
import ThemeSettingsSidebar from '@/theme/components/editor/ThemeSettingsSidebar'
import SectionsSidebar from '@/theme/components/editor/SectionsSidebar'
import SectionSettingsRegistry from '@/theme/components/editor/settings/SectionSettingsRegistry'
import toast from 'react-hot-toast'
import axios from 'axios'

export default function BuilderLayout({ children }: { children: React.ReactNode }) {
  const { 
    activeDevice, 
    setActiveDevice, 
    activeTab, 
    setActiveTab, 
    selectedSectionId,
    pages,
    currentPage,
    viewMode,
    setViewMode
  } = useEditorStore()

  const selectedSection = (pages[currentPage] || []).find(s => s.id === selectedSectionId)

  const handleSave = async () => {
    const toastId = toast.loading('Saving theme...')
    try {
      // Simulate API call
      // In a real app, this would be: await axios.post('/api/theme/save', { pages })
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Save for storefront hydration
      localStorage.setItem('rodix-published-theme', JSON.stringify({ pages }))
      
      toast.success('Theme saved successfully!', { id: toastId })
    } catch (error) {
      toast.error('Failed to save theme. Please try again.', { id: toastId })
    }
  }

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col bg-white">
      {/* Navbar content */}
      <header className="h-14 border-b flex items-center justify-between px-4 z-50 bg-white">
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-gray-100 rounded-md transition-colors">
            <ChevronLeft size={20} />
          </button>
          <div className="h-6 w-px bg-gray-200" />
          <h1 className="font-heading font-medium text-gray-900 group">RODIX <span className="text-gray-400 font-sans font-normal text-sm ml-2 group-hover:text-primary transition-colors">Editor</span></h1>
        </div>
        {/* Center Controls: Device & View Modes */}
        <div className="flex items-center gap-4">
          {/* Device Toggles */}
          <div className="flex items-center bg-gray-100 p-1 rounded-lg">
            <button 
              onClick={() => setActiveDevice('desktop')}
              className={cn(
                "p-1.5 rounded-md transition-all duration-200",
                activeDevice === 'desktop' ? "bg-white shadow-sm text-primary" : "text-gray-500 hover:text-gray-700 font-medium"
              )}
              title="Desktop view"
            >
              <Monitor size={18} />
            </button>
            <button 
              onClick={() => setActiveDevice('mobile')}
              className={cn(
                "p-1.5 rounded-md transition-all duration-200",
                activeDevice === 'mobile' ? "bg-white shadow-sm text-primary" : "text-gray-500 hover:text-gray-700 font-medium"
              )}
              title="Mobile view"
            >
              <Smartphone size={18} />
            </button>
          </div>

          <div className="h-6 w-px bg-gray-200" />

          {/* Live Preview Button */}
          <button 
            onClick={() => window.open(`${currentPage}${currentPage.includes('?') ? '&' : '?'}preview=true`, '_blank')}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-gray-200 transition-all active:scale-95"
          >
            <Eye size={14} className="text-primary" />
            <span>Live Preview</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={handleSave}
            className="flex items-center gap-2 px-4 py-1.5 rounded-md text-sm border border-gray-200 font-medium hover:bg-gray-50 transition-all active:scale-95"
          >
            <Save size={16} />
            <span>Save</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-md text-sm bg-gray-900 text-white font-semibold hover:bg-black transition-all shadow-lg active:scale-95">
            <Globe size={16} />
            <span>Publish</span>
          </button>
        </div>
      </header>

      {/* Main Layout Area */}
      <div className="flex-1 flex overflow-hidden bg-gray-50/50">
        {/* Left Sidebar */}
        <aside className="w-80 border-r bg-white flex flex-col overflow-hidden hidden md:flex shadow-xl shadow-gray-200/50 z-20">
          <div className="p-4 py-6 border-b flex items-center justify-around bg-gray-50/20 shrink-0">
            <button 
              onClick={() => setActiveTab('sections')}
              className={cn(
                "pb-2 px-2 text-xs uppercase font-bold tracking-widest border-b-2 transition-all outline-none",
                activeTab === 'sections' ? "border-primary text-primary" : "border-transparent text-gray-400 hover:text-gray-600"
              )}
            >
              Sections
            </button>
            <button 
              onClick={() => setActiveTab('theme-settings')}
              className={cn(
                "pb-2 px-2 text-xs uppercase font-bold tracking-widest border-b-2 transition-all outline-none",
                activeTab === 'theme-settings' ? "border-primary text-primary" : "border-transparent text-gray-400 hover:text-gray-600"
              )}
            >
              Theme Settings
            </button>
          </div>
          <div className="flex-1 flex flex-col overflow-hidden">
            {activeTab === 'sections' ? (
              <SectionsSidebar />
            ) : (
              <div className="flex-1 flex flex-col overflow-hidden">
                <ThemeSettingsSidebar />
              </div>
            )}
          </div>
        </aside>

        {/* Center Canvas */}
        <main className="flex-1 overflow-hidden relative z-10 transition-all duration-300">
          {children}
        </main>

        {/* Right Sidebar (Contextual) */}
        {(selectedSectionId || activeTab === 'theme-settings') && (
          <aside className="w-80 border-l bg-white flex flex-col overflow-hidden hidden lg:flex shadow-2xl shadow-gray-200/50 z-20 animate-in slide-in-from-right duration-300">
            {activeTab === 'theme-settings' && !selectedSectionId ? (
              <div className="flex flex-col h-full bg-gray-50/20 p-8 items-center justify-center text-center">
                <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center text-primary mb-6 shadow-sm rotate-3">
                  <Monitor size={40} />
                </div>
                <h3 className="font-heading font-bold text-xl mb-3 text-gray-900">Global Styles Active</h3>
                <p className="text-sm text-gray-500 leading-relaxed px-2">You are currently editing global theme settings. Changes apply across all sections and pages.</p>
              </div>
            ) : selectedSection ? (
              <div className="flex flex-col h-full overflow-hidden">
                <div className="p-6 border-b bg-gray-50/30 flex items-center justify-between shrink-0">
                  <div>
                    <h3 className="font-heading font-bold text-lg text-gray-900 leading-none mb-1">Edit {selectedSection.name}</h3>
                    <p className="text-[10px] uppercase font-bold tracking-widest text-gray-400">{selectedSection.type}</p>
                  </div>
                  <button 
                    onClick={() => useEditorStore.getState().setSelectedSectionId(null)}
                    className="p-1 px-2 text-[10px] transition-all uppercase font-bold tracking-widest text-gray-400 hover:bg-gray-100/80 hover:text-red-500 border border-transparent rounded-lg"
                  >
                    Close
                  </button>
                </div>
                <div className="p-6 overflow-y-auto flex-1 custom-scrollbar">
                  <SectionSettingsRegistry 
                    type={selectedSection.type} 
                    sectionId={selectedSection.id} 
                    settings={selectedSection.settings} 
                  />
                </div>
              </div>
            ) : (
               <div className="flex-1 flex items-center justify-center p-8 text-center bg-gray-50/20 h-full">
                <p className="text-sm text-gray-400 font-medium">Select a section to edit its properties.</p>
              </div>
            )}
          </aside>
        )}
      </div>
    </div>
  )
}
