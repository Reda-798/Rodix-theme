'use client'

import { useParams } from 'next/navigation'
import { useState, useMemo, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import * as Tabs from '@radix-ui/react-tabs'
import { useProduct } from '@/theme/api/products'
import ProductGallery from '@/theme/components/product/ProductGallery'
import PriceDisplay from '@/theme/components/product/PriceDisplay'
import QuantitySelector from '@/theme/components/product/QuantitySelector'
import AddToCartButton from '@/theme/components/product/AddToCartButton'
import FeaturedProducts from '@/theme/sections/FeaturedProducts'
import Skeleton from '@/theme/components/ui/Skeleton'
import { Truck, RotateCcw, Shield, Leaf, ChevronLeft } from 'lucide-react'
import Link from 'next/link'
import { ProductVariant } from '@/theme/types/product.types'

export default function ProductPage() {
  const params = useParams()
  const handle = params.handle as string
  
  const { data: product, isLoading, isError } = useProduct(handle)

  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({})
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    if (product?.options && Object.keys(selectedOptions).length === 0) {
      const defaultOpts: Record<string, string> = {}
      const defaultVariant = product.variants?.[0]
      product.options.forEach((opt, idx) => {
        let defaultVal = opt.values[0]
        if (defaultVariant) {
          const optKey = `option${idx + 1}` as keyof ProductVariant
          if (defaultVariant[optKey]) {
            defaultVal = defaultVariant[optKey] as string
          }
        }
        defaultOpts[opt.name] = defaultVal
      })
      setSelectedOptions(defaultOpts)
    }
  }, [product])

  const selectedVariant = useMemo(() => {
    if (!product?.variants || product.variants.length === 0) return undefined
    
    return product.variants.find(variant => {
      const isMatch = product.options.every((opt, idx) => {
        const optKey = `option${idx + 1}` as keyof ProductVariant
        return variant[optKey] === selectedOptions[opt.name]
      })
      return isMatch
    }) || product.variants[0]
  }, [product, selectedOptions])

  if (isError) {
    return (
      <div className="container-theme py-24 text-center">
        <h1 className="text-2xl font-heading text-[var(--color-text-primary)] mb-4">Produit introuvable</h1>
        <Link href="/collections/all" className="inline-flex items-center text-[var(--color-primary)] hover:underline">
          <ChevronLeft className="w-4 h-4 mr-1" /> Retour aux collections
        </Link>
      </div>
    )
  }

  if (isLoading || !product) {
    return (
      <div className="container-theme py-8 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div><Skeleton className="w-full aspect-[4/5] rounded-sm" /></div>
          <div className="space-y-6 pt-4">
            <Skeleton className="w-3/4 h-10" />
            <Skeleton className="w-1/4 h-6" />
            <Skeleton className="w-full h-24" />
            <Skeleton className="w-full h-12" />
            <Skeleton className="w-full h-12" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="container-theme py-8 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* LEFT: Product Gallery */}
          <div className="lg:sticky lg:top-24 h-max">
            <ProductGallery images={product.images || (product.image ? [product.image] : [])} />
          </div>
          
          {/* RIGHT: Product Info */}
          <div className="flex flex-col">
            <nav className="text-sm text-[var(--color-text-muted)] mb-4 flex items-center flex-wrap">
              <Link href="/" className="hover:text-[var(--color-text-primary)] transition-colors">Accueil</Link>
              <span className="mx-2">/</span>
              <Link href={`/collections/${product.collection_id || 'all'}`} className="hover:text-[var(--color-text-primary)] transition-colors">
                Collection
              </Link>
              <span className="mx-2">/</span>
              <span className="text-[var(--color-text-primary)]">{product.title}</span>
            </nav>

            {product.vendor && (
              <div className="text-xs font-semibold tracking-wider text-[var(--color-text-muted)] uppercase mb-2">
                {product.vendor}
              </div>
            )}
            
            <h1 className="font-heading text-3xl lg:text-4xl text-[var(--color-text-primary)] mb-4">
              {product.title}
            </h1>
            
            <div className="mb-6">
              <PriceDisplay 
                price={selectedVariant?.price || product.price} 
                compareAtPrice={selectedVariant?.compare_at_price || product.compare_at_price} 
                className="text-xl"
              />
            </div>
            
            {product.short_description && (
              <p className="text-[var(--color-text-muted)] leading-relaxed mb-8">
                {product.short_description}
              </p>
            )}
            
            {/* Options */}
            {product.options && product.options.length > 0 && product.options[0].name !== 'Title' && (
              <div className="space-y-6 mb-8">
                {product.options.map(option => (
                  <div key={option.name}>
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-sm font-medium text-[var(--color-text-primary)]">{option.name}</span>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {option.values.map(val => {
                        const isSelected = selectedOptions[option.name] === val
                        return (
                          <button
                            key={val}
                            onClick={() => setSelectedOptions(prev => ({ ...prev, [option.name]: val }))}
                            className={`px-4 py-2 text-sm border rounded-sm transition-colors ${
                              isSelected 
                                ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-[var(--color-surface)]' 
                                : 'border-[var(--color-border)] text-[var(--color-text-primary)] hover:border-[var(--color-text-primary)]'
                            }`}
                          >
                            {val}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            {/* Add to Cart Area */}
            <div className="space-y-4 mb-10">
              <div className="flex gap-4">
                <QuantitySelector quantity={quantity} setQuantity={setQuantity} min={1} />
                <div className="flex-1">
                  <AddToCartButton 
                    productId={product.id} 
                    variantId={selectedVariant?.id || product.variants?.[0]?.id} 
                    quantity={quantity} 
                    available={selectedVariant?.inventory_quantity ? selectedVariant.inventory_quantity > 0 : true}
                  />
                </div>
              </div>
            </div>
            
            {/* Trust Signals */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-6 border-y border-[var(--color-border)] mb-10">
              {[
                { icon: Truck, text: 'Livraison 24-48h' },
                { icon: RotateCcw, text: 'Retours 14j' },
                { icon: Shield, text: 'Paiement sécurisé' },
                { icon: Leaf, text: '100% Naturel' },
              ].map((item, idx) => (
                <div key={idx} className="flex flex-col items-center text-center space-y-2">
                  <item.icon className="w-5 h-5 text-[var(--color-text-primary)]" />
                  <span className="text-xs text-[var(--color-text-muted)]">{item.text}</span>
                </div>
              ))}
            </div>
            
            {/* Tabs */}
            <Tabs.Root defaultValue="desc">
              <Tabs.List className="flex border-b border-[var(--color-border)] mb-6 overflow-x-auto hide-scrollbar">
                {[
                  { value: 'desc', label: 'Description' },
                  { value: 'ingr', label: 'Ingrédients' },
                  { value: 'reviews', label: 'Avis' }
                ].map(tab => (
                  <Tabs.Trigger 
                    key={tab.value}
                    value={tab.value}
                    className="px-4 py-3 text-sm text-[var(--color-text-muted)] data-[state=active]:text-[var(--color-text-primary)] data-[state=active]:font-medium border-b-2 border-transparent data-[state=active]:border-[var(--color-primary)] outline-none whitespace-nowrap transition-colors"
                  >
                    {tab.label}
                  </Tabs.Trigger>
                ))}
              </Tabs.List>
              
              <Tabs.Content value="desc" className="prose prose-sm max-w-none text-[var(--color-text-muted)] outline-none">
                {product.description_html ? (
                  <div dangerouslySetInnerHTML={{ __html: product.description_html }} />
                ) : (
                  <p>{product.description || 'Aucune description disponible.'}</p>
                )}
              </Tabs.Content>
              
              <Tabs.Content value="ingr" className="text-sm text-[var(--color-text-muted)] outline-none leading-relaxed">
                <ul className="list-disc pl-5 space-y-1">
                  <li>Huile d'Argan bio</li>
                  <li>Eau de rose distillée</li>
                  <li>Vitamine E naturelle</li>
                  <li>Sans parabènes ni sulfates</li>
                </ul>
              </Tabs.Content>
              
              <Tabs.Content value="reviews" className="outline-none">
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex text-amber-400 text-sm">⭐⭐⭐⭐⭐</div>
                  <span className="text-sm font-medium text-[var(--color-text-primary)]">4.9/5</span>
                </div>
                <p className="text-sm text-[var(--color-text-muted)]">Avis bientôt disponibles pour ce produit.</p>
              </Tabs.Content>
            </Tabs.Root>

          </div>
        </div>
      </div>
      
      {/* Below fold */}
      <div className="border-t border-[var(--color-border)]">
        <FeaturedProducts 
          title="Vous aimerez aussi" 
          collection_handle={product.collection_id || 'all'} 
          limit={4} 
        />
      </div>
    </>
  )
}
