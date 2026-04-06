'use client';

import React from 'react';
import ThemeProvider from './ThemeProvider';
import QueryProvider from './QueryProvider';
import CartProvider from './CartProvider';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <QueryProvider>
        <CartProvider>
          {children}
        </CartProvider>
      </QueryProvider>
    </ThemeProvider>
  );
}
