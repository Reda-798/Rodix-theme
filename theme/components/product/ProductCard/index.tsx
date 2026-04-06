'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { useWishlist } from '@/theme/hooks/useWishlist';
import themeConfig from '@/theme/theme.config';
import Badge from '@/theme/components/ui/Badge';
import PriceDisplay from '@/theme/components/product/PriceDisplay';
import Skeleton from '@/theme/components/ui/Skeleton';
import Button from '@/theme/components/ui/Button';
import { Product } from '@/theme/types/product.types';

export interface ProductCardProps {
  product?: Product;
  priority?: boolean;
  loading?: boolean;
}

export default function ProductCard({ product, priority = false, loading = false }: ProductCardProps) {
  const { isInWishlist, toggleWishlist } = useWishlist();

  if (loading || !product) {
    return <Skeleton variant="card" />;
  }

  const hoverEffect = themeConfig.product_card?.hover_effect;
  const imageRatio = themeConfig.product_card?.image_ratio || '4/5';
  
  const ratioStyles = imageRatio === '1/1' ? 'aspect-square' : 'aspect-[4/5]';
  const firstVariant = product.variants?.[0];
  const price = firstVariant?.price ?? 0;
  const compareAtPrice = firstVariant?.compare_at_price;
  const inWishlist = isInWishlist(product.id);
  const mainImage = product.images?.[0];

  return (
    <motion.div 
      className="relative rounded-[var(--radius)] overflow-hidden flex flex-col h-full group"
      style={{ backgroundColor: 'var(--color-surface)' }}
      initial="initial"
      whileHover="hover"
      animate="initial"
    >
      <Link href={`/products/${product.handle}`} className="flex flex-col flex-1">
        
        {/* Main Image Viewport Area */}
        <div className={`relative ${ratioStyles} overflow-hidden w-full bg-black/5`}>
          <motion.div
            className="w-full h-full relative origin-center"
            whileHover={hoverEffect === 'zoom' ? { scale: 1.05 } : {}}
            transition={{ duration: 0.4 }}
          >
            {mainImage ? (
              <Image
                src={mainImage.src}
                alt={mainImage.alt || product.title}
                fill
                priority={priority}
                className="object-cover"
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center opacity-40 text-xs font-medium">No Image</div>
            )}
          </motion.div>

          {/* Tag Badges Layering */}
          {themeConfig.product_card?.show_badges && product.tags && product.tags.length > 0 && (
            <div className="absolute top-2 left-2 flex flex-col gap-1.5 z-10">
              {product.tags.slice(0, 2).map((tag, i) => (
                <Badge key={i} variant="new">{tag}</Badge>
              ))}
            </div>
          )}
        </div>

        {/* Essential Info Metadata Area */}
        <div className="p-3 flex-1 flex flex-col items-start gap-1">
          <span className="text-[11px] uppercase tracking-wider font-semibold" style={{ color: 'var(--color-text-muted)' }}>
            {product.vendor}
          </span>
          <h3 className="font-medium line-clamp-2 text-sm leading-snug" style={{ color: 'var(--color-text-primary)' }}>
            {product.title}
          </h3>
          <div className="mt-auto pt-2">
            <PriceDisplay price={price} compare_at_price={compareAtPrice} size="sm" />
          </div>
          
          {/* Spacer for overlay Add To Cart button space mapping */}
          {themeConfig.product_card?.show_quick_add && (
            <div className="h-10 w-full" />
          )}
        </div>
      </Link>

      {/* Independent Wishlist Button Interactions */}
      {themeConfig.product_card?.show_wishlist && (
        <motion.button
          whileTap={{ scale: 0.8 }}
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product.id);
          }}
          className="absolute top-2 right-2 w-[34px] h-[34px] rounded-full bg-white/95 backdrop-blur-sm shadow-sm flex items-center justify-center z-20 cursor-pointer hover:bg-white transition-colors border"
          style={{ borderColor: 'var(--color-border)' }}
        >
          <Heart
            size={16}
            fill={inWishlist ? "var(--color-error)" : "none"}
            stroke={inWishlist ? "var(--color-error)" : "var(--color-text-primary)"}
          />
        </motion.button>
      )}

      {/* Frame Motion Parent Variant based Add to Cart Overlay */}
      {themeConfig.product_card?.show_quick_add && (
        <motion.div
          variants={{
            initial: { y: 60, opacity: 0 },
            hover: { y: 0, opacity: 1 }
          }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="absolute bottom-0 left-0 right-0 p-3 z-10"
          style={{ background: 'linear-gradient(to top, var(--color-surface) 60%, transparent)' }}
        >
          <Button
            variant="primary"
            fullWidth
            onClick={(e) => {
              e.preventDefault();
              // Execution hook integration for rapid checkout workflows
            }}
          >
            Ajout rapide
          </Button>
        </motion.div>
      )}
    </motion.div>
  );
}
