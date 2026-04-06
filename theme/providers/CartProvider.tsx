'use client';

import React, { useEffect } from 'react';

export default function CartProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const cart = localStorage.getItem('rodix_cart');
    console.log('rodix_cart from localStorage:', cart);
  }, []);

  return <>{children}</>;
}
