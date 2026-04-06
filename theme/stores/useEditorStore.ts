import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { arrayMove } from '@dnd-kit/sortable'

type DeviceType = 'desktop' | 'mobile'
type TabType = 'sections' | 'theme-settings'

export interface EditorSection {
  id: string
  name: string
  type: string
  isVisible: boolean
  settings?: Record<string, any>
}

interface EditorState {
  activeDevice: DeviceType
  activeTab: TabType
  selectedSectionId: string | null
  focusedFieldKey: string | null
  currentPage: string
  pages: Record<string, EditorSection[]>
  
  // Actions
  setActiveDevice: (device: DeviceType) => void
  setActiveTab: (tab: TabType) => void
  setSelectedSectionId: (id: string | null) => void
  setFocusedFieldKey: (key: string | null) => void
  setCurrentPage: (page: string) => void
  
  // Section Actions
  reorderSections: (activeId: string, overId: string) => void
  moveSectionUp: (id: string) => void
  moveSectionDown: (id: string) => void
  toggleSectionVisibility: (id: string) => void
  addSection: (name: string, type: string) => void
  removeSection: (id: string) => void
  incrementSectionPadding: (sectionId: string, direction: 'top' | 'right' | 'bottom' | 'left', delta: number) => void
  incrementFieldOffset: (sectionId: string, fieldKey: string, direction: 'top' | 'right' | 'bottom' | 'left', delta: number) => void
  incrementSectionGap: (sectionId: string, delta: number) => void
  incrementSectionHeight: (sectionId: string, delta: number) => void
  resetSectionPadding: (sectionId: string) => void
  updateSectionSettings: (id: string, settings: Record<string, any>) => void
  
  // Dynamic Nav Link Actions
  addNavLink: (sectionId: string) => void
  removeNavLink: (sectionId: string, id: string) => void
  updateNavLink: (sectionId: string, id: string, fields: any) => void
}

