import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(amount: number, currency = 'MAD'): string {
  return new Intl.NumberFormat('fr-MA', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(amount);
}

export function calculateDiscountPercent(price: number, compareAtPrice: number): number {
  return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
}

export function getResponsiveSetting(settings: any, key: string, activeDevice: 'desktop' | 'mobile') {
  if (activeDevice === 'mobile') {
    return settings?.[`${key}_mobile`] ?? settings?.[key];
  }
  return settings?.[key];
}
