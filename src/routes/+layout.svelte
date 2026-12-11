<script lang="ts">
  import '../app.css';
  import type { LayoutProps } from './$types';
  import { onMount } from 'svelte';
  import { theme } from '#lib/stores';

  let { children }: LayoutProps = $props();

  type NavGroup = {
    title: string;
    items: { label: string; href: string }[];
  };

  const groups: NavGroup[] = [
    {
      title: 'Операционка',
      items: [
        { label: 'Каталог', href: '/catalog' },
        { label: 'Закупки', href: '/purchases' },
        { label: 'Склад', href: '/warehouse' },
        { label: 'Поставки', href: '/supplies' }
      ]
    },
    {
      title: 'Аналитика',
      items: [
        { label: 'Обзор', href: '/analytics' },
        { label: 'Продажи', href: '/analytics/sales' },
        { label: 'Оборачиваемость', href: '/analytics/turnover' }
      ]
    },
    {
      title: 'Администрирование',
      items: [
        { label: 'Кабинеты МП', href: '/stores' },
        { label: 'Настройки', href: '/settings' },
        { label: 'Админка', href: '/admin' }
      ]
    }
  ];

  let currentPath = $state('');
  let sidebarOpen = $state(true);
  let themeValue = $state<'light' | 'dark' | 'system'>('system');

  onMount(() => {
    currentPath = window.location.pathname;
    const unsubscribe = theme.subscribe(v => {
      themeValue = v;
      const root = document.documentElement;
      if (v === 'dark') root.classList.add('dark');
      else if (v === 'light') root.classList.remove('dark');
      else {
        const dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        root.classList.toggle('dark', dark);
      }
    });
    return unsubscribe;
  });

  const isActive = (href: string) => currentPath === href || currentPath.startsWith(href + '/');

  const toggleTheme = () => {
    const next = themeValue === 'system' ? 'light' : themeValue === 'light' ? 'dark' : 'system';
    theme.set(next);
  };
</script>

<div class="flex min-h-screen bg-background text-foreground">
  <aside class="w-64 shrink-0 border-r bg-card p-4 {sidebarOpen ? '' : 'hidden'}">
    <div class="mb-6 flex items-center gap-2">
      <div class="flex h-8 w-8 items-center justify-center rounded bg-primary text-primary-foreground font-bold">G</div>
      <span class="font-semibold">GrandSeller</span>
    </div>
    {#each groups as group}
      <div class="mb-4">
        <div class="mb-1 px-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">{group.title}</div>
        <nav class="space-y-0.5">
          {#each group.items as item}
            <a
              href={item.href}
              class="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm {isActive(item.href) ? 'bg-accent text-accent-foreground font-medium' : 'text-muted-foreground hover:bg-accent/50 hover:text-foreground'}"
            >
              {item.label}
            </a>
          {/each}
        </nav>
      </div>
    {/each}
  </aside>

  <div class="flex flex-1 flex-col">
    <header class="flex h-14 items-center justify-between border-b bg-card px-6">
      <button onclick={() => sidebarOpen = !sidebarOpen} class="rounded p-1.5 hover:bg-accent">
        ☰
      </button>
      <div class="flex items-center gap-3">
        <button onclick={toggleTheme} class="rounded px-3 py-1 text-sm hover:bg-accent">
          {themeValue === 'dark' ? '🌙' : themeValue === 'light' ? '☀️' : '⚙️'} {themeValue}
        </button>
      </div>
    </header>

    <main class="flex-1 p-6">
      {@render children()}
    </main>
  </div>
</div>