<!-- A pipe that narrows in its middle. Step 0: wide open, plenty of drops. Step 1: narrowed, far fewer drops get through
     at the same push. -->
<script lang="ts">
  import Tube from './parts/Tube.svelte'
  import type { DiagramProps } from './types.ts'

  let { step, playing, label }: DiagramProps = $props()

  const narrowed = $derived(step >= 1)
  // Once narrowed, only the drops running down the middle are left: one column out of three.
  const shows = (index: number) => !narrowed || index % 3 === 0
  const WALLS = [
    { d: 'M120,120 C120,170 178,180 178,220 C178,260 120,270 120,320 Z', origin: 'origin-left' },
    { d: 'M280,120 C280,170 222,180 222,220 C222,260 280,270 280,320 Z', origin: 'origin-right' },
  ]
</script>

<svg viewBox="0 0 400 440" role="img" aria-label={label} class="size-full" data-step={step}>
  <Tube {shows} {playing} />
  {#each WALLS as { d, origin } (d)}
    <path
      {d}
      data-testid="narrowing"
      class={`${origin} fill-foreground transition-transform duration-500 ease-in-out transform-fill motion-reduce:transition-none`}
      style:transform={narrowed ? 'none' : 'scaleX(0)'}
    />
  {/each}
</svg>
