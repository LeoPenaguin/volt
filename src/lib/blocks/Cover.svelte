<!-- The small picture on a notion's card: one of its diagrams held still at its most telling step or, without one, its
     number on a flower, as on its title page. Decorative: the card says the same in words. -->
<script lang="ts">
  import type { Notion } from '#lib/content/schema.ts'
  import { DIAGRAMS } from './diagrams/index.ts'
  import Flower from './Flower.svelte'

  let { cover, number }: { cover: Notion['cover']; number?: number } = $props()

  const Drawing = $derived(cover && DIAGRAMS[cover.diagram])
</script>

<div aria-hidden="true" class="h-32 sm:h-48">
  {#if Drawing && cover}
    <Drawing step={cover.step} playing={false} label="" />
  {:else}
    <Flower {number} class="mx-auto h-full py-2" />
  {/if}
</div>
