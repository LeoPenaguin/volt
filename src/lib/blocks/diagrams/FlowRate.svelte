<!-- A pipe with a line across it, to count what passes each second. Step 0: no drops yet. Step 1: a few drops, a small
     current. Step 2: many drops, a strong current. -->
<script lang="ts">
  import Tube, { DROP_COUNT } from './parts/Tube.svelte'
  import type { DiagramProps } from './types.ts'

  let { step, playing, label }: DiagramProps = $props()

  const FEW = 3 // drops shown at step 1, out of DROP_COUNT
  const shows = (index: number) => step >= 2 || (step === 1 && index % (DROP_COUNT / FEW) === 0)
</script>

<svg viewBox="0 0 400 440" role="img" aria-label={label} class="size-full" data-step={step}>
  <Tube {shows} {playing} />
  <path d="M40,220 H360" stroke-width="8" stroke-linecap="round" stroke-dasharray="0.1 20" class="stroke-foreground" />
</svg>
