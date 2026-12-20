<!-- The water analogy: a closed pipe loop with a pump. Step 0 empty, step 1 full of still water, step 2 water flowing. -->
<script lang="ts">
  import Pearls from './parts/Pearls.svelte'
  import type { DiagramProps } from './types.ts'

  let { step, playing, label }: DiagramProps = $props()

  // Up the left side, where the pump pushes, then round.
  const PIPE =
    'M70,300 V130 A60,60 0 0 1 130,70 H290 A60,60 0 0 1 350,130 V310 A60,60 0 0 1 290,370 H130 A60,60 0 0 1 70,310 Z'
  const flowing = $derived(step >= 2)
</script>

<svg viewBox="0 0 400 440" role="img" aria-label={label} class="size-full" data-step={step} fill="none">
  <path d={PIPE} stroke-width="50" class="stroke-foreground" />
  <path d={PIPE} stroke-width="26" class="stroke-background" />
  <path
    d={PIPE}
    data-testid="water"
    stroke-width="26"
    class="stroke-light transition-opacity duration-500 motion-reduce:transition-none"
    style:opacity={step >= 1 ? 1 : 0}
  />
  <Pearls
    d={PIPE}
    beads={32}
    moving={playing && flowing}
    data-testid="flow"
    class="stroke-dark"
    style="opacity: {flowing ? 1 : 0}"
  />
  <circle cx="70" cy="220" r="46" stroke-width="16" class="fill-background stroke-foreground" />
  <path d="M70,204 L84,230 H56 Z" stroke-width="10" stroke-linejoin="round" class="fill-foreground stroke-foreground" />
  <text x="136" y="227" class="fill-foreground font-display text-[20px] font-bold">pompe</text>
</svg>
