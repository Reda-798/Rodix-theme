import React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant: 'new' | 'sale' | 'soldout' | 'hot' | 'bestseller';
  children?: React.ReactNode;
}

export default function Badge({ variant, children, className, ...props }: BadgeProps) {
  const getStyle = () => {
    switch (variant) {
      case 'new':
        return { backgroundColor: 'var(--color-secondary)', color: '#ffffff' };
      case 'sale':
        return { backgroundColor: 'var(--color-accent)', color: '#ffffff' };
      case 'soldout':
        return { backgroundColor: 'var(--color-border)', color: 'var(--color-text-secondary)' };
      case 'hot':
        return { backgroundColor: 'var(--color-error)', color: '#ffffff' };
      case 'bestseller':
        return { backgroundColor: 'var(--color-primary)', color: '#ffffff' };
      default:
        return {};
    }
  };

  return (
    <div
      className={cn(
        'inline-flex items-center justify-center h-6 px-2 text-xs font-semibold rounded-full',
        className
      )}
      style={getStyle()}
      {...props}
    >
      {children}
    </div>
  );
}
