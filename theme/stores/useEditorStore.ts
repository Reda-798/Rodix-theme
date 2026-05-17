import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type DeviceMode = 'desktop' | 'mobile'

export interface EditorSection {
  id: string
  name: string
  type: string
  isVisible: boolean
  settings: any
}

interface EditorStore {
  activeDevice: DeviceMode
  setActiveDevice: (device: DeviceMode) => void
  activeTab: 'sections' | 'theme-settings'
  setActiveTab: (tab: 'sections' | 'theme-settings') => void
  selectedSectionId: string | null
  setSelectedSectionId: (id: string | null) => void
  focusedFieldKey: string | null
  setFocusedFieldKey: (key: string | null) => void
  currentPage: string
  setCurrentPage: (page: string) => void
  viewMode: 'edit' | 'preview'
  setViewMode: (mode: 'edit' | 'preview') => void
  pages: Record<string, EditorSection[]>
  updateSectionSetting: (pagePath: string, sectionId: string, key: string, value: any) => void
  updateSectionSettings: (sectionId: string, settings: Record<string, any>) => void
  addCustomField: (sectionId: string, anchor: string) => void
  removeCustomField: (sectionId: string, fieldId: string) => void
  updateCustomField: (sectionId: string, fieldId: string, updates: any) => void
  addSection: (pagePath: string, section: EditorSection) => void
  reorderSections: (pagePath: string, sections: EditorSection[]) => void
  removeSection: (pagePath: string, sectionId: string) => void
  toggleSectionVisibility: (pagePath: string, sectionId: string) => void
  incrementSectionPadding: (sectionId: string, direction: string, delta: number) => void
  resetSectionPadding: (sectionId: string) => void
  moveSectionUp: (sectionId: string) => void
  moveSectionDown: (sectionId: string) => void
  incrementSectionGap: (sectionId: string, delta: number) => void
  incrementSectionHeight: (sectionId: string, delta: number, fieldKey?: string) => void
  setSectionHeight: (sectionId: string, value: number, fieldKey?: string) => void
  addNavLink: (sectionId: string) => void
  removeNavLink: (sectionId: string, id: string) => void
  updateNavLink: (sectionId: string, id: string, fields: any) => void
  addUtilityIcon: (sectionId: string, data?: any) => void
  removeUtilityIcon: (sectionId: string, id: string) => void
  updateUtilityIcon: (sectionId: string, id: string, fields: any) => void
  incrementFieldOffset: (sectionId: string, fieldKey: string, direction: string, delta: number) => void
}

