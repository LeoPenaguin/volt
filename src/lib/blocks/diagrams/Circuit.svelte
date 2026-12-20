<!-- A battery, a lamp and a switch on a loop. Step 0: the loop is open, nothing happens. Step 1: closed, the lamp lights
     up and the current goes round. Step 2: open again, everything stops. No SVG filter: they froze WebKit, hence
     iPhones, for seconds. -->
<script lang="ts">
  import Battery from './parts/Battery.svelte'
  import Bulb from './parts/Bulb.svelte'
  import { LOOP } from './parts/loop.ts'
  import Pearls from './parts/Pearls.svelte'
  import type { DiagramProps } from './types.ts'

  // opening: where the loop opens, before the lamp (on the right) or after it (on the left).
  let { step, playing, label, opening = 'before' }: DiagramProps & { opening?: 'before' | 'after' } = $props()

  const closed = $derived(step === 1)
</script>

<svg viewBox="0 0 400 440" role="img" aria-label={label} class="size-full" data-step={step}>
  <path d={LOOP} fill="none" stroke-width="18" class="stroke-foreground" />
  <g transform={opening === 'after' ? 'translate(400) scale(-1 1)' : undefined} data-opening={opening}>
    <rect x="334" y="200" width="32" height="60" class="fill-background" />
    <circle cx="350" cy="200" r="13" class="fill-foreground" />
    <circle cx="350" cy="260" r="13" class="fill-foreground" />
    <line
      data-testid="lever"
      x1="350"
      y1="260"
      x2="350"
      y2="200"
      stroke-width="18"
      stroke-linecap="round"
      class="lever stroke-foreground transition-transform duration-500 ease-in-out motion-reduce:transition-none"
      style:transform={closed ? 'none' : 'rotate(35deg)'}
    />
  </g>
  <Pearls d={LOOP} beads={32} moving={playing && closed} data-testid="flow" style="opacity: {closed ? 1 : 0}" />
  <Bulb lit={closed} />
  <Battery />
  <g text-anchor="middle" class="fill-foreground font-display text-[20px] font-bold">
    <text x="200" y="164">ampoule</text>
    <text x="192" y="326">pile</text>
  </g>
</svg>

<style>
  .lever {
    transform-box: view-box;
    transform-origin: 350px 260px;
  }
</style>
