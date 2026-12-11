<script lang="ts">
  import { onMount } from 'svelte';
  import { api } from '#lib/api';
  import type { ProductDto } from '#lib/types';

  let products = $state<ProductDto[]>([]);
  let search = $state('');
  let error = $state<string | null>(null);

  let filtered = $derived(
    products.filter(p =>
      p.sku.toLowerCase().includes(search.toLowerCase()) ||
      p.name.toLowerCase().includes(search.toLowerCase())
    )
  );

  onMount(async () => {
    try { products = await api.products(); }
    catch (e) { error = e instanceof Error ? e.message : String(e); }
  });
</script>

<div class="mb-6 flex items-center justify-between">
  <h1 class="text-2xl font-semibold">Каталог</h1>
  <input
    type="text"
    placeholder="Поиск по артикулу или названию…"
    bind:value={search}
    class="w-80 rounded-md border bg-background px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
  />
</div>

{#if error}<div class="mb-4 rounded border border-destructive bg-destructive/10 p-3 text-sm text-destructive">{error}</div>{/if}

<div class="overflow-hidden rounded-lg border bg-card">
  <table class="w-full text-sm">
    <thead class="border-b bg-muted/50">
      <tr>
        <th class="px-4 py-2 text-left font-medium">Артикул</th>
        <th class="px-4 py-2 text-left font-medium">Название</th>
        <th class="px-4 py-2 text-right font-medium">Габариты, мм</th>
        <th class="px-4 py-2 text-right font-medium">Вес, г</th>
        <th class="px-4 py-2 text-left font-medium">Ozon offer</th>
        <th class="px-4 py-2 text-center font-medium">Статус</th>
        <th class="px-4 py-2"></th>
      </tr>
    </thead>
    <tbody>
      {#each filtered as p (p.id)}
        <tr class="border-b last:border-0 hover:bg-muted/30">
          <td class="px-4 py-2 font-mono text-xs">{p.sku}</td>
          <td class="px-4 py-2">{p.name}</td>
          <td class="px-4 py-2 text-right text-muted-foreground">{p.lengthMm}×{p.widthMm}×{p.heightMm}</td>
          <td class="px-4 py-2 text-right text-muted-foreground">{p.weightG}</td>
          <td class="px-4 py-2 font-mono text-xs">{p.listings.map(l => l.externalOfferId).join(', ')}</td>
          <td class="px-4 py-2 text-center">
            {#if p.listings.some(l => l.isActive)}
              <span class="inline-flex items-center rounded-full bg-emerald-500/15 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">активен</span>
            {:else}
              <span class="inline-flex items-center rounded-full bg-zinc-500/15 px-2 py-0.5 text-xs font-medium text-zinc-600 dark:text-zinc-400">архив</span>
            {/if}
          </td>
          <td class="px-4 py-2 text-right">
            <a href="/catalog/{p.id}" class="text-sm text-primary hover:underline">Открыть →</a>
          </td>
        </tr>
      {/each}
      {#if filtered.length === 0}
        <tr><td colspan="7" class="px-4 py-8 text-center text-muted-foreground">Ничего не найдено</td></tr>
      {/if}
    </tbody>
  </table>
</div>