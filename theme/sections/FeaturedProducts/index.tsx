'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useProducts } from '@/theme/api/products';
import ProductCard from '@/theme/components/product/ProductCard';
import Skeleton from '@/theme/components/ui/Skeleton';
import Link from 'next/link';
import Button from '@/theme/components/ui/Button';
import EditableText from '@/theme/components/editor/inline/EditableText';

interface FeaturedProductsProps {
  id?: string;
  settings?: any;
  title?: string;
  subtitle?: string;
  collection_handle?: string;
  limit?: number;
  viewAllLink?: string;
  mockProducts?: any[];
}

export default function FeaturedProducts({
  id = 'featured',
  settings,
  title: initialTitle,
  subtitle: initialSubtitle,
  collection_handle,
  limit: initialLimit = 8,
  viewAllLink,
  mockProducts,
}: FeaturedProductsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  const padding = settings?.padding || { top: 80, right: 20, bottom: 80, left: 20 }
  const title = settings?.title || initialTitle || 'Nos Bestsellers';
  const subtitle = settings?.subtitle || initialSubtitle || 'Les préférés de nos clientes';
  const viewAllText = settings?.viewAllText || 'Voir tout';
  const limit = settings?.limit || initialLimit;

  const { data: apiProducts, isLoading: isApiLoading, isError: isApiError, refetch } = useProducts({
    collection: collection_handle || settings?.collection,
    per_page: limit,
  });

  const products = mockProducts || apiProducts;
  const isLoading = mockProducts ? false : isApiLoading;
  const isError = mockProducts ? false : isApiError;

  return (
    <section 
      id={id}
      className="px-4 md:px-8 max-w-7xl mx-auto"
      style={{
        paddingTop: `${padding.top}px`,
        paddingBottom: `${padding.bottom}px`,
        paddingLeft: `${padding.left}px`,
        paddingRight: `${padding.right}px`
      }}
    >
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div className="max-w-2xl">
          <EditableText
            as="h2"
            sectionId={id}
            settingKey="title"
            initialValue={title}
            className="font-heading text-4xl md:text-5xl text-[var(--color-text-primary)] mb-4"
          />
          <EditableText
            as="p"
            sectionId={id}
            settingKey="subtitle"
            initialValue={subtitle}
            className="text-[var(--color-text-muted)] text-lg"
          />
        </div>
        
        {settings?.enableViewAll && (
          <Link href={settings?.viewAllLink || "/collections/all"}>
            <Button variant="ghost" className="group text-[var(--color-primary)] font-medium p-0 hover:bg-transparent">
              <EditableText
                as="span"
                sectionId={id}
                settingKey="viewAllText"
                initialValue={viewAllText}
              />
              <span className="ml-2 group-hover:translate-x-1 transition-transform inline-block">→</span>
            </Button>
          </Link>
        )}
      </div>

      {isError ? (
        <div className="text-center py-12">
          <p className="text-lg mb-4 text-gray-600">Impossible de charger les produits</p>
          <button 
            onClick={() => refetch()} 
            className="px-6 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
          >
            Réessayer
          </button>
        </div>
      ) : (
        <div 
          ref={containerRef} 
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
          style={{ gap: `${settings?.gap ?? 32}px` }}
        >
          {isLoading ? (
            Array.from({ length: limit }).map((_, i) => (
              <Skeleton key={i} variant="card" className="w-full h-[400px]" />
            ))
          ) : (
            (products || []).map((product: any, index: number) => (
              <motion.div
                key={product.id || index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))
          )}
        </div>
      )}
    </section>
  );
}
