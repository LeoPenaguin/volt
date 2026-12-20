<!-- The number of a notion, or a question mark for one that stands apart, on a flower in the colour of the interface. -->
<script lang="ts">
  import type { ClassValue } from 'svelte/elements'
  import { FLOWER } from './flower.ts'

  let { number, class: className }: { number?: number; class?: ClassValue } = $props()

  const label = $derived(
    number === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': `Cours ${String(number)}` },
  )
</script>

<svg viewBox="15 15 170 170" {...label} class={className}>
  <path d={FLOWER} class="fill-foreground" />
  <text x="100" y="100" dy="0.35em" text-anchor="middle" class="fill-background font-display text-[72px] font-bold">
    {number ?? '?'}
  </text>
</svg>
