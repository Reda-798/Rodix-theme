import React from 'react';
import { cn, formatPrice, calculateDiscountPercent } from '@/lib/utils';
import Badge from '@/theme/components/ui/Badge';

export interface PriceDisplayProps {
  price: number;
  compare_at_price?: number | null;
  currency?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function PriceDisplay({
  price,
  compare_at_price,
  currency = 'MAD',
  size = 'md',
  className,
}: PriceDisplayProps) {
  const hasDiscount = compare_at_price && compare_at_price > price;
  const discountPercent = hasDiscount ? calculateDiscountPercent(price, compare_at_price) : 0;

  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-xl',
  };

  const compareSizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  };

  return (
    <div className={cn('flex items-center gap-2 flex-wrap', className)}>
      <span
        className={cn('font-bold tracking-tight', sizeClasses[size])}
        style={{ color: hasDiscount ? 'var(--color-accent)' : 'var(--color-text-primary)' }}
      >
        {formatPrice(price, currency)}
      </span>
      {hasDiscount ? (
        <>
          <span
            className={cn('line-through font-medium', compareSizeClasses[size])}
            style={{ color: 'var(--color-text-muted)' }}
          >
            {formatPrice(compare_at_price!, currency)}
          </span>
          <Badge variant="sale">-{discountPercent}%</Badge>
        </>
      ) : null}
    </div>
  );
}
