import { create } from 'zustand';
import { persist, createJSONStorage, StateStorage } from 'zustand/middleware';
import { Cart } from '@/theme/types/cart.types';

export interface CartStore {
  cart: Cart | null;
  isLoading: boolean;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  setCart: (cart: Cart) => void;
  setLoading: (loading: boolean) => void;
  addItemToStore: (cart: Cart) => void;
  removeItemFromStore: (cart: Cart) => void;
  clearCart: () => void;
}

const safeLocalStorage: StateStorage = {
  getItem: (name: string): string | null => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(name);
    }
    return null;
  },
  setItem: (name: string, value: string): void => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(name, value);
    }
  },
  removeItem: (name: string): void => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(name);
    }
  },
};

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      cart: null,
      isLoading: false,
      isOpen: false,
      
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
      
      setCart: (cart) => set({ cart }),
      setLoading: (isLoading) => set({ isLoading }),
      
      addItemToStore: (cart) => set({ cart }),
      removeItemFromStore: (cart) => set({ cart }),
      
      clearCart: () => set({ cart: null }),
    }),
    {
      name: 'rodix_cart',
      storage: createJSONStorage(() => safeLocalStorage),
      partialize: (state) => ({ cart: state.cart }),
    }
  )
);
