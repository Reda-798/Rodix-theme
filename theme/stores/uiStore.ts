import { create } from 'zustand';

export interface UiStore {
  isSearchOpen: boolean;
  isMobileMenuOpen: boolean;
  activeModal: string | null;
  isPageLoading: boolean;
  announcementVisible: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  toggleSearch: () => void;
  openMobileMenu: () => void;
  closeMobileMenu: () => void;
  openModal: (id: string) => void;
  closeModal: () => void;
  setPageLoading: (v: boolean) => void;
  hideAnnouncement: () => void;
}

export const useUiStore = create<UiStore>()((set) => ({
  isSearchOpen: false,
  isMobileMenuOpen: false,
  activeModal: null,
  isPageLoading: false,
  announcementVisible: true,
  
  openSearch: () => set({ isSearchOpen: true }),
  closeSearch: () => set({ isSearchOpen: false }),
  toggleSearch: () => set((state) => ({ isSearchOpen: !state.isSearchOpen })),
  
  openMobileMenu: () => set({ isMobileMenuOpen: true }),
  closeMobileMenu: () => set({ isMobileMenuOpen: false }),
  
  openModal: (id) => set({ activeModal: id }),
  closeModal: () => set({ activeModal: null }),
  
  setPageLoading: (v) => set({ isPageLoading: v }),
  
  hideAnnouncement: () => set({ announcementVisible: false }),
}));
