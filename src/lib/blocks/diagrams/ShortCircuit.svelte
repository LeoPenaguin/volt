<!-- A short circuit. Step 0: a normal loop, the bulb lit. Step 1: a wire bypasses the bulb; the current takes the
     shortcut, races and heats the wires. Step 2: the fuse melts and opens the loop. -->
<script lang="ts">
  import Battery from './parts/Battery.svelte'
  import Bulb from './parts/Bulb.svelte'
  import Pearls from './parts/Pearls.svelte'
  import type { DiagramProps } from './types.ts'

  let { step, playing, label }: DiagramProps = $props()

  // The usual loop, its top lowered to leave room for the wire over the bulb.
  const AROUND = 'A60,60 0 0 0 50,190 V320 A60,60 0 0 0 110,380 H290 A60,60 0 0 0 350,320 V190 A60,60 0 0 0 290,130'
  const LOOP = `M290,130 H110 ${AROUND} Z`
  const BYPASS = 'M290,130 V90 A60,60 0 0 0 230,30 H170 A60,60 0 0 0 110,90 V130'
  const SHORTCUT = `${BYPASS} ${AROUND}`
  const shorted = $derived(step === 1)
  const melted = $derived(step >= 2)
  const motion = $derived(['through-bulb', 'shortcut', 'stopped'][Math.min(step, 2)])
  const FADING = 'transition-opacity duration-500 motion-reduce:transition-none'
</script>

<svg viewBox="0 0 400 440" role="img" aria-label={label} class="size-full" data-step={step} fill="none">
  <!-- Heat along the wires while shorted. -->
  <path
    d={SHORTCUT}
    data-testid="heat"
    stroke-width="44"
    stroke-linejoin="round"
    class={`stroke-light ${FADING}`}
    style:opacity={shorted ? 0.45 : 0}
  />
  <path d={LOOP} stroke-width="18" class="stroke-foreground" />
  <path
    d={BYPASS}
    data-testid="bypass"
    stroke-width="18"
    stroke-linecap="round"
    class={`stroke-foreground ${FADING}`}
    style:opacity={step >= 1 ? 1 : 0}
  />
  <Pearls
    d={shorted ? SHORTCUT : LOOP}
    beads={shorted ? 33 : 29}
    seconds={shorted ? 0.1 : 0.4}
    moving={playing && !melted}
    data-testid="current"
    data-motion={motion}
    style="opacity: {melted ? 0 : 1}"
  />
  <g transform="translate(0 50)"><Bulb lit={step === 0} /></g>
  <!-- Fuse on the left wire: its thin link melts at step 2. -->
  <rect x="26" y="206" width="48" height="96" rx="24" stroke-width="10" class="fill-background stroke-foreground" />
  <path
    d="M50,212 V296"
    data-testid="fuse-link"
    stroke-width="6"
    class={`stroke-foreground ${FADING}`}
    style:opacity={melted ? 0 : 1}
  />
  <text x="92" y="261" class="fill-foreground font-display text-[20px] font-bold">fusible</text>
  <Battery />
</svg>