export const useEditorStore = create<EditorState>()(
  persist(
    (set) => ({
      activeDevice: 'desktop',
      activeTab: 'sections',
      selectedSectionId: null,
      focusedFieldKey: null,
      currentPage: '/',
      pages: {
        '/': [
          { 
            id: 'header', 
            name: 'Header', 
            type: 'header', 
            isVisible: true,
            settings: { 
              sticky: true, 
              showAnnouncement: true,
              nav_links: [
                { id: '1', label: 'Authentique 🌿', href: '#', offset_x: 0, offset_y: 0 },
                { id: '2', label: 'Naturelle ✨', href: '#', offset_x: 0, offset_y: 0 },
                { id: '3', label: 'Bio 🌱', href: '#', offset_x: 0, offset_y: 0 }
              ]
            }
          },
          { 
            id: 'hero', 
            name: 'Hero Banner', 
            type: 'hero', 
            isVisible: true,
            settings: { title: 'Authentique Naturelle', subtitle: 'Découvrez notre collection premium', buttonText: 'Acheter' }
          },
          { 
            id: 'trust-badges', 
            name: 'Trust Badges', 
            type: 'trust-badges', 
            isVisible: true,
            settings: {}
          },
          { 
            id: 'collections', 
            name: 'Collections Grid', 
            type: 'collections', 
            isVisible: true,
            settings: { title: 'Nos Collections' }
          },
          { 
            id: 'featured', 
            name: 'Featured Products', 
            type: 'featured-products', 
            isVisible: true,
            settings: { title: 'Produit Vedettes', limit: 4, columns: 4 }
          },
          { 
            id: 'newsletter', 
            name: 'Newsletter Signup', 
            type: 'newsletter', 
            isVisible: true,
            settings: { title: 'Restez Informé', subtitle: 'Recevez nos offres exclusives' }
          },
          { 
            id: 'footer', 
            name: 'Footer', 
            type: 'footer', 
            isVisible: true,
            settings: { showSocial: true, columns: 4 }
          },
        ],
        '/cart': [
          { id: 'header', name: 'Header', type: 'header', isVisible: true },
          { id: 'cart-main', name: 'Cart Content', type: 'cart-main', isVisible: true },
          { id: 'footer', name: 'Footer', type: 'footer', isVisible: true },
        ],
        '/about': [
          { id: 'header', name: 'Header', type: 'header', isVisible: true },
          { id: 'about-hero', name: 'About Hero', type: 'hero', isVisible: true },
          { id: 'about-content', name: 'Rich Text Content', type: 'rich-text', isVisible: true },
          { id: 'footer', name: 'Footer', type: 'footer', isVisible: true },
        ]
      },
      
      setActiveDevice: (activeDevice) => set({ activeDevice }),
      setActiveTab: (activeTab) => set({ activeTab }),
      setSelectedSectionId: (selectedSectionId) => set({ selectedSectionId }),
      setFocusedFieldKey: (focusedFieldKey) => set({ focusedFieldKey }),
      setCurrentPage: (currentPage) => set({ currentPage }),

      reorderSections: (activeId, overId) => set((state) => {
        const currentSections = state.pages[state.currentPage] || []
        const oldIndex = currentSections.findIndex((s) => s.id === activeId)
        const newIndex = currentSections.findIndex((s) => s.id === overId)
        
        return { 
          pages: {
            ...state.pages,
            [state.currentPage]: arrayMove(currentSections, oldIndex, newIndex)
          }
        }
      }),

      moveSectionUp: (id) => set((state) => {
        const currentSections = state.pages[state.currentPage] || []
        const index = currentSections.findIndex((s) => s.id === id)
        if (index <= 0) return {} // Already at top or not found
        
        return {
          pages: {
            ...state.pages,
            [state.currentPage]: arrayMove(currentSections, index, index - 1)
          }
        }
      }),

      moveSectionDown: (id) => set((state) => {
        const currentSections = state.pages[state.currentPage] || []
        const index = currentSections.findIndex((s) => s.id === id)
        if (index === -1 || index >= currentSections.length - 1) return {} // Already at bottom or not found
        
        return {
          pages: {
            ...state.pages,
            [state.currentPage]: arrayMove(currentSections, index, index + 1)
          }
        }
      }),

      toggleSectionVisibility: (id) => set((state) => ({
        pages: {
          ...state.pages,
          [state.currentPage]: (state.pages[state.currentPage] || []).map((s) => 
            s.id === id ? { ...s, isVisible: !s.isVisible } : s
          )
        }
      })),

      addSection: (name, type) => set((state) => {
        const currentSections = state.pages[state.currentPage] || []
        const newSections = [
          ...currentSections.slice(0, -1), // Add before footer
          { id: `${type}-${Date.now()}`, name, type, isVisible: true, settings: {} },
          currentSections[currentSections.length - 1]
        ]

        return {
          pages: {
            ...state.pages,
            [state.currentPage]: newSections
          }
        }
      }),

      removeSection: (id) => set((state) => ({
        pages: {
          ...state.pages,
          [state.currentPage]: (state.pages[state.currentPage] || []).filter((s) => s.id !== id)
        }
      })),

      incrementSectionPadding: (sectionId, direction, delta) => set((state) => {
        const sections = state.pages[state.currentPage] || []
        const updatedSections = sections.map((s) => {
          if (s.id === sectionId) {
            const currentPadding = s.settings?.padding || { top: 60, right: 20, bottom: 60, left: 20 }
            const magnitude = Math.abs(delta)
            
            let newValue = currentPadding[direction] || 0
            if (direction === 'top' || direction === 'left') {
              newValue = Math.max(0, newValue - magnitude)
            } else {
              newValue = newValue + magnitude
            }

            return {
              ...s,
              settings: {
                ...s.settings,
                padding: {
                  ...currentPadding,
                  [direction]: newValue
                }
              }
            }
          }
          return s
        })

        return {
          pages: {
            ...state.pages,
            [state.currentPage]: updatedSections
          }
        }
      }),

      incrementFieldOffset: (sectionId, fieldKey, direction, delta) => set((state) => {
        const sections = state.pages[state.currentPage] || []
        const updatedSections = sections.map((s) => {
          if (s.id === sectionId) {
            const magnitude = Math.abs(delta)

            // Handle dynamic nav links (e.g., nav_link::1)
            if (fieldKey.startsWith('nav_link::')) {
              const id = fieldKey.split('::')[1]
              const links = s.settings?.nav_links || []
              const updatedLinks = links.map((l: any) => {
                if (l.id === id) {
                  let nextX = l.offset_x || 0
                  let nextY = l.offset_y || 0
                  if (direction === 'left') nextX -= magnitude
                  if (direction === 'right') nextX += magnitude
                  if (direction === 'top') nextY -= magnitude
                  if (direction === 'bottom') nextY += magnitude
                  return { ...l, offset_x: nextX, offset_y: nextY }
                }
                return l
              })
              return { ...s, settings: { ...s.settings, nav_links: updatedLinks } }
            }

            // Handle standard fields
            const keyX = `${fieldKey}_offset_x`
            const keyY = `${fieldKey}_offset_y`
            const currentX = s.settings?.[keyX] || 0
            const currentY = s.settings?.[keyY] || 0
            
            let nextX = currentX
            let nextY = currentY

            if (direction === 'left') nextX -= magnitude
            if (direction === 'right') nextX += magnitude
            if (direction === 'top') nextY -= magnitude
            if (direction === 'bottom') nextY += magnitude

            return {
              ...s,
              settings: {
                ...s.settings,
                [keyX]: nextX,
                [keyY]: nextY
              }
            }
          }
          return s
        })

        return {
          pages: {
            ...state.pages,
            [state.currentPage]: updatedSections
          }
        }
      }),

      incrementSectionGap: (sectionId, delta) => set((state) => {
        const sections = state.pages[state.currentPage] || []
        const updatedSections = sections.map((s) => {
          if (s.id === sectionId) {
            const currentGap = s.settings?.gap ?? 32
            return {
              ...s,
              settings: {
                ...s.settings,
                gap: Math.max(0, currentGap + delta)
              }
            }
          }
          return s
        })

        return {
          pages: {
            ...state.pages,
            [state.currentPage]: updatedSections
          }
        }
      }),

      incrementSectionHeight: (sectionId, delta) => set((state) => {
        const sections = state.pages[state.currentPage] || []
        const updatedSections = sections.map((s) => {
          if (s.id === sectionId) {
            const currentHeight = s.settings?.header_height ?? 64
            return {
              ...s,
              settings: {
                ...s.settings,
                header_height: Math.max(0, currentHeight + delta)
              }
            }
          }
          return s
        })

        return {
          pages: {
            ...state.pages,
            [state.currentPage]: updatedSections
          }
        }
      }),

      resetSectionPadding: (sectionId) => set((state) => {
        const sections = state.pages[state.currentPage] || []
        const updatedSections = sections.map((s) => {
          if (s.id === sectionId) {
            return {
              ...s,
              settings: {
                ...s.settings,
                padding: { top: 60, right: 20, bottom: 60, left: 20 }
              }
            }
          }
          return s
        })

        return {
          pages: {
            ...state.pages,
            [state.currentPage]: updatedSections
          }
        }
      }),

      updateSectionSettings: (id, newSettings) => set((state) => ({
        pages: {
          ...state.pages,
          [state.currentPage]: (state.pages[state.currentPage] || []).map((s) => {
            if (s.id !== id) return s

            // Intercept special dynamic nav link updates
            let finalSettings = { ...s.settings, ...newSettings }
            
            // Check if any keys in newSettings match the nav_link:: pattern
            Object.keys(newSettings).forEach(key => {
              if (key.startsWith('nav_link::')) {
                const linkId = key.split('::')[1]
                const newValue = newSettings[key]
                const links = finalSettings.nav_links || []
                finalSettings.nav_links = links.map((l: any) => 
                  l.id === linkId ? { ...l, label: newValue } : l
                )
                // Remove the temporary key
                delete finalSettings[key]
              }
            })

            return { ...s, settings: finalSettings }
          })
        }
      })),

      addNavLink: (sectionId) => set((state) => {
        const sections = state.pages[state.currentPage] || []
        const updatedSections = sections.map((s) => {
          if (s.id === sectionId) {
            const links = s.settings?.nav_links || []
            const newLink = { 
              id: Date.now().toString(), 
              label: 'New Link ✨', 
              href: '#', 
              offset_x: 0, 
              offset_y: 0 
            }
            return {
              ...s,
              settings: {
                ...s.settings,
                nav_links: [...links, newLink]
              }
            }
          }
          return s
        })
        return { pages: { ...state.pages, [state.currentPage]: updatedSections } }
      }),

      removeNavLink: (sectionId, id) => set((state) => {
        const sections = state.pages[state.currentPage] || []
        const updatedSections = sections.map((s) => {
          if (s.id === sectionId) {
            const links = s.settings?.nav_links || []
            return {
              ...s,
              settings: {
                ...s.settings,
                nav_links: links.filter((l: any) => l.id !== id)
              }
            }
          }
          return s
        })
        return { pages: { ...state.pages, [state.currentPage]: updatedSections } }
      }),

      updateNavLink: (sectionId, id, fields) => set((state) => {
        const sections = state.pages[state.currentPage] || []
        const updatedSections = sections.map((s) => {
          if (s.id === sectionId) {
            const links = s.settings?.nav_links || []
            return {
              ...s,
              settings: {
                ...s.settings,
                nav_links: links.map((l: any) => l.id === id ? { ...l, ...fields } : l)
              }
            }
          }
          return s
        })
        return { pages: { ...state.pages, [state.currentPage]: updatedSections } }
      }),
    }),
    {
      name: 'rodix-theme-draft',
      storage: createJSONStorage(() => localStorage),
    }
  )
)
