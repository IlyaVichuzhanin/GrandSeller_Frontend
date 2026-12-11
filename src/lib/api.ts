import type { PingDto, ProductDto, SyncResultDto } from './types';

const base = '/api/v1';

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${base}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...init
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`${res.status} ${res.statusText}${text ? ': ' + text.slice(0, 300) : ''}`);
  }

  return (await res.json()) as T;
}

export const api = {
  ping: () => request<PingDto>('/ping'),
  products: () => request<ProductDto[]>('/products'),
  product: (id: string) => request<ProductDto>(`/products/${id}`),
  updateProduct: (id: string, body: Partial<ProductDto>) =>
    request<ProductDto>(`/products/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  syncOzon: () => request<SyncResultDto>('/catalog/sync/ozon', { method: 'POST' })
};