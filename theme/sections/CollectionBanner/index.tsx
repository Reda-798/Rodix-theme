'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import EditableText from '@/theme/components/editor/inline/EditableText';
import EditableImage from '@/theme/components/editor/inline/EditableImage';
import { useIframeModeStore } from '@/theme/stores/iframeModeStore';

interface CollectionBannerProps {
  id?: string;
  settings?: any;
  collections?: any[];
  title?: string;
}

export default function CollectionBanner({ id = 'collections', settings, collections: propCollections, title: initialTitle }: CollectionBannerProps) {
  const title = settings?.title || initialTitle || 'Nos Collections';
  const padding = settings?.padding || { top: 60, right: 20, bottom: 60, left: 20 };
  const { viewMode } = useIframeModeStore();
  const isEditMode = viewMode === 'edit';

  // Prioritize collections from settings (dynamic), then props, then empty
  const collectionsToShow = settings?.collections || propCollections || [];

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
        {collectionsToShow.map((collection: any, index: number) => {
          const itemContent = (
            <motion.div
              className="relative rounded-[var(--radius-lg,0.5rem)] overflow-hidden aspect-[3/4] w-full bg-gray-100"
              whileHover={isEditMode ? undefined : "hovered"}
              initial="initial"
            >
              <EditableImage
                sectionId={id}
                settingKey={`collection_item::${collection.id}::image`}
                src={collection.image?.src || collection.image || 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&h=800&fit=crop'}
                alt={collection.title}
                aspectRatio="aspect-full"
                className="absolute inset-0 w-full h-full"
              />
              
              <motion.div 
                variants={{
                  initial: { background: "linear-gradient(to top, rgba(0,0,0,0.6), transparent)" },
                  hovered: { background: "linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0.2))" }
                }}
                className="absolute inset-0 z-0 pointer-events-none"
              />
              
              <div className="absolute bottom-0 left-0 right-0 p-6 z-10 flex flex-col justify-end pointer-events-none">
                <EditableText
                  sectionId={id}
                  settingKey={`collection_item::${collection.id}::title`}
                  initialValue={collection.title}
                  className="text-white font-heading text-2xl mb-1 pointer-events-auto"
                />
                <p className="text-white/70 text-sm">{collection.products_count || 0} produits</p>
              </div>
            </motion.div>
          );

          if (isEditMode) {
            return (
              <div key={collection.id || index} className="block cursor-default">
                {itemContent}
              </div>
            );
          }

          return (
            <Link 
              key={collection.id || index} 
              href={`/collections/${collection.handle || '#'}`}
              className="group block"
            >
              {itemContent}
            </Link>
          );
        })}

        {collectionsToShow.length === 0 && isEditMode && (
          <div className="col-span-full py-12 text-center border-2 border-dashed border-gray-200 rounded-xl">
            <p className="text-gray-500">Aucune collection ajoutée. Utilisez le panneau latéral pour en ajouter.</p>
          </div>
        )}
      </div>
    </section>
  );
}
