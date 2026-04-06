import { create } from 'zustand'
import themeData from '@/theme.json'

interface ThemeState {
  colors: typeof themeData.colors
  typography: typeof themeData.typography
  layout: typeof themeData.layout
  
  // Actions
  updateColor: (key: keyof typeof themeData.colors, value: string) => void
  updateTypography: (key: keyof typeof themeData.typography, value: string) => void
  updateLayout: (key: keyof typeof themeData.layout, value: string) => void
  setTheme: (theme: Partial<typeof themeData>) => void
}

export const useThemeStore = create<ThemeState>((set) => ({
  colors: themeData.colors,
  typography: themeData.typography,
  layout: themeData.layout,
  
  updateColor: (key, value) => set((state) => ({
    colors: { ...state.colors, [key]: value }
  })),
  
  updateTypography: (key, value) => set((state) => ({
    typography: { ...state.typography, [key]: value }
  })),
  
  updateLayout: (key, value) => set((state) => ({
    layout: { ...state.layout, [key]: value }
  })),
  
  setTheme: (theme) => set((state) => ({
    ...state,
    ...theme
  })),
}))
