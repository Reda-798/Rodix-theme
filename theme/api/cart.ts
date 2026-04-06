import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useCartStore } from '@/theme/stores/cartStore';
import { toast } from 'react-hot-toast';
import { api } from './client';
import { Cart, AddToCartPayload } from '@/theme/types/cart.types';
import { ApiResponse, ApiError } from '@/theme/types/api.types';
import { useEffect } from 'react';

export function useGetCart() {
  const query = useQuery({
    queryKey: ['cart'],
    queryFn: () => api.get<ApiResponse<Cart>>('/cart').then(r => r.data),
  });

  const setCart = useCartStore((state: any) => state.setCart);

  useEffect(() => {
    if (query.data) {
      setCart(query.data);
    }
  }, [query.data, setCart]);

  return query;
}

export function useAddToCart() {
  const setCart = useCartStore((state: any) => state.setCart);
  const openCart = useCartStore((state: any) => state.openCart);

  return useMutation({
    mutationFn: (payload: AddToCartPayload) => 
      api.post<ApiResponse<Cart>>('/cart/items', payload).then(r => r.data),
    onSuccess: (cart) => {
      setCart(cart);
      if (openCart) openCart();
      toast.success('Produit ajouté au panier 🛒');
    },
    onError: (error: ApiError) => {
      toast.error(error.message || 'Erreur lors de l\'ajout');
    }
  });
}

export function useRemoveFromCart() {
  const setCart = useCartStore((state: any) => state.setCart);

  return useMutation({
    mutationFn: (cartItemId: string) => 
      api.delete<ApiResponse<Cart>>(`/cart/items/${cartItemId}`).then(r => r.data),
    onSuccess: (cart) => {
      setCart(cart);
      toast.success('Produit retiré du panier');
    },
    onError: (error: ApiError) => {
      toast.error(error.message || 'Erreur lors de la suppression');
    }
  });
}

export function useUpdateCartItem() {
  const setCart = useCartStore((state: any) => state.setCart);

  return useMutation({
    mutationFn: ({ cartItemId, quantity }: { cartItemId: string; quantity: number }) =>
      api.put<ApiResponse<Cart>>(`/cart/items/${cartItemId}`, { quantity }).then(r => r.data),
    onSuccess: (cart) => {
      setCart(cart);
    },
    onError: (error: ApiError) => {
      toast.error(error.message || 'Erreur lors de la mise à jour');
    }
  });
}
