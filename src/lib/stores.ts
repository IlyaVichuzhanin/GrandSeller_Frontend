import { writable } from 'svelte/store';

export interface StoreContext {
  id: string;
  name: string;
  marketplace: 'Ozon' | 'Wildberries' | 'YandexMarket';
}

// Пока один кабинет из конфига; после модуля Access станет настоящим
export const currentStore = writable<StoreContext>({
  id: '11111111-1111-1111-1111-111111111111',
  name: 'GrandSeller (Ozon)',
  marketplace: 'Ozon'
});

export const theme = writable<'light' | 'dark' | 'system'>('system');