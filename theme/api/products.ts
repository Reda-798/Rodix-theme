import { useQuery } from '@tanstack/react-query';
import { api } from './client';
import { Product } from '@/theme/types/product.types';
import { ApiResponse, PaginatedResponse } from '@/theme/types/api.types';

export const productKeys = {
  all: ['products'] as const,
  list: (params?: object) => ['products', 'list', params] as const,
  detail: (handle: string) => ['products', 'detail', handle] as const,
  recommendations: (id: string) => ['products', 'recommendations', id] as const,
};

export function useProducts(params?: { collection?: string; page?: number; per_page?: number; sort?: string; search?: string }) {
  return useQuery({
    queryKey: productKeys.list(params),
    queryFn: () => api.get<PaginatedResponse<Product>>('/products', params).then(r => r.data),
    staleTime: 1000 * 60 * 5,
  });
}

export function useProduct(handle: string) {
  return useQuery({
    queryKey: productKeys.detail(handle),
    queryFn: () => api.get<ApiResponse<Product>>(`/products/${handle}`).then(r => r.data),
    enabled: Boolean(handle),
    staleTime: 1000 * 60 * 10,
  });
}

export function useProductRecommendations(productId: string) {
  return useQuery({
    queryKey: productKeys.recommendations(productId),
    queryFn: () => api.get<ApiResponse<Product[]>>(`/products/${productId}/recommendations`).then(r => r.data),
    enabled: Boolean(productId),
  });
}