export const useEditorStore = create<EditorStore>()(
  persist(
    (set) => ({
      activeDevice: 'desktop',
      setActiveDevice: (device) => set({ activeDevice: device }),
      activeTab: 'sections',
      setActiveTab: (tab) => set({ activeTab: tab }),
      selectedSectionId: null,
      setSelectedSectionId: (id) => set({ selectedSectionId: id }),
      focusedFieldKey: null,
      setFocusedFieldKey: (key) => set({ focusedFieldKey: key }),
      currentPage: '/',
      setCurrentPage: (page) => set({ currentPage: page }),
      viewMode: 'edit',
      setViewMode: (mode) => set({ viewMode: mode }),
      pages: {
        '/': [
          { 
            id: 'hindor-header', 
            name: 'Hindor Header', 
            type: 'hindor-header', 
            isVisible: true,
            settings: { 
              logo_text: "HINDOR",
              nav_links: [
                { id: '1', label: 'Home', href: '#', offset_x: 0, offset_y: 0 },
                { id: '2', label: 'Products', href: '#', offset_x: 0, offset_y: 0 },
                { id: '3', label: 'About', href: '#', offset_x: 0, offset_y: 0 },
                { id: '4', label: 'Contact', href: '#', offset_x: 0, offset_y: 0 }
              ]
            }
          },
          { 
            id: 'hindor-hero', 
            name: 'Hindor Hero', 
            type: 'hindor-hero', 
            isVisible: true,
            settings: { 
              title: 'Premium Heading Here', 
              buttonText: 'CTA Button Label',
              desktopMediaType: 'image',
              desktopMediaUrl: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?q=80&w=2048&auto=format&fit=crop',
              overlayOpacity: 60
            }
          },
          { 
            id: 'hindor-brand-story', 
            name: 'Brand Story', 
            type: 'hindor-brand-story', 
            isVisible: true,
            settings: { 
              title: 'Main Brand Heading Goes Here',
              subtitle: 'Premium Subtitle',
              description: 'This is a placeholder for your brand story description.',
              buttonText: 'Learn More',
              image: 'https://images.unsplash.com/photo-1590439472301-3943a744f9cb?w=800&h=1000&fit=crop',
              stat1_val: "100%", stat1_label: "Natural",
              stat2_val: "Bio", stat2_label: "Certified",
              stat3_val: "0%", stat3_label: "Chemicals"
            }
          },
          { 
            id: 'hindor-bundles', 
            name: 'Exclusive Bundles', 
            type: 'hindor-bundles', 
            isVisible: true,
            settings: { title: 'Exclusive Premium Bundles' }
          },
          { 
            id: 'hindor-products', 
            name: 'Featured Products', 
            type: 'hindor-products', 
            isVisible: true,
            settings: { title: 'Featured Products', buttonText: 'View All' }
          },
          { 
            id: 'hindor-newsletter', 
            name: 'Newsletter', 
            type: 'hindor-newsletter', 
            isVisible: true,
            settings: { 
              title: "Join Our Premium Community",
              description: "Sign up to receive updates on new collections."
            }
          },
          { 
            id: 'hindor-footer', 
            name: 'Hindor Footer', 
            type: 'hindor-footer', 
            isVisible: true,
            settings: { 
              logo_text: "HINDOR",
              copyright: "© 2026 Premium Theme Builder. All Rights Reserved."
            }
          },
        ],
      },
      updateSectionSetting: (pagePath, sectionId, key, value) => set((state) => {
        const isMobile = state.activeDevice === 'mobile'
        const storeKey = isMobile ? `${key}_mobile` : key
        const pageSections = state.pages[pagePath] || []
        const updatedSections = pageSections.map((section) => {
          if (section.id === sectionId) {
            return {
              ...section,
              settings: {
                ...section.settings,
                [storeKey]: value
              }
            }
          }
          return section
        })
        return {
          pages: {
            ...state.pages,
            [pagePath]: updatedSections
          }
        }
      }),
      updateSectionSettings: (sectionId, settings) => set((state) => {
        const pagePath = state.currentPage
        const isMobile = state.activeDevice === 'mobile'
        const pageSections = state.pages[pagePath] || []
        
        let mappedSettings = { ...settings };
        if (isMobile) {
          mappedSettings = {};
          Object.keys(settings).forEach(key => {
            mappedSettings[`${key}_mobile`] = settings[key];
          });
        }

        const updatedSections = pageSections.map((section) => {
          if (section.id === sectionId) {
            return {
              ...section,
              settings: {
                ...section.settings,
                ...mappedSettings
              }
            }
          }
          return section
        })
        return {
          pages: {
            ...state.pages,
            [pagePath]: updatedSections
          }
        }
      }),
      addCustomField: (sectionId, anchor) => set((state) => {
        const pagePath = state.currentPage
        const pageSections = state.pages[pagePath] || []
        const updatedSections = pageSections.map((section) => {
          if (section.id === sectionId) {
            const custom_fields = section.settings.custom_fields || []
            const uniqueId = `field_${Math.random().toString(36).substr(2, 9)}`;
            return {
              ...section,
              settings: {
                ...section.settings,
                custom_fields: [...custom_fields, { id: uniqueId, anchor, value: 'New Field', font_size: 16, color: '#ffffff', weight: 'normal', style: 'normal', decoration: 'none', align: 'left' }]
              }
            }
          }
          return section
        })
        return { pages: { ...state.pages, [pagePath]: updatedSections } }
      }),
      removeCustomField: (sectionId, fieldId) => set((state) => {
        const pagePath = state.currentPage
        const pageSections = state.pages[pagePath] || []
        const updatedSections = pageSections.map((section) => {
          if (section.id === sectionId) {
            const custom_fields = (section.settings.custom_fields || []).filter((f: any) => f.id !== fieldId)
            return {
              ...section,
              settings: {
                ...section.settings,
                custom_fields
              }
            }
          }
          return section
        })
        return { pages: { ...state.pages, [pagePath]: updatedSections } }
      }),
      updateCustomField: (sectionId, fieldId, updates) => set((state) => {
        const pagePath = state.currentPage
        const pageSections = state.pages[pagePath] || []
        const updatedSections = pageSections.map((section) => {
          if (section.id === sectionId) {
            const custom_fields = (section.settings.custom_fields || []).map((f: any) => 
              f.id === fieldId ? { ...f, ...updates } : f
            )
            return {
              ...section,
              settings: {
                ...section.settings,
                custom_fields
              }
            }
          }
          return section
        })
        return { pages: { ...state.pages, [pagePath]: updatedSections } }
      }),
      addSection: (pagePath, section) => set((state) => ({
        pages: {
          ...state.pages,
          [pagePath]: [...(state.pages[pagePath] || []), section]
        }
      })),
      reorderSections: (pagePath, sections) => set((state) => ({
        pages: {
          ...state.pages,
          [pagePath]: sections
        }
      })),
      removeSection: (pagePath, sectionId) => set((state) => ({
        pages: {
          ...state.pages,
          [pagePath]: (state.pages[pagePath] || []).filter(s => s.id !== sectionId)
        }
      })),
      toggleSectionVisibility: (pagePath, sectionId) => set((state) => ({
        pages: {
          ...state.pages,
          [pagePath]: (state.pages[pagePath] || []).map(s => 
            s.id === sectionId ? { ...s, isVisible: !s.isVisible } : s
          )
        }
      })),
      incrementSectionPadding: (sectionId, direction, delta) => set((state) => {
        const pagePath = state.currentPage;
        const isMobile = state.activeDevice === 'mobile';
        const key = isMobile ? `padding_${direction}_mobile` : `padding_${direction}`;
        return { pages: { ...state.pages, [pagePath]: (state.pages[pagePath] || []).map(s => {
          if (s.id !== sectionId) return s;
          const currentVal = s.settings[key] !== undefined ? s.settings[key] : (isMobile ? s.settings[`padding_${direction}`] || 0 : 0);
          return { ...s, settings: { ...s.settings, [key]: currentVal + delta } };
        }) } };
      }),
      resetSectionPadding: (sectionId) => set((state) => {
        const pagePath = state.currentPage;
        return { pages: { ...state.pages, [pagePath]: (state.pages[pagePath] || []).map(s => {
          if (s.id === sectionId) {
            const newSettings = { ...s.settings };
            delete newSettings.padding_top; delete newSettings.padding_bottom; delete newSettings.padding_left; delete newSettings.padding_right; delete newSettings.padding_x; delete newSettings.padding_y;
            return { ...s, settings: newSettings };
          }
          return s;
        }) } };
      }),
      moveSectionUp: (sectionId) => set((state) => {
        const pagePath = state.currentPage;
        const sections = [...(state.pages[pagePath] || [])];
        const idx = sections.findIndex(s => s.id === sectionId);
        if (idx > 0) { const temp = sections[idx]; sections[idx] = sections[idx - 1]; sections[idx - 1] = temp; }
        return { pages: { ...state.pages, [pagePath]: sections } };
      }),
      moveSectionDown: (sectionId) => set((state) => {
        const pagePath = state.currentPage;
        const sections = [...(state.pages[pagePath] || [])];
        const idx = sections.findIndex(s => s.id === sectionId);
        if (idx < sections.length - 1 && idx !== -1) { const temp = sections[idx]; sections[idx] = sections[idx + 1]; sections[idx + 1] = temp; }
        return { pages: { ...state.pages, [pagePath]: sections } };
      }),
      incrementSectionGap: (sectionId, delta) => set((state) => {
        const pagePath = state.currentPage;
        const isMobile = state.activeDevice === 'mobile';
        const key = isMobile ? 'gap_mobile' : 'gap';
        return { pages: { ...state.pages, [pagePath]: (state.pages[pagePath] || []).map(s => {
          if (s.id !== sectionId) return s;
          const currentVal = s.settings[key] !== undefined ? s.settings[key] : (isMobile ? s.settings.gap || 0 : 0);
          return { ...s, settings: { ...s.settings, [key]: currentVal + delta } };
        }) } };
      }),
      incrementSectionHeight: (sectionId, delta, fieldKey) => set((state) => {
        const pagePath = state.currentPage;
        const isMobile = state.activeDevice === 'mobile';
        const baseKey = fieldKey ? `${fieldKey}_height` : 'height';
        const key = isMobile ? `${baseKey}_mobile` : baseKey;
        return { pages: { ...state.pages, [pagePath]: (state.pages[pagePath] || []).map(s => {
          if (s.id !== sectionId) return s;
          const currentVal = s.settings[key] !== undefined ? s.settings[key] : (isMobile ? s.settings[baseKey] || 0 : 0);
          return { ...s, settings: { ...s.settings, [key]: currentVal + delta } };
        }) } };
      }),
      setSectionHeight: (sectionId, value, fieldKey) => set((state) => {
        const pagePath = state.currentPage;
        const isMobile = state.activeDevice === 'mobile';
        const baseKey = fieldKey ? `${fieldKey}_height` : 'height';
        const key = isMobile ? `${baseKey}_mobile` : baseKey;
        return { pages: { ...state.pages, [pagePath]: (state.pages[pagePath] || []).map(s => s.id === sectionId ? { ...s, settings: { ...s.settings, [key]: value } } : s) } };
      }),
      addNavLink: (sectionId) => set((state) => {
        const pagePath = state.currentPage;
        const uniqueId = `link_${Math.random().toString(36).substr(2, 9)}`;
        return { pages: { ...state.pages, [pagePath]: (state.pages[pagePath] || []).map(s => s.id === sectionId ? { ...s, settings: { ...s.settings, nav_links: [...(s.settings.nav_links || []), { id: uniqueId, label: 'New Link', href: '#', offset_x: 0, offset_y: 0 }] } } : s) } };
      }),
      removeNavLink: (sectionId, id) => set((state) => {
        const pagePath = state.currentPage;
        return { pages: { ...state.pages, [pagePath]: (state.pages[pagePath] || []).map(s => s.id === sectionId ? { ...s, settings: { ...s.settings, nav_links: (s.settings.nav_links || []).filter((l: any) => l.id !== id) } } : s) } };
      }),
      updateNavLink: (sectionId, id, fields) => set((state) => {
        const pagePath = state.currentPage;
        return { pages: { ...state.pages, [pagePath]: (state.pages[pagePath] || []).map(s => s.id === sectionId ? { ...s, settings: { ...s.settings, nav_links: (s.settings.nav_links || []).map((l: any) => l.id === id ? { ...l, ...fields } : l) } } : s) } };
      }),
      addUtilityIcon: (sectionId, data) => set((state) => {
        const pagePath = state.currentPage;
        const uniqueId = `icon_${Math.random().toString(36).substr(2, 9)}`;
        return { pages: { ...state.pages, [pagePath]: (state.pages[pagePath] || []).map(s => s.id === sectionId ? { ...s, settings: { ...s.settings, utility_icons: [...(s.settings.utility_icons || []), { id: uniqueId, icon: 'search', offset_x: 0, offset_y: 0, ...data }] } } : s) } };
      }),
      removeUtilityIcon: (sectionId, id) => set((state) => {
        const pagePath = state.currentPage;
        return { pages: { ...state.pages, [pagePath]: (state.pages[pagePath] || []).map(s => s.id === sectionId ? { ...s, settings: { ...s.settings, utility_icons: (s.settings.utility_icons || []).filter((l: any) => l.id !== id) } } : s) } };
      }),
      updateUtilityIcon: (sectionId, id, fields) => set((state) => {
        const pagePath = state.currentPage;
        return { pages: { ...state.pages, [pagePath]: (state.pages[pagePath] || []).map(s => s.id === sectionId ? { ...s, settings: { ...s.settings, utility_icons: (s.settings.utility_icons || []).map((l: any) => l.id === id ? { ...l, ...fields } : l) } } : s) } };
      }),
      incrementFieldOffset: (sectionId, fieldKey, direction, delta) => set((state) => {
        const pagePath = state.currentPage;
        return { pages: { ...state.pages, [pagePath]: (state.pages[pagePath] || []).map(s => {
          if (s.id !== sectionId) return s;
          
          let dx = 0, dy = 0;
          if (direction === 'left') dx = -delta;
          else if (direction === 'right') dx = delta;
          else if (direction === 'top') dy = -delta;
          else if (direction === 'bottom') dy = delta;

          if (fieldKey.startsWith('nav_link::')) {
            const id = fieldKey.split('::')[1];
            return { ...s, settings: { ...s.settings, nav_links: (s.settings.nav_links || []).map((l: any) => l.id === id ? { ...l, offset_x: (l.offset_x || 0) + dx, offset_y: (l.offset_y || 0) + dy } : l) } };
          }
          if (fieldKey.startsWith('custom_field::')) {
            const id = fieldKey.split('::')[1];
            return { ...s, settings: { ...s.settings, custom_fields: (s.settings.custom_fields || []).map((l: any) => l.id === id ? { ...l, offset_x: (l.offset_x || 0) + dx, offset_y: (l.offset_y || 0) + dy } : l) } };
          }
          if (fieldKey.startsWith('utility_icon::')) {
            const id = fieldKey.split('::')[1];
            return { ...s, settings: { ...s.settings, utility_icons: (s.settings.utility_icons || []).map((l: any) => l.id === id ? { ...l, offset_x: (l.offset_x || 0) + dx, offset_y: (l.offset_y || 0) + dy } : l) } };
          }

          const keyX = `${fieldKey}_offset_x`;
          const keyY = `${fieldKey}_offset_y`;
          
          return {
            ...s,
            settings: {
              ...s.settings,
              [keyX]: (s.settings[keyX] || 0) + dx,
              [keyY]: (s.settings[keyY] || 0) + dy
            }
          };
        }) } };
      })
    }),
    {
      name: 'rodix-editor-storage',
    }
  )
)
