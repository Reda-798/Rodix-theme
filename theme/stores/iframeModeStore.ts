import { create } from 'zustand'

export type DeviceMode = 'desktop' | 'mobile'

interface IframeModeState {
  isEditorMode: boolean
  viewMode: 'edit' | 'preview'
  activeDevice: DeviceMode
  setIsEditorMode: (isEditor: boolean) => void
  setViewMode: (mode: 'edit' | 'preview') => void
  setActiveDevice: (device: DeviceMode) => void
}

export const useIframeModeStore = create<IframeModeState>((set) => ({
  isEditorMode: false,
  viewMode: 'edit',
  activeDevice: 'desktop',
  setIsEditorMode: (isEditorMode) => set({ isEditorMode }),
  setViewMode: (viewMode) => set({ viewMode }),
  setActiveDevice: (device) => set({ activeDevice: device }),
}))
