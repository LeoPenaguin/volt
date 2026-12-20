<!-- A bulb on its wire, electrons going through. Step 0: those that come in. Step 1: those that come out. Step 2: both
     counted, the same number. -->
<script lang="ts">
  import Bulb from './parts/Bulb.svelte'
  import Pearls from './parts/Pearls.svelte'
  import type { DiagramProps } from './types.ts'

  let { step, playing, label }: DiagramProps = $props()

  const SIDES = [
    { name: 'in', d: 'M200,12 V170', from: 0, word: 'entrent', y: 62 },
    { name: 'out', d: 'M200,270 V428', from: 1, word: 'sortent', y: 346 },
  ]
</script>

<svg viewBox="0 0 400 440" role="img" aria-label={label} class="size-full" data-step={step}>
  <path d="M200,12 V428" stroke-width="18" stroke-linecap="round" class="stroke-foreground" />
  {#each SIDES as { name, d, from, word, y } (name)}
    <Pearls {d} beads={5} moving={playing} seconds={0.5} data-testid={name} style="opacity: {step >= from ? 1 : 0}" />
    <g
      data-testid="count"
      text-anchor="middle"
      class="font-display font-bold transition-opacity duration-300 motion-reduce:transition-none"
      style:opacity={step >= 2 ? 1 : 0}
    >
      <rect x="262" y={y - 32} width="84" height="48" rx="24" class="fill-light" />
      <text x="304" y={y + 4} class="fill-dark text-[34px]">5</text>
      <text x="304" y={y + 44} class="fill-foreground text-[22px]">{word}</text>
    </g>
  {/each}
  <g transform="translate(0 140)"><Bulb lit /></g>
</svg>
