<!-- The title page of a notion: its number on the signature shape, rising as the course opens, its title, and what it
     is about in one sentence. -->
<script lang="ts">
  import type { Opening } from '#lib/content/schema.ts'
  import VoltShape from '#lib/components/VoltShape.svelte'
  import Screen from './Screen.svelte'

  let { number, title, summary }: Pick<Opening, 'number' | 'title' | 'summary'> = $props()
</script>

<Screen>
  <VoltShape text={String(number ?? '?')} fill="fill-foreground" rise class="w-[calc(11rem*var(--fit,1))]" />
  <p class="font-display text-[calc(2.75rem*var(--fit,1))] leading-[1.1] font-bold text-balance">{title}</p>
  <p class="text-[calc(1.1875rem*var(--fit,1))] leading-[1.4] font-medium">{summary}</p>
</Screen>
