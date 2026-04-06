'use client';

import { useMemo } from 'react';
import { useCartStore } from '@/theme/stores/cartStore';

export function useCart() {
  const { 
    cart, 
    isLoading, 
    isOpen, 
    openCart, 
    closeCart, 
    toggleCart, 
    setCart, 
    clearCart 
  } = useCartStore();

  const itemCount = cart?.items_count ?? 0;
  
  const subtotal = useMemo(() => {
    const total = cart?.subtotal ?? 0;
    return new Intl.NumberFormat('fr-MA', { 
      style: 'currency', 
      currency: 'MAD' 
    }).format(total);
  }, [cart?.subtotal]);

  return {
    cart,
    isLoading,
    isOpen,
    itemCount,
    subtotal,
    openCart,
    closeCart,
    toggleCart,
    setCart,
    clearCart,
  };
}
