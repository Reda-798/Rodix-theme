'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface QuantitySelectorProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  disabled?: boolean;
  className?: string;
}

export default function QuantitySelector({
  value,
  onChange,
  min = 1,
  max = 99,
  disabled = false,
  className,
}: QuantitySelectorProps) {
  const handleDecrement = () => {
    if (value > min && !disabled) onChange(value - 1);
  };

  const handleIncrement = () => {
    if (value < max && !disabled) onChange(value + 1);
  };

  return (
    <div className={cn('flex items-center gap-3', className)}>
      <motion.button
        type="button"
        whileTap={{ scale: 0.95 }}
        onClick={handleDecrement}
        disabled={value <= min || disabled}
        className="flex items-center justify-center w-[36px] h-[36px] rounded-[var(--radius-sm)] border outline-none disabled:opacity-50 transition-colors bg-[var(--color-surface)] hover:bg-[var(--color-border)] cursor-pointer"
        style={{ borderColor: 'var(--color-border)' }}
      >
        <span className="text-lg leading-none select-none font-medium" style={{ color: 'var(--color-text-primary)' }}>-</span>
      </motion.button>

      <div className="w-8 flex items-center justify-center overflow-hidden h-[36px]">
        <AnimatePresence mode="wait">
          <motion.span
            key={value}
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -10, opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="font-semibold text-center select-none"
            style={{ color: 'var(--color-text-primary)' }}
          >
            {value}
          </motion.span>
        </AnimatePresence>
      </div>

      <motion.button
        type="button"
        whileTap={{ scale: 0.95 }}
        onClick={handleIncrement}
        disabled={value >= max || disabled}
        className="flex items-center justify-center w-[36px] h-[36px] rounded-[var(--radius-sm)] border outline-none disabled:opacity-50 transition-colors bg-[var(--color-surface)] hover:bg-[var(--color-border)] cursor-pointer"
        style={{ borderColor: 'var(--color-border)' }}
      >
        <span className="text-lg leading-none select-none font-medium" style={{ color: 'var(--color-text-primary)' }}>+</span>
      </motion.button>
    </div>
  );
}
