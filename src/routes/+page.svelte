<script lang="ts">
  import { onMount } from 'svelte';
  import { api } from '#lib/api';
  import type { ProductDto, SyncResultDto } from '#lib/types';

  let products = $state<ProductDto[]>([]);
  let sync = $state<SyncResultDto | null>(null);
  let busy = $state(false);
  let error = $state<string | null>(null);

  let activeCount = $derived(products.filter(p => p.listings.some(l => l.isActive)).length);
  let archivedCount = $derived(products.length - activeCount);

  async function load() {
    error = null;
    try { products = await api.products(); }
    catch (e) { error = e instanceof Error ? e.message : String(e); }
  }

  async function runSync() {
    busy = true; error = null;
    try { sync = await api.syncOzon(); await load(); }
    catch (e) { error = e instanceof Error ? e.message : String(e); }
    finally { busy = false; }
  }

  onMount(load);
</script>

<h1 class="mb-6 text-2xl font-semibold">Дашборд</h1>

<section class="mb-6 grid grid-cols-1 gap-4 md:grid-cols-4">
  <div class="rounded-lg border bg-card p-4">
    <div class="text-sm text-muted-foreground">Всего товаров</div>
    <div class="mt-1 text-2xl font-bold">{products.length}</div>
  </div>
  <div class="rounded-lg border bg-card p-4">
    <div class="text-sm text-muted-foreground">Активных</div>
    <div class="mt-1 text-2xl font-bold text-emerald-600">{activeCount}</div>
  </div>
  <div class="rounded-lg border bg-card p-4">
    <div class="text-sm text-muted-foreground">В архиве</div>
    <div class="mt-1 text-2xl font-bold text-muted-foreground">{archivedCount}</div>
  </div>
  <div class="rounded-lg border bg-card p-4">
    <div class="text-sm text-muted-foreground">Ozon</div>
    <div class="mt-1 text-2xl font-bold">1 кабинет</div>
  </div>
</section>

<section class="rounded-lg border bg-card p-4">
  <div class="mb-3 flex items-center justify-between">
    <h2 class="font-semibold">Синхронизация с Ozon</h2>
    <button disabled={busy} onclick={runSync}
      class="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50">
      {busy ? 'Синхронизация…' : 'Синхронизировать'}
    </button>
  </div>
  {#if error}<div class="mb-3 rounded border border-destructive bg-destructive/10 p-2 text-sm text-destructive">{error}</div>{/if}
  {#if sync}
    <div class="grid grid-cols-5 gap-3 text-sm">
      <div><span class="text-muted-foreground">scanned</span> <b>{sync.scanned}</b></div>
      <div><span class="text-muted-foreground">created</span> <b>{sync.created}</b></div>
      <div><span class="text-muted-foreground">updated</span> <b>{sync.updated}</b></div>
      <div><span class="text-muted-foreground">pages</span> <b>{sync.pages}</b></div>
      <div><span class="text-muted-foreground">archived</span> <b>{sync.archivedScanned}</b></div>
    </div>
  {/if}
</section>