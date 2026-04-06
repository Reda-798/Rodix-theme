'use client';

import { useWishlistStore } from '@/theme/stores/wishlistStore';

export function useWishlist() {
  const { items, addToWishlist, removeFromWishlist, toggleWishlist, isInWishlist } = useWishlistStore();

  return {
    items,
    count: items.length,
    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
    isInWishlist,
  };
}
