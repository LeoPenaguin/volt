<!-- The small picture on a notion's card: one of its diagrams held still at its most telling step or, without one, its
     number on the signature shape, as on its title page. Decorative: the card says the same in words. -->
<script lang="ts">
  import type { Notion } from '#lib/content/schema.ts'
  import { DIAGRAMS } from './diagrams/index.ts'
  import VoltShape from '#lib/components/VoltShape.svelte'

  let { cover, number }: { cover: Notion['cover']; number?: number } = $props()

  const Drawing = $derived(cover && DIAGRAMS[cover.diagram])
</script>

<div aria-hidden="true" class="h-32 sm:h-48">
  {#if Drawing && cover}
    <Drawing step={cover.step} playing={false} label="" />
  {:else}
    <VoltShape text={String(number ?? '?')} fill="fill-foreground" class="mx-auto my-2 h-[calc(100%-1rem)]" />
  {/if}
</div>
