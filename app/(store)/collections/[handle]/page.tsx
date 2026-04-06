'use client'

import { useParams, useSearchParams, useRouter } from 'next/navigation'
import { useCollection } from '@/theme/api/collections'
import { useProducts } from '@/theme/api/products'
import ProductCard from '@/theme/components/product/ProductCard'
import Skeleton from '@/theme/components/ui/Skeleton'
import * as Select from '@radix-ui/react-select'
import Link from 'next/link'
import { Check, ChevronDown } from 'lucide-react'

export default function CollectionPage() {
  const params = useParams()
  const searchParams = useSearchParams()
  const router = useRouter()
  
  const handle = params.handle as string
  
  const sort = searchParams.get('sort') || 'bestseller'
  const page = Number(searchParams.get('page')) || 1
  
  const { data: collection, isLoading: isCollLoading } = useCollection(handle)
  const { data: productsData, isLoading: isProdLoading } = useProducts({ 
    collection: handle, 
    sort, 
    page 
  })

  const setSort = (value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set('sort', value)
    router.push(`?${params.toString()}`)
  }

  const products = productsData?.data || []
  const meta = productsData?.meta

  return (
    <div className="container-theme pt-8 pb-24">
      {/* Breadcrumb */}
      <nav className="text-sm text-[var(--color-text-muted)] mb-8">
        <Link href="/" className="hover:text-[var(--color-text-primary)] transition-colors">Accueil</Link>
        <span className="mx-2">/</span>
        <span className="text-[var(--color-text-primary)]">
          {isCollLoading ? <Skeleton className="inline-block w-24 h-4 translate-y-1" /> : collection?.title}
        </span>
      </nav>
      
      {/* Page Header */}
      <div className="mb-12">
        <h1 className="font-heading text-4xl text-[var(--color-text-primary)] mb-4">
          {isCollLoading ? <Skeleton className="w-64 h-10" /> : collection?.title}
        </h1>
        {collection?.description && (
          <p className="text-[var(--color-text-muted)] max-w-2xl">{collection.description}</p>
        )}
        <div className="mt-4 text-sm text-[var(--color-text-muted)]">
          {isProdLoading ? <Skeleton className="w-20 h-4" /> : `${meta?.total || products.length} produits`}
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Left Sidebar (Desktop) */}
        <aside className="hidden lg:block w-64 flex-shrink-0 space-y-8">
          <div>
            <h3 className="font-heading text-lg text-[var(--color-text-primary)] mb-4">Trier par</h3>
            <Select.Root value={sort} onValueChange={setSort}>
              <Select.Trigger className="w-full flex items-center justify-between border border-[var(--color-border)] px-4 py-2 rounded-sm bg-transparent text-[var(--color-text-primary)] text-sm outline-none focus:ring-2 focus:ring-[var(--color-primary)]">
                <Select.Value />
                <Select.Icon>
                  <ChevronDown className="w-4 h-4" />
                </Select.Icon>
              </Select.Trigger>
              <Select.Portal>
                <Select.Content className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-sm shadow-lg z-[100] overflow-hidden">
                  <Select.Viewport>
                    {[
                      { value: 'bestseller', label: 'Meilleures ventes' },
                      { value: 'price-asc', label: 'Prix croissant' },
                      { value: 'price-desc', label: 'Prix décroissant' },
                      { value: 'newest', label: 'Plus récents' },
                    ].map(option => (
                      <Select.Item 
                        key={option.value} 
                        value={option.value}
                        className="relative flex items-center px-8 py-2 text-sm text-[var(--color-text-primary)] data-[highlighted]:bg-[var(--color-background)] cursor-pointer outline-none"
                      >
                        <Select.ItemText>{option.label}</Select.ItemText>
                        <Select.ItemIndicator className="absolute left-2 inline-flex items-center">
                          <Check className="w-4 h-4" />
                        </Select.ItemIndicator>
                      </Select.Item>
                    ))}
                  </Select.Viewport>
                </Select.Content>
              </Select.Portal>
            </Select.Root>
          </div>

          <div>
            <h3 className="font-heading text-lg text-[var(--color-text-primary)] mb-4">Prix</h3>
            <div className="flex items-center gap-2">
              <input type="number" placeholder="Min" className="w-full bg-transparent border border-[var(--color-border)] px-3 py-2 text-sm rounded-sm text-[var(--color-text-primary)] outline-none focus:border-[var(--color-text-primary)] transition-colors" />
              <span className="text-[var(--color-text-muted)]">-</span>
              <input type="number" placeholder="Max" className="w-full bg-transparent border border-[var(--color-border)] px-3 py-2 text-sm rounded-sm text-[var(--color-text-primary)] outline-none focus:border-[var(--color-text-primary)] transition-colors" />
            </div>
          </div>

          <div>
            <h3 className="font-heading text-lg text-[var(--color-text-primary)] mb-4">Tags</h3>
            <div className="space-y-3 text-sm text-[var(--color-text-primary)]">
              {['Vegan', 'Bio', 'Sans parfum', 'Anti-âge'].map(tag => (
                <label key={tag} className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded-sm border-[var(--color-border)] text-[var(--color-primary)] focus:ring-[var(--color-primary)]" />
                  <span>{tag}</span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-10 lg:gap-x-6 lg:gap-y-12">
            {isProdLoading ? (
              Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="space-y-4">
                  <Skeleton className="w-full aspect-[3/4] rounded-sm" />
                  <Skeleton className="w-2/3 h-4" />
                  <Skeleton className="w-1/3 h-4" />
                </div>
              ))
            ) : products.length > 0 ? (
              products.map((product: any) => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <div className="col-span-full py-12 text-center text-[var(--color-text-muted)]">
                Aucun produit trouvé dans cette collection.
              </div>
            )}
          </div>

          {/* Pagination */}
          {meta && meta.last_page > 1 && (
            <div className="mt-16 flex justify-center items-center gap-4">
              <button 
                disabled={page <= 1}
                onClick={() => {
                  const p = new URLSearchParams(searchParams.toString())
                  p.set('page', String(page - 1))
                  router.push(`?${p.toString()}`)
                }}
                className="px-6 py-2 border border-[var(--color-border)] text-[var(--color-text-primary)] rounded-sm disabled:opacity-50 transition-opacity hover:bg-[var(--color-surface)] disabled:hover:bg-transparent"
              >
                Précédent
              </button>
              <span className="text-sm text-[var(--color-text-muted)]">
                Page {page} sur {meta.last_page}
              </span>
              <button 
                disabled={page >= meta.last_page}
                onClick={() => {
                  const p = new URLSearchParams(searchParams.toString())
                  p.set('page', String(page + 1))
                  router.push(`?${p.toString()}`)
                }}
                className="px-6 py-2 border border-[var(--color-border)] text-[var(--color-text-primary)] rounded-sm disabled:opacity-50 transition-opacity hover:bg-[var(--color-surface)] disabled:hover:bg-transparent"
              >
                Suivant
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
