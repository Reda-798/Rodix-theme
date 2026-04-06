'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { ProductImage } from '@/theme/types/product.types';
import { cn } from '@/lib/utils';

export interface ProductGalleryProps {
  images: ProductImage[];
  className?: string;
}

export default function ProductGallery({ images, className }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [images.length]);

  if (!images || images.length === 0) {
    return <div className="aspect-[4/5] bg-black/5 rounded-[var(--radius)] flex items-center justify-center">No images</div>;
  }

  const activeImage = images[activeIndex];

  return (
    <div className={cn('flex flex-col gap-4', className)}>
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[var(--radius)] bg-black/5">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0"
          >
            <Image
              src={activeImage.src}
              alt={activeImage.alt || 'Product image'}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {images.map((img, i) => (
            <button
              key={img.id || i}
              type="button"
              onClick={() => setActiveIndex(i)}
              className={cn(
                'relative flex-shrink-0 w-20 h-24 overflow-hidden rounded-[var(--radius-sm)] transition-all outline-none',
                activeIndex === i ? 'ring-2 ring-[var(--color-primary)]' : 'opacity-70 hover:opacity-100'
              )}
            >
              <Image
                src={img.src}
                alt={img.alt || `Thumbnail ${i + 1}`}
                fill
                className="object-cover"
                sizes="80px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
