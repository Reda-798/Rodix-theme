'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Collection } from '@/theme/types/product.types';
import EditableText from '@/theme/components/editor/inline/EditableText';

interface CollectionBannerProps {
  id?: string;
  settings?: any;
  collections: Collection[];
  title?: string;
}

export default function CollectionBanner({ id = 'collections', settings, collections, title: initialTitle }: CollectionBannerProps) {
  const title = settings?.title || initialTitle || 'Nos Collections';
  const padding = settings?.padding || { top: 60, right: 20, bottom: 60, left: 20 };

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
      {title && (
        <EditableText 
          as="h2" 
          sectionId={id} 
          settingKey="title" 
          initialValue={title}
          className="font-heading text-3xl mb-8 text-[var(--color-text-primary)] text-center" 
        />
      )}
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {collections.map((collection) => (
          <Link 
            key={collection.id} 
            href={`/collections/${collection.handle}`}
            className="group block"
          >
            <motion.div
              className="relative rounded-[var(--radius-lg,0.5rem)] overflow-hidden aspect-[3/4] w-full bg-gray-100"
              whileHover="hovered"
              initial="initial"
            >
              <motion.div
                variants={{
                  initial: { scale: 1 },
                  hovered: { scale: 1.08 }
                }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="absolute inset-0 w-full h-full"
              >
                {collection.image?.src || collection.image ? (
                  <Image
                    src={collection.image.src || (collection.image as any)}
                    alt={collection.image.alt || collection.title}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gray-200" />
                )}
              </motion.div>
              
              <motion.div 
                variants={{
                  initial: { background: "linear-gradient(to top, rgba(0,0,0,0.6), transparent)" },
                  hovered: { background: "linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0.2))" }
                }}
                className="absolute inset-0 z-0 pointer-events-none"
              />
              
              <div className="absolute bottom-0 left-0 right-0 p-6 z-10 flex flex-col justify-end pointer-events-none">
                <h3 className="text-white font-heading text-2xl mb-1">{collection.title}</h3>
                <p className="text-white/70 text-sm">{collection.products_count || 0} produits</p>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>
    </section>
  );
}
