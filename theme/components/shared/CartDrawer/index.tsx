'use client'

import { motion, AnimatePresence } from 'framer-motion'
import * as Dialog from '@radix-ui/react-dialog'
import * as ScrollArea from '@radix-ui/react-scroll-area'
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react'
import Link from 'next/link'
import { useCart } from '@/theme/hooks/useCart'
import { useRemoveFromCart, useUpdateCartItem } from '@/theme/api/cart'
import themeConfig from '@/theme/theme.config'
import { useCartStore } from '@/theme/stores/cartStore'

export default function CartDrawer() {
  const { isOpen, closeCart } = useCartStore()
  const { data: cart } = useCart()
  const removeMutation = useRemoveFromCart()
  const updateMutation = useUpdateCartItem()

  const items = cart?.items || []
  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0)
  const subtotal = cart?.subtotal_price || 0
  
  const threshold = themeConfig.cart?.free_shipping_threshold || 1000
  const progress = Math.min(100, (subtotal / threshold) * 100)
  const isFreeShipping = subtotal >= threshold

  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => !open && closeCart()}>
      <AnimatePresence>
        {isOpen && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 bg-black/40"
              />
            </Dialog.Overlay>
            <Dialog.Content asChild>
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'tween', duration: 0.3 }}
                className="fixed right-0 top-0 h-full w-full max-w-[420px] bg-[var(--color-background)] border-l border-[var(--color-border)] z-[60] flex flex-col focus:outline-none shadow-xl"
              >
                {/* Header */}
                <div className="flex items-center justify-between p-4 md:p-6 border-b border-[var(--color-border)] flex-shrink-0 bg-[var(--color-background)]">
                  <Dialog.Title className="font-heading text-xl text-[var(--color-text-primary)]">
                    Votre Panier ({itemCount})
                  </Dialog.Title>
                  <button onClick={closeCart} className="p-2 text-[var(--color-text-primary)] hover:opacity-70 transition-opacity">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Body */}
                <ScrollArea.Root className="flex-1 overflow-hidden">
                  <ScrollArea.Viewport className="h-full w-full p-4 md:p-6">
                    {items.length === 0 ? (
                      <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-20">
                        <ShoppingBag className="w-16 h-16 text-[var(--color-text-muted)]" />
                        <p className="text-[var(--color-text-primary)]">Votre panier est vide</p>
                        <Link 
                          href="/collections" 
                          onClick={closeCart}
                          className="inline-block px-6 py-3 bg-[var(--color-primary)] text-[var(--color-surface)] rounded-sm font-medium hover:opacity-90 transition-opacity"
                        >
                          Continuer vos achats
                        </Link>
                      </div>
                    ) : (
                      <div className="space-y-6">
                        {items.map((item) => (
                          <div key={item.id} className="flex gap-4">
                            {item.image && (
                              <img 
                                src={item.image} 
                                alt={item.title} 
                                className="w-[60px] h-[60px] object-cover rounded-theme-sm" 
                              />
                            )}
                            <div className="flex-1 min-w-0">
                              <h4 className="text-sm font-medium text-[var(--color-text-primary)] truncate">
                                {item.title}
                              </h4>
                              {item.variant_title && (
                                <p className="text-xs text-[var(--color-text-muted)] mt-0.5">{item.variant_title}</p>
                              )}
                              <div className="mt-2 text-sm font-medium text-[var(--color-text-primary)]">
                                {item.price} MAD
                              </div>
                              <div className="flex items-center gap-4 mt-2">
                                <div className="flex items-center border border-[var(--color-border)] rounded-sm">
                                  <button 
                                    className="p-1 hover:bg-[var(--color-surface)] transition-colors text-[var(--color-text-primary)]"
                                    onClick={() => updateMutation.mutate({ itemId: item.id, quantity: Math.max(1, item.quantity - 1) })}
                                  >
                                    <Minus className="w-3.5 h-3.5" />
                                  </button>
                                  <span className="w-8 text-center text-sm text-[var(--color-text-primary)]">{item.quantity}</span>
                                  <button 
                                    className="p-1 hover:bg-[var(--color-surface)] transition-colors text-[var(--color-text-primary)]"
                                    onClick={() => updateMutation.mutate({ itemId: item.id, quantity: item.quantity + 1 })}
                                  >
                                    <Plus className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                                <button 
                                  className="p-1 text-[var(--color-text-muted)] hover:text-red-500 transition-colors"
                                  onClick={() => removeMutation.mutate(item.id)}
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </ScrollArea.Viewport>
                  <ScrollArea.Scrollbar orientation="vertical" className="w-1.5 flex select-none touch-none bg-transparent">
                    <ScrollArea.Thumb className="flex-1 bg-[var(--color-border)] rounded-full relative" />
                  </ScrollArea.Scrollbar>
                </ScrollArea.Root>

                {/* Footer */}
                {items.length > 0 && (
                  <div className="border-t border-[var(--color-border)] p-4 md:p-6 space-y-4 shadow-[0_-4px_12px_rgba(0,0,0,0.05)] flex-shrink-0 bg-[var(--color-background)]">
                    <div className="bg-[var(--color-surface)] rounded-sm p-3">
                      <p className="text-sm text-center text-[var(--color-text-primary)] mb-2 font-medium">
                        {isFreeShipping 
                          ? "🎉 Livraison offerte !" 
                          : `Plus ${threshold - subtotal} MAD pour la livraison gratuite`}
                      </p>
                      <div className="w-full h-1.5 bg-[var(--color-border)] rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-[var(--color-secondary)] transition-all duration-500 ease-out"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>
                    <div className="flex items-center justify-between font-heading text-lg text-[var(--color-text-primary)]">
                      <span>Sous-total</span>
                      <span>{subtotal} MAD</span>
                    </div>
                    <Link 
                      href="/checkout"
                      onClick={closeCart}
                      className="block w-full py-4 text-center bg-[var(--color-primary)] text-[var(--color-surface)] font-medium rounded-sm hover:opacity-90 transition-opacity"
                    >
                      Commander — {subtotal} MAD
                    </Link>
                  </div>
                )}
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  )
}
