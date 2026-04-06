import axios, { AxiosError } from 'axios';
import { ApiError } from '@/theme/types/api.types';

const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL + '/api/v1',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('rodix_token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => {
    // Return response.data directly (unwrap axios envelope)
    return response.data;
  },
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('rodix_token');
        window.location.href = '/login';
      }
    }

    const responseData = error.response?.data as any;
    const apiError: ApiError = {
      message: responseData?.message || error.message || 'An error occurred',
      errors: responseData?.errors,
      status: error.response?.status || 500,
    };

    return Promise.reject(apiError);
  }
);

export default apiClient;

export const api = {
  get: <T>(url: string, params?: object) => apiClient.get<T, any>(url, { params }) as Promise<T>,
  post: <T>(url: string, data?: object) => apiClient.post<T, any>(url, data) as Promise<T>,
  put: <T>(url: string, data?: object) => apiClient.put<T, any>(url, data) as Promise<T>,
  delete: <T>(url: string) => apiClient.delete<T, any>(url) as Promise<T>,
};
