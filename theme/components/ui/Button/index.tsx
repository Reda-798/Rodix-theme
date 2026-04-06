'use client';

import React, { forwardRef, ButtonHTMLAttributes } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { motion, HTMLMotionProps } from 'framer-motion';
import Spinner from '../Spinner';

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 font-medium transition-colors cursor-pointer disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2',
  {
    variants: {
      variant: {
        primary: 'bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-hover)]',
        secondary: 'bg-[var(--color-secondary)] text-white hover:opacity-90',
        outline: 'border border-[var(--color-primary)] text-[var(--color-primary)] bg-transparent hover:bg-[var(--color-primary)] hover:text-white',
        ghost: 'bg-transparent text-[var(--color-primary)] hover:bg-[var(--color-surface)]',
        danger: 'bg-[var(--color-error)] text-white hover:opacity-90',
      },
      size: {
        sm: 'h-8 px-3 text-sm rounded-[var(--radius-sm)]',
        md: 'h-11 px-6 text-base rounded-[var(--radius)]',
        lg: 'h-14 px-8 text-lg rounded-[var(--radius)]',
        icon: 'h-10 w-10 rounded-[var(--radius-sm)]',
      },
      fullWidth: {
        true: 'w-full justify-center',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

export interface ButtonProps
  extends Omit<HTMLMotionProps<"button">, "ref">,
    VariantProps<typeof buttonVariants> {
  isLoading?: boolean;
  asChild?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, fullWidth, isLoading, children, disabled, asChild, ...props }, ref) => {
    return (
      <motion.button
        ref={ref}
        className={cn(buttonVariants({ variant, size, fullWidth, className }))}
        disabled={isLoading || disabled}
        whileTap={{ scale: 0.97 }}
        transition={{ duration: 0.1 }}
        style={{ minWidth: isLoading ? '80px' : undefined }}
        {...props}
      >
        {isLoading && <Spinner size="sm" color="currentColor" />}
        {children}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
