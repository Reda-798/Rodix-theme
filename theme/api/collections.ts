import { useQuery } from '@tanstack/react-query';
import { api } from './client';
import { Collection } from '@/theme/types/product.types';
import { ApiResponse, PaginatedResponse } from '@/theme/types/api.types';

export const collectionKeys = {
  all: ['collections'] as const,
  list: (params?: object) => ['collections', 'list', params] as const,
  detail: (handle: string) => ['collections', 'detail', handle] as const,
};

export function useCollections(params?: object) {
  return useQuery({
    queryKey: collectionKeys.list(params),
    queryFn: () => api.get<PaginatedResponse<Collection>>('/collections', params).then(r => r.data),
  });
}

export function useCollection(handle: string) {
  return useQuery({
    queryKey: collectionKeys.detail(handle),
    queryFn: () => api.get<ApiResponse<Collection>>(`/collections/${handle}`).then(r => r.data),
    enabled: Boolean(handle),
  });
}
