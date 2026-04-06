import React from 'react';
import { cn } from '@/lib/utils';

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'text' | 'image' | 'card';
}

export default function Skeleton({ className, variant = 'text', style, ...props }: SkeletonProps) {
  const shimmerStyle = {
    backgroundImage: `linear-gradient(90deg, var(--color-border) 0%, var(--color-surface) 50%, var(--color-border) 100%)`,
    backgroundSize: '200% 100%',
    ...style,
  };

  const shimmerClass = 'animate-pulse';

  if (variant === 'image') {
    return (
      <div
        className={cn(shimmerClass, 'aspect-[4/5] rounded-[var(--radius)] w-full', className)}
        style={shimmerStyle}
        {...props}
      />
    );
  }

  if (variant === 'card') {
    return (
      <div className={cn('flex flex-col gap-3', className)} {...props}>
        <div
          className={cn(shimmerClass, 'aspect-[4/5] w-full rounded-[var(--radius)]')}
          style={shimmerStyle}
        />
        <div className={cn(shimmerClass, 'h-4 w-3/4 rounded-full')} style={shimmerStyle} />
        <div className={cn(shimmerClass, 'h-4 w-1/2 rounded-full')} style={shimmerStyle} />
        <div className={cn(shimmerClass, 'h-4 w-1/4 rounded-full')} style={shimmerStyle} />
      </div>
    );
  }

  return (
    <div
      className={cn(shimmerClass, 'h-4 w-full rounded-full', className)}
      style={shimmerStyle}
      {...props}
    />
  );
}
